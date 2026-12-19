// @ts-expect-error -- @types/node is not installed; Vite executes this config in Node
import fs from 'node:fs';
// @ts-expect-error -- @types/node is not installed; Vite executes this config in Node
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const SITE_ORIGIN = 'https://www.reguindingiankarlo.dev';

interface ProjectMeta {
  slug: string;
  name: string;
  category: string;
  description: string;
  screenshot: string;
  technologies: string[];
  liveDemo?: string;
  repository?: string;
}

const CASE_STUDY_ROUTES: ProjectMeta[] = [
  {
    slug: 'check8',
    name: 'Check8',
    category: 'Full-Stack Web App',
    description:
      'Check8 (Full-Stack Web App) case study by Gian Karlo C. Reguindin: Mobile QR clearance portal replacing paper sign-off slips for Gordon College CCS.',
    screenshot: '/images/check8.webp',
    technologies: ['JavaScript', 'Node.js', 'Express', 'HTML5 / CSS3', 'QR Code API', 'Supabase', 'Vercel'],
  },
  {
    slug: 'ace-it',
    name: 'ACE IT',
    category: 'EdTech Web App',
    description:
      'ACE IT (EdTech Web App) case study by Gian Karlo C. Reguindin: Distraction-free study app with AI flashcard generation and active recall.',
    screenshot: '/images/ace-it.webp',
    technologies: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'Supabase', 'Vercel', 'Figma'],
    liveDemo: 'https://ace-it-ten.vercel.app/',
    repository: 'https://github.com/Nykt04/_AceIt',
  },
  {
    slug: 'crhs-web',
    name: 'CRHS Web',
    category: 'School Web Portal',
    description:
      'CRHS Web (School Web Portal) case study by Gian Karlo C. Reguindin: Fast mobile-first school portal built for prepaid mobile data.',
    screenshot: '/images/crhs-web.webp',
    technologies: ['HTML5', 'CSS3 / Flexbox & Grid', 'JavaScript (ES6+)', 'Responsive Design', 'Vercel'],
    liveDemo: 'https://crhs-web.vercel.app/home.html',
    repository: 'https://github.com/Nykt04/CRHS_Web',
  },
  {
    slug: 'devtools',
    name: 'DevTools',
    category: 'Web Utility PWA',
    description:
      'DevTools (Web Utility PWA) case study by Gian Karlo C. Reguindin: Privacy-first, offline-ready browser hub for file conversion, compression, PDF tools, and UI color utilities.',
    screenshot: '/images/devtools.webp',
    technologies: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'WebAssembly', 'Serwist PWA', 'Vercel'],
    liveDemo: 'https://devtools-indol.vercel.app/',
    repository: 'https://github.com/Nykt04/devtools',
  },
  {
    slug: 'noseknow',
    name: 'NoseKnow',
    category: 'Browser Pixel Game',
    description:
      'NoseKnow (Browser Pixel Game) case study by Gian Karlo C. Reguindin: Cozy 16-bit pixel-art perfumery guessing game with procedural textures, Daily mode, and synthesized Web Audio.',
    screenshot: '/images/noseknow.webp',
    technologies: ['Phaser 3', 'TypeScript', 'Vite', 'Web Audio API', 'HTML5 / CSS3', 'Vercel'],
    liveDemo: 'https://noseknow.vercel.app/',
    repository: 'https://github.com/Nykt04/NoseKnow',
  },
];

function escapeHtmlAttr(value: string) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function staticProjectPagesPlugin(): Plugin {
  let rootDir = '';
  let outDir = 'dist';

  return {
    name: 'static-project-pages',
    configResolved(config) {
      rootDir = config.root;
      outDir = config.build.outDir;
    },
    closeBundle() {
      const distDir = path.resolve(rootDir, outDir);
      const indexPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexPath)) return;

      const template = fs.readFileSync(indexPath, 'utf8');

      for (const proj of CASE_STUDY_ROUTES) {
        const pageUrl = `${SITE_ORIGIN}/projects/${proj.slug}`;
        const pageTitle = `${proj.name} · Case Study | Gian Karlo C. Reguindin`;
        const desc = escapeHtmlAttr(proj.description);
        const titleEsc = escapeHtmlAttr(pageTitle);

        const schema = {
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: proj.name,
          applicationCategory: proj.category,
          operatingSystem: 'Web',
          url: proj.liveDemo || pageUrl,
          mainEntityOfPage: pageUrl,
          description: proj.description,
          image: `${SITE_ORIGIN}${proj.screenshot}`,
          keywords: proj.technologies.join(', '),
          ...(proj.repository ? { codeRepository: proj.repository } : {}),
          author: {
            '@type': 'Person',
            '@id': `${SITE_ORIGIN}/#person`,
            name: 'Gian Karlo C. Reguindin',
            url: `${SITE_ORIGIN}/`,
          },
        };

        const html = template
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${titleEsc}</title>`)
          .replace(
            /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
            `<meta name="description" content="${desc}" />`,
          )
          .replace(
            /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
            `<link rel="canonical" href="${pageUrl}" />`,
          )
          .replace(
            /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
            `<meta property="og:title" content="${titleEsc}" />`,
          )
          .replace(
            /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
            `<meta property="og:description" content="${desc}" />`,
          )
          .replace(
            /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
            `<meta property="og:url" content="${pageUrl}" />`,
          )
          .replace(
            /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
            `<meta name="twitter:title" content="${titleEsc}" />`,
          )
          .replace(
            /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
            `<meta name="twitter:description" content="${desc}" />`,
          )
          .replace(
            /<\/head>/,
            `    <script type="application/ld+json">${JSON.stringify(schema)}</script>\n  </head>`,
          );

        const outDir = path.join(distDir, 'projects', proj.slug);
        fs.mkdirSync(outDir, { recursive: true });
        fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), staticProjectPagesPlugin()],
});
