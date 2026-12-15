import { useState } from 'react';
import { Lock } from 'lucide-react';

const DEFAULT_LABEL = 'Internal CCS Repo';
const DEFAULT_NOTICE = 'Exclusive internal system for Gordon College, College of Computer Studies.';

export function AccessNoticeLink({
  notice,
  label,
  size = 'sm',
}: {
  notice?: string;
  label?: string;
  size?: 'sm' | 'md';
}) {
  const [expanded, setExpanded] = useState(false);
  const text = label || DEFAULT_LABEL;
  const details = notice || DEFAULT_NOTICE;
  const iconSize = size === 'md' ? 13 : 12;
  const textClass = size === 'md' ? 'text-[11.5px]' : 'text-[11px]';

  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((open) => !open)}
        className={`inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap border border-dashed border-[rgb(var(--g300))] bg-[rgb(var(--surface))] px-3 font-mono ${textClass} text-[rgb(var(--g500))] transition-colors hover:border-[rgb(var(--accent))] hover:text-[rgb(var(--ink))]`}
        title={details}
      >
        <Lock size={iconSize} className="shrink-0 text-[rgb(var(--accent))]" aria-hidden="true" />
        <span>{text}</span>
      </button>
      {expanded && (
        <span
          role="status"
          className="font-mono text-[11px] text-[rgb(var(--g500))]"
        >
          {details}
        </span>
      )}
    </span>
  );
}
