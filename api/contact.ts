interface VercelRequest {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: unknown;
}

interface VercelResponse {
  status(code: number): VercelResponse;
  setHeader(name: string, value: string): void;
  json(body: unknown): void;
}

declare const process: {
  env: Record<string, string | undefined>;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DEFAULT_TO_EMAIL = 'reguindin.giankarlo@gmail.com';
const DEFAULT_FROM_EMAIL = 'Portfolio Contact <onboarding@resend.dev>';
const GENERIC_SEND_ERROR =
  "Couldn't send your message right now. Please try again or use your email app below.";

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
// shortcut: in-memory limit resets on cold start; upgrade to Upstash Redis if spam traffic grows
const ipRequests = new Map<string, number[]>();

function getClientIp(headers: VercelRequest['headers']): string {
  const fwd = headers['x-forwarded-for'];
  const raw = Array.isArray(fwd) ? fwd[0] : fwd;
  if (raw) return raw.split(',')[0].trim();
  const real = headers['x-real-ip'];
  return (Array.isArray(real) ? real[0] : real)?.trim() || 'unknown';
}

function isRateLimited(ip: string, now = Date.now()): boolean {
  const cutoff = now - RATE_LIMIT_WINDOW_MS;
  const recent = (ipRequests.get(ip) || []).filter((ts) => ts > cutoff);
  if (recent.length >= RATE_LIMIT_MAX) {
    ipRequests.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipRequests.set(ip, recent);
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function parseBody(raw: unknown): Record<string, unknown> | null {
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    return raw as Record<string, unknown>;
  }
  if (typeof raw === 'string') {
    try {
      const parsed: unknown = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>;
      }
    } catch {
      return null;
    }
  }
  return null;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ ok: false, error: 'Method not allowed.' });
    return;
  }

  const body = parseBody(req.body);
  if (!body) {
    res.status(400).json({ ok: false, error: 'Invalid request body.' });
    return;
  }

  // Silently accept honeypot bot submissions without calling Resend.
  if (typeof body._honey === 'string' && body._honey.trim().length > 0) {
    res.status(200).json({ ok: true });
    return;
  }

  const ip = getClientIp(req.headers);
  if (isRateLimited(ip)) {
    res
      .status(429)
      .json({ ok: false, error: 'Too many messages sent. Please wait a few minutes and try again.' });
    return;
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (
    !name ||
    name.length > 120 ||
    !email ||
    email.length > 254 ||
    !EMAIL_PATTERN.test(email) ||
    !message ||
    message.length > 4000
  ) {
    res
      .status(400)
      .json({ ok: false, error: 'Please enter your name, a valid email address, and a message.' });
    return;
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.error('[api/contact] Missing RESEND_API_KEY environment variable');
    res.status(503).json({ ok: false, error: GENERIC_SEND_ERROR });
    return;
  }

  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL;
  const safeName = name.replace(/[\r\n]+/g, ' ');
  const subject = `Portfolio message from ${safeName}`;

  const text = `Name: ${safeName}\nEmail: ${email}\n\n${message}`;
  const html = [
    '<div style="font-family:system-ui,-apple-system,sans-serif;line-height:1.6;color:#111">',
    `<p><strong>Name:</strong> ${escapeHtml(safeName)}</p>`,
    `<p><strong>Email:</strong> ${escapeHtml(email)}</p>`,
    '<hr style="border:none;border-top:1px solid #e4e4e7;margin:16px 0" />',
    `<p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
    '</div>',
  ].join('');

  try {
    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject,
        text,
        html,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!resendRes.ok) {
      const errBody = await resendRes.text().catch(() => '');
      console.error('[api/contact] Resend request failed:', resendRes.status, errBody.slice(0, 500));
      res.status(502).json({ ok: false, error: GENERIC_SEND_ERROR });
      return;
    }

    res.status(200).json({ ok: true });
  } catch (err) {
    console.error('[api/contact] Resend request threw:', err);
    res.status(502).json({ ok: false, error: GENERIC_SEND_ERROR });
  }
}
