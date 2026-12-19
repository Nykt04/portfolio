import { projects, defaultFeaturedId } from './projects';

export { projects, defaultFeaturedId };
export type {
  CaseStudyDetail,
  ErrorCode,
  ErrorDescriptor,
  PortfolioCertification,
  PortfolioProject,
  ProjectPersona,
  ProjectRole,
} from '../types/portfolio';

// Edit this file to personalize the portfolio. Empty URLs render as honest placeholders.
export const portfolio = {
  name: 'Gian Karlo C. Reguindin',
  shortName: 'Gian Karlo',
  title: 'Aspiring Web Developer',
  course: '3rd Year BSCS',
  introduction:
    'I’m Gian Karlo, a computer science student and aspiring web developer interested in building thoughtful, user-friendly digital experiences.',
  about:
    '3rd-year BSCS student at Gordon College building fast, accessible full-stack web apps.',
  education: 'BS Computer Science · Gordon College',
  interests: 'Full-Stack Web · WCAG 2.2 AA',
  skills: ['Python', 'TypeScript', 'JavaScript', 'C'],
  // Put your portrait images in public/images/ (Light wears sunglasses, Dark without).
  portrait: {
    src: '/images/portrait-dark.webp',
    lightSrc: '/images/portrait-light.webp',
    darkSrc: '/images/portrait-dark.webp',
    alt: 'Portrait of Gian Karlo C. Reguindin',
  },
  tools: [
    { name: 'VS Code', category: 'IDE & AI', description: 'Primary code editor.' },
    { name: 'Figma', category: 'Design', description: 'Wireframes and UI prototypes.' },
    { name: 'Photoshop', category: 'Design', description: 'Photo retouching (TESDA NC III).' },
    { name: 'Illustrator', category: 'Design', description: 'Vector graphics and icons (TESDA NC III).' },
    { name: 'Canva', category: 'Design', description: 'Slide decks and visuals.' },
    { name: 'Git', category: 'Workflow', description: 'Version control and branching.' },
    { name: 'GitHub', category: 'Workflow', description: 'Repo hosting and pull requests.' },
    { name: 'Vercel', category: 'Cloud', description: 'Frontend hosting and previews.' },
    { name: 'Supabase', category: 'Cloud', description: 'Auth and PostgreSQL.' },
    { name: 'React', category: 'Frameworks', description: 'UI components.' },
    { name: 'Next.js', category: 'Frameworks', description: 'App routing and API routes.' },
    { name: 'Tailwind', category: 'Frameworks', description: 'Utility CSS styling.' },
    { name: 'Node.js', category: 'Backend', description: 'Express APIs for Check8.' },
    { name: 'Phaser 3', category: 'Frameworks', description: '2D game engine for NoseKnow.' },
    { name: 'Vite', category: 'Workflow', description: 'Build tool for NoseKnow and this site.' },
    { name: 'Vitest', category: 'Workflow', description: 'Unit tests for NoseKnow and DevTools.' },
    { name: 'Web Audio API', category: 'Web APIs', description: 'Synthesized game audio in NoseKnow.' },
  ],
  roles: [
    { title: 'Project Manager', description: 'Sprints, milestones, and delivery.' },
    {
      title: 'Lead Developer',
      description: 'React, Next.js, TypeScript & Node.js APIs.',
    },
    {
      title: 'Quality Assurance',
      description: 'WCAG 2.2 AA, keyboard & mobile testing.',
    },
    {
      title: 'Requirements Analysis',
      description: 'User flows, scope & database schemas.',
    },
  ],
  contact: {
    email: 'reguindin.giankarlo@gmail.com',
    // Defaults to /api/contact (Vercel serverless function + Resend). Override only if using another endpoint.
    formEndpoint: '',
    github: 'https://github.com/Nykt04',
    linkedin: 'https://www.linkedin.com/in/gian-karlo-reguindin-762712349/',
  },
  project: projects[0],
  certifications: [
    {
      id: 'cert-tesda-nc3-vgd',
      title: 'National Certificate III (NC III) in Visual Graphic Design',
      issuer: 'TESDA',
      date: 'November 23, 2025 · Valid until Nov 22, 2030',
      credentialId: 'Cert No: 25037103008717 · ULI: ULI-RGC-06-124-03071-001',
      credentialUrl: 'https://www.tesda.gov.ph/',
      image: '/certificates/tesda-nc3-visual-graphic-design.webp',
      skills: ['UI Design', 'UX Design', 'Visual Graphics', 'Logo & Branding', 'Print Media'],
      description: 'TESDA NC III for UI/UX, branding, and print layout.',
    },
    {
      id: 'cert-python-2',
      title: 'Python Essentials 2',
      issuer: 'Cisco Networking Academy',
      date: 'April 23, 2026',
      credentialId: '92939b1c-5da2-4844-8fcd-7d7f76474cc7',
      credentialUrl: 'https://www.netacad.com/',
      image: '/certificates/python-essentials-2.webp',
      skills: ['Python', 'OOP', 'Modules & Packages', 'Exception Handling'],
      description: 'DICT-ITU course on Python OOP, modules, generators, and file handling.',
    },
    {
      id: 'cert-python-1',
      title: 'Python Essentials 1',
      issuer: 'Cisco Networking Academy',
      date: 'April 09, 2026',
      credentialId: '2c63efc5-1369-442c-bd42-908efc9cdcc9',
      credentialUrl: 'https://www.netacad.com/',
      image: '/certificates/python-essentials-1.webp',
      skills: ['Python', 'Data Types', 'Control Flow', 'Functions'],
      description: 'DICT-ITU course on Python basics, control flow, collections, and functions.',
    },
    {
      id: 'cert-fortinet-nse1',
      title: 'Fortinet NSE 1 Certified in Cybersecurity',
      issuer: 'Fortinet Training Institute',
      date: 'October 29, 2026',
      credentialId: '1639037710GR',
      credentialUrl: 'https://training.fortinet.com/admin/tool/certificate/index.php',
      image: '/certificates/fortinet-nse1.webp',
      skills: ['Cybersecurity', 'Network Security', 'Threat Landscape', 'InfoSec'],
      description: 'Covers cyber threats, social engineering, and cloud security basics.',
    },
    {
      id: 'cert-css-essentials',
      title: 'CSS Essentials',
      issuer: 'Cisco Networking Academy',
      date: 'March 11, 2026',
      credentialId: 'DICT-ITU-CSS-2026',
      credentialUrl: 'https://www.netacad.com/',
      image: '/certificates/css-essentials.webp',
      skills: ['CSS3', 'Responsive Design', 'Flexbox & Grid', 'UI Styling'],
      description: 'DICT-ITU course on responsive layouts with Flexbox, CSS Grid, and media queries.',
    },
    {
      id: 'cert-html-essentials',
      title: 'HTML Essentials',
      issuer: 'Cisco Networking Academy',
      date: 'March 07, 2026',
      credentialId: 'DICT-ITU-HTML-2026',
      credentialUrl: 'https://www.netacad.com/',
      image: '/certificates/html-essentials.webp',
      skills: ['HTML5', 'Semantic HTML', 'Web Accessibility', 'DOM Structure'],
      description: 'DICT-ITU course on semantic HTML5 landmarks, accessible forms, and WCAG basics.',
    },
  ],
};

console.assert(
  portfolio.skills.length >= 4 &&
    portfolio.roles.length === 4 &&
    projects.length >= 5 &&
    projects.every((item) => Boolean(item.caseStudyDetail)),
  'Portfolio data self-check failed',
);
