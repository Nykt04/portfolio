import type { PortfolioProject } from '../types/portfolio';

// Keep the featured case study first. Add another entry when you have a fourth project.
// Add real titles, roles, screenshots, and URLs here; no other layout changes are needed.
export const projects: PortfolioProject[] = [
  {
    id: 'project-3',
    slug: 'check8',
    name: 'Check8',
    description:
      'Mobile QR clearance portal replacing paper sign-off slips for Gordon College CCS.',
    category: 'Full-Stack Web App',
    role: 'Full-Stack & Requirements',
    technologies: ['JavaScript', 'Node.js', 'Express', 'HTML5 / CSS3', 'QR Code API', 'Supabase', 'Vercel'],
    screenshot: '/images/check8.webp',
    screenshotAlt: 'Check8 QR-enabled clearance management portal login and overview screen',
    screenshotWidth: 775,
    screenshotHeight: 865,
    repository: '',
    liveDemo: '',
    accessNotice: 'Internal Gordon College CCS system (private team repository).',
    caseStudy: '/projects/check8',
    featured: true,
    roles: [
      {
        title: 'Requirements Analysis',
        description: 'Mapped physical office clearance steps into digital hold states.',
      },
      {
        title: 'Main Contributor (Full-Stack)',
        description: 'Built Node.js/Express clearance routes, QR tokens, and role dashboards.',
      },
      {
        title: 'UI/UX Design',
        description: 'Designed the mobile QR pass, status badges, and Student ID fallback.',
      },
      {
        title: 'Quality Assurance',
        description: 'Tested role guards, duplicate scans, and low-light QR readability.',
      },
    ],
    persona: {
      name: 'Marco Reyes',
      role: 'Illustrative Target Persona · Graduating Student',
      demographics: 'Illustrative Profile · Gordon College CCS Student',
      age: '21',
      education: '4th Year BSCS',
      hometown: 'Olongapo City, Zambales',
      family: 'Eldest sibling supporting family',
      occupation: 'Graduating Student',
      quote: 'Chasing paper signatures wastes hours when nobody tells you what’s missing.',
      scenario: 'Checks pending stations on his phone and scans his QR pass at each desk.',
      goals: [
        'Track every clearance station on one phone screen.',
        'Scan a personal QR pass for fast sign-offs.',
        'See hold reasons before lining up.',
      ],
      painPoints: [
        'Paper slips tear or get lost during finals.',
        'Waiting in line without knowing missing items.',
        'Unclear status across labs, library, and council.',
      ],
      techHabits: [
        'Checks status on mobile browser between classes.',
        'Prefers clear Cleared vs Pending labels.',
      ],
    },
    caseStudyDetail: {
      overview: {
        targetUsers: 'Gordon College CCS students, lab/library staff, council, and faculty.',
        duration: 'April 2026 – November 2026',
        problem: 'Paper clearance slips cause long queues and reset progress if lost.',
        goal: 'Track clearance stations on mobile with one-scan QR sign-offs.',
        teamContext: 'Internal CCS team repository; led core backend routes and UI.',
      },
      understanding: {
        painPoints: [
          {
            title: 'Blindly Waiting in Line',
            detail: 'Put an itemized office checklist upfront before students queue.',
          },
          {
            title: 'Lost Paper Slips',
            detail: 'Replaced fragile paper forms with a synced digital QR pass.',
          },
          {
            title: 'Vague "Pending" Labels',
            detail: 'Added instructor hold notes directly beside each pending row.',
          },
          {
            title: 'Slow Manual Lookups',
            detail: 'Paired live camera QR scanning with manual Student ID search.',
          },
        ],
        problemStatement:
          'CCS students need mobile clearance tracking and QR sign-offs because paper slips get lost and blind queues waste finals time.',
        journeyMap: [
          {
            stage: '1. Check Status',
            action: 'Opens Check8 on phone.',
            feelings: 'Focused on remaining desks.',
            painPoints: 'Unsure where to go first.',
            opportunities: 'Show notes per pending station.',
          },
          {
            stage: '2. Visit Desk',
            action: 'Walks to lab or office.',
            feelings: 'Prepared with items.',
            painPoints: 'Crowded finals hallways.',
            opportunities: 'High-contrast status badges.',
          },
          {
            stage: '3. Scan QR Pass',
            action: 'Shows QR pass to officer.',
            feelings: 'Expects instant scan.',
            painPoints: 'Dim screens fail scans.',
            opportunities: 'Bright white QR quiet-zone card.',
          },
          {
            stage: '4. Cleared',
            action: 'Status updates right away.',
            feelings: 'Relieved with saved proof.',
            painPoints: 'Missing approval time.',
            opportunities: 'Automatic sign-off timestamp.',
          },
        ],
      },
      startingDesign: {
        lofiPrototype: {
          description: '6-screen flow: Login, Student Pass, Events, Admin, Instructor, and Payment Desk.',
          url: 'https://www.figma.com/design/wAT7RW50UdD6mVIZp0bBeQ/CHECK8-%E2%80%94-Low-Fidelity-Wireframes?node-id=0-1&p=f&t=ppyDvmAMFJ44Doie-0',
          image: '/images/check8-lofi-flow.webp',
          alt: 'Check8 6-screen low-fidelity wireframes from Figma',
        },
        usabilityStudy: {
          round1: [
            'Paired status colors with explicit Cleared and Pending labels.',
            'Added manual Student ID lookup beside the camera scanner.',
            'Placed instructor hold notes directly inside pending rows.',
          ],
          round2: [
            'Isolated the QR code on a white card for low-light scans.',
            'Separated student and instructor tools into dedicated dashboards.',
            'Added approval timestamps for a verifiable audit trail.',
          ],
        },
      },
      refiningDesign: {
        mockupsBeforeAfter: [
          {
            title: 'High-Contrast QR Verification Pass',
            notes: 'Placed the QR code on a white card with ID and scan status.',
            before: 'Dark-background QR struggled to scan in low light.',
            beforeImage: '/images/check8-before-qr.webp',
            beforeAlt: 'Low-contrast QR code on a dark card background',
            after: 'White Verification Pass card with student details and scan status.',
            afterImage: '/images/check8-after-qr.webp',
            afterAlt: 'Check8 Verification Pass showing high-contrast white QR code',
          },
          {
            title: 'Clear Status Labels Beyond Color',
            notes: 'Replaced unlabeled dots with explicit Cleared/Pending badges and notes.',
            before: 'Color-only dots forced students to guess status meaning.',
            beforeImage: '/images/check8-before-status.webp',
            beforeAlt: 'Clearance list showing small color dots without text labels',
            after: 'Explicit Cleared/Pending badges, progress bar, and notes.',
            afterImage: '/images/check8-after-status.webp',
            afterAlt: 'Check8 Clearance status table with text badges and instructor notes',
          },
        ],
        mainMockups: [
          {
            title: 'Portal Sign In',
            image: '/images/check8.webp',
            alt: 'Check8 login screen showing Gordon College institutional login',
          },
          {
            title: 'Student Dashboard & QR Pass',
            image: '/images/check8-student.webp',
            alt: 'Check8 Student Dashboard with status badges, progress bar, and QR code',
          },
          {
            title: 'Instructor Dashboard',
            image: '/images/check8-instructor.webp',
            alt: 'Check8 Instructor Dashboard with class counts and QR Verification link',
          },
          {
            title: 'QR Clearance Verification',
            image: '/images/check8-qr-verify.webp',
            alt: 'Check8 Clearance Validation screen with live camera QR scanner and ID fallback',
          },
          {
            title: 'Event Payments',
            image: '/images/check8-events.webp',
            alt: 'Check8 Event Payments screen showing student payment tracking',
          },
          {
            title: 'Admin Dashboard',
            image: '/images/check8-admin.webp',
            alt: 'Check8 Admin Dashboard with student records and CSV/SQLite import',
          },
        ],
        accessibilityConsiderations: [
          'Text + Border Status: Cleared and Pending pills never rely on color alone.',
          'Thumb-Sized Controls: Buttons and tabs meet mobile touch targets.',
          'Responsive Stacking: Tables and QR cards fit phones without horizontal scroll.',
        ],
      },
      goingForward: {
        impact: 'Replaced Gordon College CCS paper slips with trackable QR clearance.',
        whatILearned: 'Always pair camera scanners with manual ID fallback for hardware reliability.',
        nextSteps: [
          'Export printable PDF clearance summaries.',
          'Display live office hours per signatory desk.',
          'Expand checkpoints across semester events.',
        ],
      },
    },
  },
  {
    id: 'featured-project',
    slug: 'ace-it',
    name: 'ACE IT',
    description:
      'Distraction-free study app with AI flashcard generation and active recall.',
    category: 'EdTech Web App',
    role: 'PM · Lead Dev · QA',
    technologies: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'Supabase', 'Vercel', 'Figma'],
    screenshot: '/images/ace-it.webp',
    screenshotAlt: 'ACE IT web application account login and registration screen',
    screenshotWidth: 1024,
    screenshotHeight: 640,
    repository: 'https://github.com/Nykt04/_AceIt',
    liveDemo: 'https://ace-it-ten.vercel.app/',
    caseStudy: '/projects/ace-it',
    featured: false,
    roles: [
      {
        title: 'Project Manager',
        description: 'Scoped sprints, prioritized features, and aligned design with code.',
      },
      {
        title: 'Lead Developer',
        description: 'Built Next.js views, TypeScript components, Supabase auth, and AI routes.',
      },
      {
        title: 'Quality Assurance',
        description: 'Verified auth flows, WCAG 2.2 AA contrast, and keyboard navigation.',
      },
      {
        title: 'Requirements Analysis',
        description: 'Translated student study habits into Supabase schemas and deck flows.',
      },
    ],
    persona: {
      name: 'Sophia Ramos',
      role: 'Illustrative Target Persona · Undergraduate Learner',
      demographics: 'Illustrative Profile · 2nd Year BSCS Student',
      age: '20',
      education: '2nd Year BSCS',
      hometown: 'Olongapo City, Zambales',
      family: 'Lives with parents and sibling',
      occupation: 'Full-time Student',
      quote: 'During finals, I need flashcards fast without typing 80 slides from scratch.',
      scenario: 'Reviews slides on phone between classes and drills decks at night.',
      goals: [
        'Generate flashcard sets from lecture notes quickly.',
        'Practice active recall on phone and laptop.',
        'Keep study decks synced in one account.',
      ],
      painPoints: [
        'Manual card typing takes hours before exams.',
        'Other study apps paywall basic AI generation.',
        'Cluttered dashboards break late-night focus.',
      ],
      techHabits: [
        'Switches between phone commutes and laptop study.',
        'Prefers low-glare dark mode.',
      ],
    },
    caseStudyDetail: {
      overview: {
        targetUsers: 'College and senior high students studying dense lecture slides.',
        duration: 'August 2025 – November 2025',
        problem: 'Manual flashcard typing is slow and existing apps paywall AI or clutter screens.',
        goal: 'Offer one quiet workspace to upload notes, generate cards, and drill recall.',
        teamContext: 'Led sprint planning, requirements, QA, and Next.js full-stack build.',
      },
      understanding: {
        painPoints: [
          {
            title: 'Slow Manual Card Setup',
            detail: 'Added file upload and AI generation alongside manual card editing.',
          },
          {
            title: 'Jumping Between Apps',
            detail: 'Unified deck authoring, uploads, and quiz mode in one workspace.',
          },
          {
            title: 'Harsh Late-Night Screens',
            detail: 'Designed a calm, ad-free dark theme for night review.',
          },
          {
            title: 'Unsynced Study Progress',
            detail: 'Connected Supabase auth so decks sync across phone and laptop.',
          },
        ],
        problemStatement:
          'Students need a fast way to turn lecture outlines into flashcards because manual setup steals exam prep time.',
        journeyMap: [
          {
            stage: '1. Sign In',
            action: 'Reviews Terms and logs in.',
            feelings: 'Clear on data privacy.',
            painPoints: 'Opaque login walls.',
            opportunities: '3-step upfront consent flow.',
          },
          {
            stage: '2. Build Deck',
            action: 'Uploads notes or runs AI.',
            feelings: 'Fast starter deck ready.',
            painPoints: 'Rigid AI output.',
            opportunities: 'Editable cards post-generation.',
          },
          {
            stage: '3. Active Recall',
            action: 'Flips cards via Space or tap.',
            feelings: 'Focused study session.',
            painPoints: 'Tiny mobile buttons.',
            opportunities: 'Full-card tap & shortcuts.',
          },
          {
            stage: '4. Sync Later',
            action: 'Resumes saved decks.',
            feelings: 'Organized before exams.',
            painPoints: 'Losing sets on new devices.',
            opportunities: 'Cloud sync via Supabase.',
          },
        ],
      },
      startingDesign: {
        lofiPrototype: {
          description: '6-screen flow: Auth, Dashboard, AI Generator, Deck Cards, Flashcards, and Quiz Mode.',
          url: 'https://www.figma.com/design/nEYnHjFgojJYzfRzm8BEjr/ACE-IT-%E2%80%94-Low-Fidelity-Wireframes?node-id=2-2&p=f&t=MimFHK2uCKnydipz-0',
          image: '/images/ace-it-lofi-flow.webp',
          alt: 'ACE IT 6-screen low-fidelity wireframes from Figma',
        },
        usabilityStudy: {
          round1: [
            'Added clear Terms and Privacy consent steps before login.',
            'Moved navigation into a drawer to keep study headers quiet.',
            'Split Create, Upload, and AI Generate into three starter cards.',
          ],
          round2: [
            'Tuned dark-mode contrast for comfortable midnight reading.',
            'Added Google OAuth alongside Email/Password login.',
            'Anchored recall controls near the bottom for mobile reach.',
          ],
        },
      },
      refiningDesign: {
        mockupsBeforeAfter: [
          {
            title: 'Onboarding & Consent Flow',
            notes: 'Added a 3-step onboarding and privacy preview before sign-in.',
            before: 'Direct login wall with zero product or privacy context.',
            beforeImage: '/images/ace-it-before-onboarding.webp',
            beforeAlt: 'Direct login wall without onboarding context',
            after: '3-step onboarding and consent preview before account login.',
            afterImage: '/images/ace-it-after-onboarding.webp',
            afterAlt: 'Sequential onboarding and consent flow for ACE IT',
          },
          {
            title: 'Flexible Sign-In Options',
            notes: 'Added Google Sign-In and password reset beside email login.',
            before: 'Email-only form without OAuth or password recovery.',
            beforeImage: '/images/ace-it-before-auth.webp',
            beforeAlt: 'Early email-only login form',
            after: 'Sign-In card with Email, Forgot Password, and Google OAuth.',
            afterImage: '/images/ace-it.webp',
            afterAlt: 'ACE IT live login screen with Email and Google Sign-In',
          },
        ],
        mainMockups: [
          {
            title: 'Account Login & Sign Up',
            image: '/images/ace-it.webp',
            alt: 'ACE IT live login screen with Study Email and Continue with Google',
          },
          {
            title: 'Study Decks Dashboard',
            image: '/images/ace-it-dashboard.webp',
            alt: 'ACE IT Study Decks dashboard with manual and AI generate options',
          },
          {
            title: 'Generate Study Deck',
            image: '/images/ace-it-generate.webp',
            alt: 'ACE IT Generate Study Deck screen with topic and difficulty controls',
          },
          {
            title: 'Study Deck Overview',
            image: '/images/ace-it-deck.webp',
            alt: 'ACE IT Study Deck Overview showing Flashcards and Quiz modes',
          },
          {
            title: 'Flashcards Active Recall',
            image: '/images/ace-it-flashcard.webp',
            alt: 'ACE IT Flashcards screen with Space-to-flip card and Next/Prev controls',
          },
          {
            title: 'Quiz Mode',
            image: '/images/ace-it-quiz.webp',
            alt: 'ACE IT Quiz Mode screen with multiple-choice options and score counter',
          },
        ],
        accessibilityConsiderations: [
          'Low-Glare Contrast: Crisp text on calm dark surfaces prevents eye strain.',
          'Full Keyboard Study: Spacebar card flips and clean Tab order across modes.',
          'Mobile-First Stacking: Decks and quizzes fit narrow viewports with zero scroll.',
        ],
      },
      goingForward: {
        impact: 'Live at ace-it-ten.vercel.app, giving students an ad-free AI study workspace.',
        whatILearned: 'Stripping dashboard noise directly improves study speed and retention.',
        nextSteps: [
          'Add spaced-repetition scheduling for missed cards.',
          'Expand PDF and slide deck file parsing.',
          'Run full screen-reader audit across quiz states.',
        ],
      },
    },
  },
  {
    id: 'project-2',
    slug: 'crhs-web',
    name: 'CRHS Web',
    description:
      'Fast mobile-first school portal built for prepaid mobile data.',
    category: 'School Web Portal',
    role: 'Lead Frontend & UI',
    technologies: ['HTML5', 'CSS3 / Flexbox & Grid', 'JavaScript (ES6+)', 'Responsive Design', 'Vercel'],
    screenshot: '/images/crhs-web.webp',
    screenshotAlt: 'Castillejos Resettlement High School (CRHS Web) official portal homepage',
    screenshotWidth: 1024,
    screenshotHeight: 640,
    repository: 'https://github.com/Nykt04/CRHS_Web',
    liveDemo: 'https://crhs-web.vercel.app/home.html',
    caseStudy: '/projects/crhs-web',
    featured: false,
    roles: [
      {
        title: 'UI/UX Designer',
        description: 'Designed high-contrast, mobile-first layouts for parents and students.',
      },
      {
        title: 'Lead Frontend Developer',
        description: 'Built semantic HTML5, CSS Grid/Flexbox, and vanilla JS with zero bloat.',
      },
      {
        title: 'Quality Assurance',
        description: 'Checked responsive breakpoints, link integrity, and light/dark contrast.',
      },
      {
        title: 'Content Architecture',
        description: 'Structured bulletins, admissions steps, and faculty under clear headings.',
      },
    ],
    persona: {
      name: 'Elena Cruz',
      role: 'Illustrative Target Persona · Parent / Guardian',
      demographics: 'Illustrative Profile · Castillejos, Zambales',
      age: '42',
      education: 'Parent / Guardian',
      hometown: 'Castillejos, Zambales',
      family: 'Mother of two Junior High students',
      occupation: 'Working Parent',
      quote: 'Parents shouldn’t scroll through group chats just to find enrollment dates.',
      scenario: 'Checks enrollment steps and notices on a budget Android using prepaid data.',
      goals: [
        'Find enrollment checklists and news in seconds.',
        'View school contacts without creating an account.',
        'Read cleanly on entry-level Android screens.',
      ],
      painPoints: [
        'School memos get buried in social media chats.',
        'Heavy pages stall on prepaid cellular data.',
        'Unlabeled icon menus confuse mobile visitors.',
      ],
      techHabits: [
        'Browses on budget Android with prepaid data.',
        'Prefers labeled buttons and readable type.',
      ],
    },
    caseStudyDetail: {
      overview: {
        targetUsers: 'High school students, parents, incoming enrollees, and faculty.',
        duration: 'July 2026 – August 2026',
        problem: 'Official memos and enrollment guides get buried in social feeds and slow sites.',
        goal: 'Ship a lightweight portal that loads fast on cellular data in two taps.',
        teamContext: 'Designed UI architecture and coded the zero-framework frontend.',
      },
      understanding: {
        painPoints: [
          {
            title: 'Notices Buried in Chats',
            detail: 'Placed official announcements and enrollment links directly on home.',
          },
          {
            title: 'Slow Prepaid Loads',
            detail: 'Used lean HTML, CSS, and vanilla JS to eliminate bundle overhead.',
          },
          {
            title: 'Unlabeled Icon Menus',
            detail: 'Paired the menu icon with a visible "Menu" text label.',
          },
          {
            title: 'Hidden Admissions Info',
            detail: 'Added an Enroll CTA and dedicated Admissions and Contact pages.',
          },
        ],
        problemStatement:
          'Parents and students need a fast mobile school portal because social feeds bury official enrollment steps.',
        journeyMap: [
          {
            stage: '1. Land on Home',
            action: 'Opens portal on mobile data.',
            feelings: 'Wants quick answers.',
            painPoints: 'Slow pages or popups.',
            opportunities: 'Instant load with clear hero.',
          },
          {
            stage: '2. Verify School',
            action: 'Sees DepEd ID 301016 badge.',
            feelings: 'Reassured by official ID.',
            painPoints: 'Unclear track labels.',
            opportunities: 'Plain Junior High & ARAL cards.',
          },
          {
            stage: '3. Check Steps',
            action: 'Taps Menu -> Admissions.',
            feelings: 'Guided step-by-step.',
            painPoints: 'Deeply nested submenus.',
            opportunities: 'Grouped slide-out drawer.',
          },
          {
            stage: '4. Contact School',
            action: 'Finds phone and DepEd email.',
            feelings: 'Confident in details.',
            painPoints: 'Outdated contact numbers.',
            opportunities: 'Pinned contacts in drawer & footer.',
          },
        ],
      },
      startingDesign: {
        lofiPrototype: {
          description: '6-screen flow: Home, Nav Drawer, Curriculum, Admissions, Faculty, and News.',
          url: 'https://www.figma.com/design/yFPXRCpF5VLj3cXnQIT0Mv',
          image: '/images/crhs-lofi-flow.webp',
          alt: 'CRHS Web 6-screen low-fidelity wireframes from Figma',
        },
        usabilityStudy: {
          round1: [
            'Added a visible "Menu" label beside the navigation icon.',
            'Placed DepEd accreditation and admissions highlights under the hero.',
            'Grouped drawer links into Academics and Campus Life sections.',
          ],
          round2: [
            'Added a light/dark toggle with school green and gold accents.',
            'Structured Admissions into a 4-step enrollment guide and FAQ.',
            'Added category filter chips on the News page.',
          ],
        },
      },
      refiningDesign: {
        mockupsBeforeAfter: [
          {
            title: 'Organized Navigation & Labeled Menu',
            notes: 'Upgraded flat unlabeled links into a labeled, grouped Menu drawer.',
            before: 'Unlabeled icon opening an ungrouped link list.',
            beforeImage: '/images/crhs-before-nav.webp',
            beforeAlt: 'Early CRHS Portal navigation draft with unlabeled icon',
            after: 'Labeled Menu drawer with grouped links and school contacts.',
            afterImage: '/images/crhs-menu.webp',
            afterAlt: 'CRHS Web navigation drawer showing grouped links',
          },
          {
            title: 'Visual Branding & Readability',
            notes: 'Applied school colors, DepEd ID badge, and campus photo across themes.',
            before: 'Unstyled draft without school crest, colors, or campus photo.',
            beforeImage: '/images/crhs-before-hero.webp',
            beforeAlt: 'Early unstyled CRHS homepage draft',
            after: 'Branded homepage with campus photo and DepEd ID 301016 badge.',
            afterImage: '/images/crhs-home.webp',
            afterAlt: 'CRHS Web polished homepage with school branding and campus photo',
          },
        ],
        mainMockups: [
          {
            title: 'Homepage & Hero Banner',
            image: '/images/crhs-home.webp',
            alt: 'CRHS Web Homepage showing crest, DepEd ID badge, and Enroll CTA',
          },
          {
            title: 'Curriculum & DepEd ARAL',
            image: '/images/crhs-academics.webp',
            alt: 'CRHS Web Academics page showing Junior High and ARAL Program cards',
          },
          {
            title: 'Admissions & Enrollment Guide',
            image: '/images/crhs-admissions.webp',
            alt: 'CRHS Web Admissions page showing 4-step enrollment process',
          },
          {
            title: 'Faculty & Leadership Directory',
            image: '/images/crhs-faculty.webp',
            alt: 'CRHS Web Faculty page showing school leadership and departments',
          },
        ],
        accessibilityConsiderations: [
          'Daylight Contrast: High-contrast text remains legible outdoors and in dark mode.',
          'Labeled Controls: Labeled Menu button and semantic headings aid screen readers.',
          'Low-Data Performance: Zero framework overhead ensures instant loads on cellular data.',
        ],
      },
      goingForward: {
        impact: 'Centralized official CRHS news and enrollment guides at crhs-web.vercel.app.',
        whatILearned: 'Lean HTML/CSS directly improves access for families on budget devices.',
        nextSteps: [
          'Add a lightweight CMS for staff notices.',
          'Provide a Tagalog / English toggle.',
          'Offer printable enrollment checklists.',
        ],
      },
    },
  },
  {
    id: 'project-4',
    slug: 'devtools',
    name: 'DevTools',
    description:
      'Privacy-first, offline-ready browser hub for file conversion, compression, PDF tools, and UI color utilities.',
    category: 'Web Utility PWA',
    role: 'Solo Dev · UI/UX · QA',
    technologies: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'WebAssembly', 'Serwist PWA', 'Vercel'],
    screenshot: '/images/devtools.webp',
    screenshotAlt: 'DevTools browser-local file conversion, compression, and design utility hub homepage',
    screenshotWidth: 1024,
    screenshotHeight: 640,
    repository: 'https://github.com/Nykt04/devtools',
    liveDemo: 'https://devtools-indol.vercel.app/',
    caseStudy: '/projects/devtools',
    featured: false,
    roles: [
      {
        title: 'Requirements Analysis',
        description: 'Scoped 21 browser-local file tools and 5 UI design utilities around a zero-upload privacy model.',
      },
      {
        title: 'Lead Developer',
        description:
          'Built registry-driven Next.js App Router tools, lazy WASM/Canvas/ONNX engines, QPDF unlock API, and Serwist offline PWA.',
      },
      {
        title: 'UI/UX Design',
        description:
          'Designed the universal file dropzone, Ctrl+K command palette, pinned utilities sidebar, and 4 WCAG AA light/dark themes.',
      },
      {
        title: 'Quality Assurance',
        description:
          'Verified conversion pipelines, memory guardrails, and core flows with Vitest unit suites and Playwright E2E smoke tests.',
      },
    ],
    persona: {
      name: 'Nadia Santos',
      role: 'Illustrative Target Persona · Student & Designer',
      demographics: 'Illustrative Profile · Remote Freelancer & Student',
      age: '22',
      education: 'BS Information Technology',
      hometown: 'Olongapo City, Zambales',
      family: 'Shares laptop across coursework and side projects',
      occupation: 'Student & Freelance Designer',
      quote: 'I just want to convert a PDF or compress images without uploading private docs or hitting paywalls.',
      scenario: 'Converts lecture PDFs to Word/Excel, removes product backgrounds, and checks UI color contrast offline.',
      goals: [
        'Convert and compress sensitive files without uploading them to third-party servers.',
        'Jump straight to any file or color tool from one universal dropzone or Ctrl+K search.',
        'Use core document, image, and color utilities even with unstable or offline internet.',
      ],
      painPoints: [
        'Online file converters cap daily tasks, add watermarks, or upload private PDFs to remote clouds.',
        'Installing separate desktop apps just to merge PDFs, compress videos, or check WCAG contrast.',
        'Juggling ad-heavy tabs for everyday file and UI color conversions.',
      ],
      techHabits: [
        'Prefers keyboard shortcuts (Ctrl+K) and dark mode for long study or design sessions.',
        'Works on browser-first tools across laptop and phone.',
      ],
    },
    caseStudyDetail: {
      overview: {
        targetUsers: 'Students, developers, and creators needing fast, private file and UI color tools.',
        duration: 'December 2026 (v1.0 – v1.6)',
        problem:
          'Most web converters upload private documents to remote servers, throttle usage, or scatter tools behind cluttered ads.',
        goal: 'Run 21 file/media utilities and 5 UI color tools locally in the browser with offline PWA support.',
        teamContext: 'Solo project from architecture spec to v1.6.0 Vercel deployment.',
      },
      understanding: {
        painPoints: [
          {
            title: 'Privacy Risk on Remote Uploads',
            detail:
              'Processed images, PDFs, Office docs, OCR, ZIPs, and video locally via Canvas, WebAssembly, and on-device AI.',
          },
          {
            title: 'Heavy Initial Bundles',
            detail:
              'Lazy-loaded heavy WASM and ONNX engines (FFmpeg, background removal, PDF.js) only when a tool runs.',
          },
          {
            title: 'Slow Tool Discovery',
            detail:
              'Added a homepage Universal Dropzone with MIME/extension auto-routing and a Ctrl+K command palette.',
          },
          {
            title: 'No Offline Reliability',
            detail:
              'Configured Serwist service worker precaching and self-hosted PDF.js assets so cached tools run offline.',
          },
        ],
        problemStatement:
          'Users handling sensitive documents and media need a fast, zero-upload browser suite because cloud converters expose private files and break offline.',
        journeyMap: [
          {
            stage: '1. Drop or Search',
            action: 'Drops a file or presses Ctrl+K.',
            feelings: 'Wants instant routing.',
            painPoints: 'Hunting through long menus.',
            opportunities: 'Auto-detected matching tools.',
          },
          {
            stage: '2. Local Handoff',
            action: 'Opens matched /tools/<slug> view.',
            feelings: 'Reassured files stay local.',
            painPoints: 'Re-selecting the same file.',
            opportunities: 'Ephemeral in-memory handoff.',
          },
          {
            stage: '3. Process Locally',
            action: 'Tracks progress or cancels anytime.',
            feelings: 'Informed on heavy WASM runs.',
            painPoints: 'Frozen tabs or opaque errors.',
            opportunities: 'Two-phase progress & size caps.',
          },
          {
            stage: '4. Export & Reuse',
            action: 'Downloads output or batch ZIP.',
            feelings: 'Confident in zero-upload privacy.',
            painPoints: 'Re-downloading models offline.',
            opportunities: 'PWA caching & ObjectURL cleanup.',
          },
        ],
      },
      startingDesign: {
        lofiPrototype: {
          description:
            'Registry-driven architecture: one typed ToolDef drives static /tools/<slug> routes, Universal Dropzone matching, Ctrl+K search, SEO metadata, and sitemap.xml; the Design Toolkit mirrors the pattern under /design/<id>.',
        },
        usabilityStudy: {
          intro:
            'Iterative UX and QA refinements shipped across v1.0–v1.6 and verified with 10 Vitest unit suites and 4 Playwright E2E specs.',
          round1: [
            'Expanded from a 6-tool MVP to 21 dedicated converters (PDF to/from Word, Excel, PowerPoint, PDF/A, OCR, HTML/Scan to PDF, media, and Unlock PDF).',
            'Added a pinned utilities sidebar and a dedicated /design hub with 5 client-side color and WCAG contrast tools.',
            'Self-hosted PDF.js cmaps, fonts, and WASM assets so Serwist precaching works reliably offline.',
          ],
          round2: [
            'Shipped 4 standalone themes (Default, YouTube, Kathea, Green) with independent Light, Dark, and System modes.',
            'Tuned dark-mode palettes for lower glare with WCAG AA contrast and fixed ThemePicker popover overflow on narrow screens.',
            'Added soft/hard file-size caps, honest size-increase notices, and AbortController / FFmpeg cancellation controls.',
          ],
        },
      },
      refiningDesign: {
        mockupsBeforeAfter: [],
        mainMockups: [
          {
            title: 'Utility Hub & Universal Dropzone',
            image: '/images/devtools.webp',
            alt: 'DevTools homepage featuring the Universal Dropzone and 21-tool navigation bar',
          },
          {
            title: 'Universal File Converter',
            image: '/images/devtools-converter.webp',
            alt: 'DevTools Universal File Converter supporting PDF, Office, spreadsheets, images, and media locally',
          },
          {
            title: 'Design Toolkit Hub',
            image: '/images/devtools-design.webp',
            alt: 'DevTools Design Toolkit hub showing searchable client-side color utilities',
          },
          {
            title: 'WCAG Contrast Checker & Live Preview',
            image: '/images/devtools-contrast.webp',
            alt: 'DevTools Contrast Checker with RGB sliders, color locks, and live WCAG typography preview',
          },
        ],
        accessibilityConsiderations: [
          'WCAG AA Multi-Theme Tokens: Calibrated all 4 light/dark palettes with semantic tokens and zero cross-theme bleed.',
          'Keyboard-First Navigation: Full Ctrl+K command palette search, Escape dismissal, and uniform 40px navbar targets.',
          'Built-In A11y Utilities: Includes a live WCAG AA/AAA Contrast Checker with auto-fix and a 4-mode color blindness simulator.',
        ],
      },
      goingForward: {
        impact: 'Live at devtools-indol.vercel.app (v1.6.0) with 21 file utilities, 5 design tools, and offline PWA caching.',
        whatILearned: 'A single typed registry prevents routing, search, and SEO drift as a multi-tool app scales.',
        nextSteps: [
          'Expand Design Toolkit beyond Phase 1 Color into CSS, Typography, and SVG utilities.',
          'Explore optional WebGPU acceleration for faster local media and OCR workloads.',
          'Benchmark real-device mobile memory limits on large video and multi-file PDF batches.',
        ],
      },
    },
  },
  {
    id: 'project-5',
    slug: 'noseknow',
    name: 'NoseKnow',
    description:
      'Cozy 16-bit pixel-art perfumery guessing game with procedural textures, Daily mode, and synthesized Web Audio.',
    category: 'Browser Pixel Game',
    role: 'Solo Dev · Game UI · QA',
    technologies: ['Phaser 3', 'TypeScript', 'Vite', 'Web Audio API', 'HTML5 / CSS3', 'Vercel'],
    screenshot: '/images/noseknow.webp',
    screenshotAlt: 'NoseKnow 16-bit pixel-art perfumery guessing game boutique counter stage and scent board',
    screenshotWidth: 1024,
    screenshotHeight: 640,
    repository: 'https://github.com/Nykt04/NoseKnow',
    liveDemo: 'https://noseknow.vercel.app/',
    caseStudy: '/projects/noseknow',
    featured: false,
    roles: [
      {
        title: 'Requirements Analysis',
        description:
          'Modeled 30 iconic fragrances, top/heart/base note pyramids, Classic vs. Daily rules, and 3 difficulty tiers.',
      },
      {
        title: 'Lead Developer',
        description:
          'Engineered the Phaser 3 boutique stage, procedural 16-bit pixel textures, deterministic daily RNG, and Web Audio synthesizer.',
      },
      {
        title: 'UI/UX Design',
        description:
          'Crafted the neo-brutalist pixel HUD, interactive scent board, thermal receipt modal, and Dark Velvet / Vintage Parchment themes.',
      },
      {
        title: 'Quality Assurance',
        description:
          'Covered option de-duplication, answer matching, daily seeding, hints, scoring, and stats across 8 Vitest test suites.',
      },
    ],
    persona: {
      name: 'Camille Cruz',
      role: 'Illustrative Target Persona · Casual Web Gamer',
      demographics: 'Illustrative Profile · Fragrance Enthusiast & Daily Puzzle Player',
      age: '23',
      education: 'BA Communication',
      hometown: 'Olongapo City, Zambales',
      family: 'Plays daily browser puzzles during study breaks',
      occupation: 'Fragrance Hobbyist & Student',
      quote: 'I love daily guessing games I can finish in two minutes and share without spoiling the answer.',
      scenario: 'Plays the Daily perfume puzzle on mobile or laptop, inspects note clues, and shares her thermal receipt.',
      goals: [
        'Play a quick daily fragrance puzzle with zero sign-up or downloads.',
        'Scale challenge from relaxed multiple choice to free-text recall.',
        'Share daily scores cleanly without spoiling the answer for friends.',
      ],
      painPoints: [
        'Trivia games often show ambiguous distractors or require accounts to track streaks.',
        'Static text quizzes lack tactile visual and audio feedback.',
        'Pixel-art UIs easily become cramped or unreadable on narrow screens.',
      ],
      techHabits: [
        'Plays daily browser games on desktop and phone.',
        'Uses keyboard shortcuts on desktop and quick taps on mobile.',
      ],
    },
    caseStudyDetail: {
      overview: {
        targetUsers: 'Casual browser gamers, daily puzzle fans, and fragrance enthusiasts.',
        duration: 'December 2026',
        problem:
          'Most web trivia games feel like static forms without atmosphere, balanced choices, or instant zero-asset load speed.',
        goal: 'Deliver an instant-loading 16-bit perfumery game with procedural art, synthesized audio, and replayable Classic and Daily modes.',
        teamContext: 'Solo TypeScript game build deployed on Vercel with Vitest coverage.',
      },
      understanding: {
        painPoints: [
          {
            title: 'Ambiguous Multiple-Choice Distractors',
            detail:
              'Wrote a choice builder guaranteeing no wrong bottle in Easy mode shares 2+ displayed notes with the answer.',
          },
          {
            title: 'Slow External Sprite Loads',
            detail:
              'Generated 16-bit pixel-art bottles, guests, notes, and particle effects procedurally with drop-in PNG override support.',
          },
          {
            title: 'One-Size Difficulty',
            detail:
              'Split play into Easy (4-bottle picks), Med (non-spoiling autocomplete), and Hard (free typing with live hangman slots).',
          },
          {
            title: 'Static Trivia Feel',
            detail:
              'Paired an animated Phaser boutique counter, clickable note spritzes, and procedural Web Audio SFX with a thermal share receipt.',
          },
        ],
        problemStatement:
          'Daily puzzle players want a tactile, instant-loading guessing game because plain text quizzes lack personality and fair hint progression.',
        journeyMap: [
          {
            stage: '1. Enter Boutique',
            action: 'Loads stage & greets animated guest.',
            feelings: 'Drawn into pixel atmosphere.',
            painPoints: 'Slow sprite loading screens.',
            opportunities: 'Procedural 16-bit canvas textures.',
          },
          {
            stage: '2. Inspect Notes',
            action: 'Taps Top, Heart, Base notes or [H].',
            feelings: 'Curious solving scent pyramid.',
            painPoints: 'Too-easy or useless clues.',
            opportunities: '5 progressive -20 pt hint options.',
          },
          {
            stage: '3. Pick or Type',
            action: 'Guesses via Easy, Med, or Hard.',
            feelings: 'Challenged at chosen skill level.',
            painPoints: 'Spoiled autocomplete options.',
            opportunities: 'Non-spoiling filter & hangman slots.',
          },
          {
            stage: '4. Receipt & Share',
            action: 'Views score receipt & countdown.',
            feelings: 'Proud of clean streak.',
            painPoints: 'Spoiling the Daily answer.',
            opportunities: 'Spoiler-free emoji share & local stats.',
          },
        ],
      },
      startingDesign: {
        lofiPrototype: {
          description:
            'Dual-layer game architecture: full-viewport Phaser 3 pixel-art stage (BootScene + ShopStageScene) paired with a responsive DOM HUD, 6 animated guest personas, and pure TypeScript systems for daily seeding, scoring, and Web Audio.',
        },
        usabilityStudy: {
          intro:
            'Gameplay balancing and UI polish verified across 8 Vitest unit suites (choices, matching, daily, hints, scoring, stats, data, and audio).',
          round1: [
            'Enforced Easy-mode distractor filtering so wrong bottles never overlap 2+ visible notes with the target fragrance.',
            'Kept Med autocomplete non-spoiling while supporting aliases and fuzzy matching across all 30 perfumes.',
            'Implemented deterministic calendar-day Daily seeding with localStorage replay lock and live midnight countdown.',
          ],
          round2: [
            'Added Dark Velvet and Light Vintage Parchment themes with instant pre-paint localStorage theme restore.',
            'Wired full keyboard controls ([1-4] picks, [H] hints, [M] mute, [Enter]/[Space] continue, [Esc] dialogs).',
            'Scaled logical canvas resolution dynamically via ResizeObserver so pixel art stays crisp across desktop and mobile.',
          ],
        },
      },
      refiningDesign: {
        mockupsBeforeAfter: [],
        mainMockups: [
          {
            title: 'Boutique Counter & Scent Board (Dark Velvet)',
            image: '/images/noseknow.webp',
            alt: 'NoseKnow Dark Velvet theme showing animated guest, top/heart/base scent board, and 4-bottle Easy picks',
          },
          {
            title: 'Vintage Parchment Light Theme',
            image: '/images/noseknow-light.webp',
            alt: 'NoseKnow Light Vintage Parchment theme with matching pixel-art counter and high-contrast HUD',
          },
          {
            title: 'Progressive Hint Drawer',
            image: '/images/noseknow-hints.webp',
            alt: 'NoseKnow expanded hint bar offering Brand, Decade, Family, 1st Letter, and Extra Note clues',
          },
          {
            title: 'Daily Challenge & Hard Hangman Mode',
            image: '/images/noseknow-daily.webp',
            alt: 'NoseKnow Daily mode on Hard difficulty with live hangman letter slots and text input',
          },
        ],
        accessibilityConsiderations: [
          'Full Keyboard Controls: Supports 1-4 selection, H hints, M audio mute, Enter/Space progression, and Escape modal close.',
          'Dual Theme Contrast: Switchable Dark Velvet and Light Vintage Parchment palettes with clear focus outlines and audio mute.',
          'Live Status & Semantic Dialogs: Uses aria-live gameplay regions, native <dialog> receipts/modals, and crisp viewport scaling.',
        ],
      },
      goingForward: {
        impact: 'Live at noseknow.vercel.app with 30 perfumes, 6 animated guests, Classic & Daily modes, and zero external sprite files.',
        whatILearned: 'Separating pure TypeScript game rules from Phaser rendering makes gameplay edge cases fast to unit-test.',
        nextSteps: [
          'Add optional custom pixel-art PNG overrides under /public/assets/ for richer bottle silhouettes.',
          'Expand the fragrance catalog and scent note library beyond the initial 30 perfumes.',
          'Add a reduced-motion toggle for spritz particles and dialogue typewriter speed.',
        ],
      },
    },
  },
];

export const defaultFeaturedId = (projects.find((item) => item.featured) || projects[0]).id;
