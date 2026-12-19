import type { PortfolioProject } from '../types/portfolio';

// Keep the featured case study first. Add another entry when you have a fourth project.
// Add real titles, roles, screenshots, and URLs here; no other layout changes are needed.
export const projects: PortfolioProject[] = [
  {
    id: 'project-3',
    slug: 'check8',
    name: 'Check8',
    description:
      'Mobile QR clearance portal for Gordon College CCS, replacing paper slips.',
    category: 'Full-Stack Web App',
    role: 'Full-Stack & Requirements',
    technologies: ['JavaScript', 'Node.js', 'Express', 'HTML5 / CSS3', 'QR Code API', 'Supabase', 'Vercel'],
    screenshot: '/images/check8.webp',
    screenshotAlt: 'Check8 QR-enabled clearance management portal login and overview screen',
    screenshotWidth: 775,
    screenshotHeight: 865,
    repository: '',
    liveDemo: '',
    accessNotice: 'Internal Gordon College CCS system; private repo.',
    caseStudy: '/projects/check8',
    featured: true,
    roles: [
      {
        title: 'Requirements Analysis',
        description: 'Turned physical clearance steps into digital hold states.',
      },
      {
        title: 'Main Contributor (Full-Stack)',
        description: 'Built Express clearance routes, QR tokens, and role dashboards.',
      },
      {
        title: 'UI/UX Design',
        description: 'Designed the mobile QR pass, status badges, and ID search fallback.',
      },
      {
        title: 'Quality Assurance',
        description: 'Tested role guards, duplicate scans, and low-light QR scans.',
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
        problem: 'Paper slips cause long lines and reset progress if lost.',
        goal: 'Let students track stations on their phone and clear with one QR scan.',
        teamContext: 'Internal CCS team repo; led core backend routes and UI.',
      },
      understanding: {
        painPoints: [
          {
            title: 'Waiting in the Wrong Line',
            detail: 'Showed an itemized office checklist before students line up.',
          },
          {
            title: 'Lost Paper Slips',
            detail: 'Replaced paper forms with a synced digital QR pass.',
          },
          {
            title: 'Vague "Pending" Labels',
            detail: 'Put instructor hold notes beside each pending row.',
          },
          {
            title: 'Slow Manual Lookups',
            detail: 'Paired camera QR scanning with manual Student ID search.',
          },
        ],
        problemStatement:
          'CCS students need mobile clearance tracking and QR sign-offs so lost slips and blind lines do not waste finals week.',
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
          description: '6 screens: Login, Student Pass, Events, Admin, Instructor, and Payment Desk.',
          url: 'https://www.figma.com/design/wAT7RW50UdD6mVIZp0bBeQ/CHECK8-%E2%80%94-Low-Fidelity-Wireframes?node-id=0-1&p=f&t=ppyDvmAMFJ44Doie-0',
          image: '/images/check8-lofi-flow.webp',
          alt: 'Check8 6-screen low-fidelity wireframes from Figma',
        },
        usabilityStudy: {
          round1: [
            'Added Cleared and Pending text beside status colors.',
            'Added manual Student ID lookup next to the camera scanner.',
            'Put instructor hold notes inside pending rows.',
          ],
          round2: [
            'Put the QR code on a white card for dim screens.',
            'Split student and instructor tools into separate dashboards.',
            'Added approval timestamps for a clear record.',
          ],
        },
      },
      refiningDesign: {
        mockupsBeforeAfter: [
          {
            title: 'High-Contrast QR Pass',
            notes: 'Moved the QR code onto a white card with ID and scan status.',
            before: 'Dark QR background failed to scan in dim rooms.',
            beforeImage: '/images/check8-before-qr.webp',
            beforeAlt: 'Low-contrast QR code on a dark card background',
            after: 'White pass card with student details and scan status.',
            afterImage: '/images/check8-after-qr.webp',
            afterAlt: 'Check8 Verification Pass showing high-contrast white QR code',
          },
          {
            title: 'Status Labels Beyond Color',
            notes: 'Replaced plain dots with Cleared/Pending badges and notes.',
            before: 'Color-only dots left students guessing.',
            beforeImage: '/images/check8-before-status.webp',
            beforeAlt: 'Clearance list showing small color dots without text labels',
            after: 'Cleared/Pending badges, progress bar, and notes.',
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
          'Text + Border Status: Cleared and Pending badges never rely on color alone.',
          'Thumb-Sized Controls: Buttons and tabs fit mobile touch targets.',
          'Responsive Stacking: Tables and QR cards fit phones without side scrolling.',
        ],
      },
      goingForward: {
        impact: 'Replaced paper slips at Gordon College CCS with trackable QR sign-offs.',
        whatILearned: 'Camera scanners fail in dim rooms, so always add a manual ID fallback.',
        nextSteps: [
          'Export printable PDF clearance summaries.',
          'Show live office hours for each desk.',
          'Add checkpoints for semester events.',
        ],
      },
    },
  },
  {
    id: 'featured-project',
    slug: 'ace-it',
    name: 'ACE IT',
    description: 'Clean study app with AI flashcards and active recall.',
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
        description: 'Scoped sprints, set priorities, and kept design and code aligned.',
      },
      {
        title: 'Lead Developer',
        description: 'Built Next.js pages, TypeScript components, Supabase auth, and AI routes.',
      },
      {
        title: 'Quality Assurance',
        description: 'Checked auth flows, WCAG 2.2 AA contrast, and keyboard navigation.',
      },
      {
        title: 'Requirements Analysis',
        description: 'Turned student study habits into Supabase schemas and deck flows.',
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
        targetUsers: 'College and senior high students reviewing dense lecture slides.',
        duration: 'August 2025 – November 2025',
        problem: 'Typing cards by hand is slow, and most study apps paywall AI or crowd the screen.',
        goal: 'Give students one quiet place to upload notes, generate cards, and review.',
        teamContext: 'Led sprint planning, requirements, QA, and the Next.js build.',
      },
      understanding: {
        painPoints: [
          {
            title: 'Slow Manual Setup',
            detail: 'Added file uploads and AI generation beside manual editing.',
          },
          {
            title: 'Switching Between Apps',
            detail: 'Combined deck creation, uploads, and quizzes in one view.',
          },
          {
            title: 'Harsh Night Screens',
            detail: 'Built an ad-free dark theme for late-night study.',
          },
          {
            title: 'Unsynced Progress',
            detail: 'Used Supabase auth to sync decks across phone and laptop.',
          },
        ],
        problemStatement:
          'Students need a faster way to turn lecture slides into flashcards instead of typing them before exams.',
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
          description: '6 screens: Auth, Dashboard, AI Generator, Deck Cards, Flashcards, and Quiz Mode.',
          url: 'https://www.figma.com/design/nEYnHjFgojJYzfRzm8BEjr/ACE-IT-%E2%80%94-Low-Fidelity-Wireframes?node-id=2-2&p=f&t=MimFHK2uCKnydipz-0',
          image: '/images/ace-it-lofi-flow.webp',
          alt: 'ACE IT 6-screen low-fidelity wireframes from Figma',
        },
        usabilityStudy: {
          round1: [
            'Added Terms and Privacy consent before login.',
            'Moved navigation into a drawer to keep study headers uncluttered.',
            'Split Create, Upload, and AI Generate into three starter cards.',
          ],
          round2: [
            'Adjusted dark-mode contrast for late-night reading.',
            'Added Google Sign-In beside Email/Password login.',
            'Moved recall buttons to the bottom for thumb reach.',
          ],
        },
      },
      refiningDesign: {
        mockupsBeforeAfter: [
          {
            title: 'Onboarding & Consent',
            notes: 'Added a 3-step intro and privacy screen before sign-in.',
            before: 'Direct login screen with no product or privacy info.',
            beforeImage: '/images/ace-it-before-onboarding.webp',
            beforeAlt: 'Direct login wall without onboarding context',
            after: '3-step intro and consent screen before login.',
            afterImage: '/images/ace-it-after-onboarding.webp',
            afterAlt: 'Sequential onboarding and consent flow for ACE IT',
          },
          {
            title: 'Flexible Sign-In',
            notes: 'Added Google Sign-In and password reset beside email login.',
            before: 'Email-only form with no OAuth or password reset.',
            beforeImage: '/images/ace-it-before-auth.webp',
            beforeAlt: 'Early email-only login form',
            after: 'Sign-in card with Email, Forgot Password, and Google.',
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
          'Low-Glare Contrast: Readable text on dark surfaces for long study sessions.',
          'Keyboard Study: Spacebar flips cards and Tab moves cleanly across modes.',
          'Mobile Stacking: Decks and quizzes fit small screens without side scrolling.',
        ],
      },
      goingForward: {
        impact: 'Live at ace-it-ten.vercel.app as an ad-free AI study tool for students.',
        whatILearned: 'Cutting dashboard clutter makes reviewing faster and easier to stick with.',
        nextSteps: [
          'Add spaced repetition for missed cards.',
          'Improve PDF and slide file parsing.',
          'Run a full screen-reader check on quiz mode.',
        ],
      },
    },
  },
  {
    id: 'project-2',
    slug: 'crhs-web',
    name: 'CRHS Web',
    description: 'Fast mobile school portal built for prepaid data.',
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
        description: 'Designed high-contrast mobile layouts for parents and students.',
      },
      {
        title: 'Lead Frontend Developer',
        description: 'Wrote plain HTML5, CSS Grid/Flexbox, and vanilla JS with no frameworks.',
      },
      {
        title: 'Quality Assurance',
        description: 'Checked breakpoints, links, and light/dark contrast.',
      },
      {
        title: 'Content Architecture',
        description: 'Organized notices, enrollment steps, and faculty under clear headings.',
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
        problem: 'School memos and enrollment steps get buried in social feeds and slow pages.',
        goal: 'Build a light portal that loads fast on prepaid data and takes two taps to use.',
        teamContext: 'Designed the layout and coded the vanilla frontend.',
      },
      understanding: {
        painPoints: [
          {
            title: 'Notices Buried in Chats',
            detail: 'Put announcements and enrollment links right on the home page.',
          },
          {
            title: 'Slow Prepaid Loads',
            detail: 'Used plain HTML, CSS, and vanilla JS to keep page size small.',
          },
          {
            title: 'Unlabeled Icon Menus',
            detail: 'Added a visible "Menu" label beside the menu icon.',
          },
          {
            title: 'Hidden Admissions Info',
            detail: 'Added an Enroll button and dedicated Admissions and Contact pages.',
          },
        ],
        problemStatement:
          'Parents and students need a fast mobile school site instead of digging through group chats for enrollment dates.',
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
          description: '6 screens: Home, Nav Drawer, Curriculum, Admissions, Faculty, and News.',
          url: 'https://www.figma.com/design/yFPXRCpF5VLj3cXnQIT0Mv',
          image: '/images/crhs-lofi-flow.webp',
          alt: 'CRHS Web 6-screen low-fidelity wireframes from Figma',
        },
        usabilityStudy: {
          round1: [
            'Added a "Menu" label next to the nav icon.',
            'Put DepEd ID and admissions links under the hero.',
            'Grouped drawer links into Academics and Campus Life.',
          ],
          round2: [
            'Added a light/dark toggle with school green and gold.',
            'Turned Admissions into a 4-step guide and FAQ.',
            'Added category filters on the News page.',
          ],
        },
      },
      refiningDesign: {
        mockupsBeforeAfter: [
          {
            title: 'Labeled Menu Drawer',
            notes: 'Replaced flat icon links with a labeled, grouped menu drawer.',
            before: 'Unlabeled icon opening a flat list of links.',
            beforeImage: '/images/crhs-before-nav.webp',
            beforeAlt: 'Early CRHS Portal navigation draft with unlabeled icon',
            after: 'Labeled menu drawer with grouped links and contacts.',
            afterImage: '/images/crhs-menu.webp',
            afterAlt: 'CRHS Web navigation drawer showing grouped links',
          },
          {
            title: 'School Branding & Readability',
            notes: 'Added school colors, DepEd ID badge, and campus photo.',
            before: 'Plain draft without crest, colors, or photo.',
            beforeImage: '/images/crhs-before-hero.webp',
            beforeAlt: 'Early unstyled CRHS homepage draft',
            after: 'Branded homepage with campus photo and DepEd ID 301016.',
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
          'Daylight Contrast: High-contrast text stays readable outdoors and in dark mode.',
          'Labeled Controls: Visible Menu label and semantic headings help screen readers.',
          'Low-Data Speed: Plain HTML and CSS load fast on prepaid mobile data.',
        ],
      },
      goingForward: {
        impact: 'Put official CRHS notices and enrollment guides online at crhs-web.vercel.app.',
        whatILearned: 'Plain HTML and CSS make a real difference for families on budget phones.',
        nextSteps: [
          'Add a simple CMS for staff notices.',
          'Add a Tagalog / English toggle.',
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
      'Offline browser hub for local file conversion, PDF tools, and UI color checks.',
    category: 'Web Utility PWA',
    role: 'Solo Dev · UI/UX · QA',
    technologies: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'WebAssembly', 'Serwist PWA', 'Vitest', 'Vercel'],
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
        description: 'Scoped 21 local file tools and 5 color tools with no file uploads.',
      },
      {
        title: 'Lead Developer',
        description: 'Built Next.js tools, lazy WASM/Canvas engines, QPDF unlock API, and offline PWA.',
      },
      {
        title: 'UI/UX Design',
        description: 'Designed the universal dropzone, Ctrl+K search, pinned sidebar, and 4 AA themes.',
      },
      {
        title: 'Quality Assurance',
        description: 'Tested conversion pipelines and memory limits with Vitest and Playwright.',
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
      quote: 'I just want to convert a PDF or shrink images without uploading private files or hitting paywalls.',
      scenario: 'Converts lecture PDFs, removes backgrounds, and checks UI contrast offline.',
      goals: [
        'Convert and compress private files without uploading them.',
        'Open any tool fast from one dropzone or Ctrl+K.',
        'Use core file and color tools offline.',
      ],
      painPoints: [
        'Web converters cap daily use, add watermarks, or upload private files.',
        'Installing separate apps just to merge PDFs or check contrast.',
        'Ad-heavy tabs for basic file tasks.',
      ],
      techHabits: [
        'Uses Ctrl+K shortcuts and dark mode.',
        'Works in the browser on laptop and phone.',
      ],
    },
    caseStudyDetail: {
      overview: {
        targetUsers: 'Students, developers, and designers needing private file and color tools.',
        duration: 'December 2026 (v1.0 – v1.6)',
        problem:
          'Most web converters upload private files to remote servers, limit daily tasks, or bury tools in ads.',
        goal: 'Run 21 file tools and 5 color tools locally in the browser, even offline.',
        teamContext: 'Solo project, from design to v1.6.0 on Vercel.',
      },
      understanding: {
        painPoints: [
          {
            title: 'Remote Upload Risk',
            detail:
              'Ran image, PDF, Office, OCR, ZIP, and video tools locally with Canvas, WASM, and on-device AI.',
          },
          {
            title: 'Heavy Initial Bundles',
            detail: 'Lazy-loaded FFmpeg, background removal, and PDF.js only when a tool opens.',
          },
          {
            title: 'Slow Tool Search',
            detail: 'Added a dropzone that detects file types plus a Ctrl+K command palette.',
          },
          {
            title: 'Offline Breakage',
            detail: 'Precached tools and self-hosted PDF.js assets with Serwist so they work offline.',
          },
        ],
        problemStatement:
          'People handling private files need local browser tools because cloud converters upload sensitive docs and fail offline.',
        journeyMap: [
          {
            stage: '1. Drop or Search',
            action: 'Drops a file or hits Ctrl+K.',
            feelings: 'Wants the right tool fast.',
            painPoints: 'Hunting through menus.',
            opportunities: 'Auto-matched tools.',
          },
          {
            stage: '2. Local Handoff',
            action: 'Opens the matched tool.',
            feelings: 'Sure files stay local.',
            painPoints: 'Re-picking the same file.',
            opportunities: 'In-memory file handoff.',
          },
          {
            stage: '3. Process Locally',
            action: 'Watches progress or cancels.',
            feelings: 'Knows what WASM is doing.',
            painPoints: 'Frozen tabs or vague errors.',
            opportunities: 'Progress bars & size caps.',
          },
          {
            stage: '4. Download',
            action: 'Saves the file or ZIP.',
            feelings: 'No server upload needed.',
            painPoints: 'Re-downloading offline models.',
            opportunities: 'PWA cache & memory cleanup.',
          },
        ],
      },
      startingDesign: {
        lofiPrototype: {
          description:
            'One typed tool registry drives /tools/<slug> routes, dropzone matching, Ctrl+K search, SEO tags, and sitemap.xml. The color hub follows the same setup under /design/<id>.',
        },
        usabilityStudy: {
          intro: 'UX and QA updates across v1.0–v1.6, checked with 10 Vitest suites and 4 Playwright specs.',
          round1: [
            'Grew from 6 starter tools to 21 converters (PDF, Office, OCR, media, and Unlock PDF).',
            'Added a pinned sidebar and a /design hub with 5 color and contrast tools.',
            'Self-hosted PDF.js assets so offline caching works without external CDNs.',
          ],
          round2: [
            'Added 4 themes (Default, YouTube, Kathea, Green) with Light, Dark, and System modes.',
            'Softened dark palettes to meet WCAG AA and fixed theme popover overflow on mobile.',
            'Added file-size caps, size-increase warnings, and cancel buttons for heavy jobs.',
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
          '4 AA Themes: Every light and dark palette meets WCAG AA contrast.',
          'Keyboard Navigation: Ctrl+K search, Escape close, and 40px navbar targets.',
          'Built-In A11y Tools: Live WCAG AA/AAA contrast checker and color blindness simulator.',
        ],
      },
      goingForward: {
        impact: 'Live at devtools-indol.vercel.app (v1.6.0) with 21 file tools, 5 color tools, and offline caching.',
        whatILearned: 'One typed registry keeps routes, search, and SEO in sync as tools grow.',
        nextSteps: [
          'Add CSS, typography, and SVG tools to the Design hub.',
          'Test WebGPU to speed up local media and OCR jobs.',
          'Test mobile memory limits on big videos and PDF batches.',
        ],
      },
    },
  },
  {
    id: 'project-5',
    slug: 'noseknow',
    name: 'NoseKnow',
    description:
      '16-bit pixel-art perfume guessing game with Daily mode and synthesized Web Audio.',
    category: 'Browser Pixel Game',
    role: 'Solo Dev · Game UI · QA',
    technologies: ['Phaser 3', 'TypeScript', 'Vite', 'Vitest', 'Web Audio API', 'HTML5 / CSS3', 'Vercel'],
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
        description: 'Structured 30 perfumes, note pyramids, Classic and Daily modes, and 3 difficulties.',
      },
      {
        title: 'Lead Developer',
        description: 'Built the Phaser 3 shop stage, procedural pixel art, daily RNG, and Web Audio SFX.',
      },
      {
        title: 'UI/UX Design',
        description: 'Designed the pixel HUD, scent board, receipt modal, and Dark/Light themes.',
      },
      {
        title: 'Quality Assurance',
        description: 'Tested distractor filters, answer matching, daily seeding, and scoring in 8 Vitest suites.',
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
      quote: 'I like daily guessing games I can finish in two minutes and share without spoiling the answer.',
      scenario: 'Plays the Daily puzzle on phone or laptop, checks note clues, and shares her receipt.',
      goals: [
        'Play a quick daily perfume puzzle with no sign-up.',
        'Switch from multiple choice to free typing.',
        'Share scores without spoiling the answer.',
      ],
      painPoints: [
        'Trivia choices often overlap or require an account for streaks.',
        'Plain text quizzes feel flat without visual or audio cues.',
        'Pixel UIs get cramped on phone screens.',
      ],
      techHabits: [
        'Plays daily web games on phone and desktop.',
        'Uses keyboard shortcuts on desktop and taps on mobile.',
      ],
    },
    caseStudyDetail: {
      overview: {
        targetUsers: 'Casual web gamers, daily puzzle players, and fragrance fans.',
        duration: 'December 2026',
        problem:
          'Most web trivia games feel like plain forms with unfair choices and slow sprite downloads.',
        goal: 'Build a fast-loading 16-bit perfume game with procedural art, Web Audio, and Classic/Daily modes.',
        teamContext: 'Solo TypeScript game on Vercel with 8 Vitest suites.',
      },
      understanding: {
        painPoints: [
          {
            title: 'Confusing Wrong Choices',
            detail:
              'Filtered Easy options so no wrong bottle shares 2+ shown notes with the answer.',
          },
          {
            title: 'Slow Sprite Loads',
            detail:
              'Drew 16-bit bottles, guests, and particles in code, with optional PNG overrides.',
          },
          {
            title: 'One Difficulty Fits All',
            detail:
              'Split play into Easy (4 picks), Med (autocomplete), and Hard (free typing with hangman slots).',
          },
          {
            title: 'Flat Text Quiz Feel',
            detail:
              'Paired an animated Phaser shop, clickable note spritzes, Web Audio SFX, and a receipt share card.',
          },
        ],
        problemStatement:
          'Daily puzzle players want a lively, fast-loading guessing game instead of plain text quizzes with unfair clues.',
        journeyMap: [
          {
            stage: '1. Enter Shop',
            action: 'Opens game and meets guest.',
            feelings: 'Likes the pixel look.',
            painPoints: 'Slow image loading.',
            opportunities: 'Code-drawn 16-bit art.',
          },
          {
            stage: '2. Check Notes',
            action: 'Reads Top, Heart, Base clues.',
            feelings: 'Piecing the scent together.',
            painPoints: 'Weak or obvious hints.',
            opportunities: '5 progressive -20 pt hints.',
          },
          {
            stage: '3. Guess',
            action: 'Picks or types in Easy/Med/Hard.',
            feelings: 'Plays at their own level.',
            painPoints: 'Spoiled autocomplete.',
            opportunities: 'Safe filter & hangman slots.',
          },
          {
            stage: '4. Share Receipt',
            action: 'Views score and timer.',
            feelings: 'Wants to keep a streak.',
            painPoints: 'Spoiling the Daily answer.',
            opportunities: 'Spoiler-free share & local stats.',
          },
        ],
      },
      startingDesign: {
        lofiPrototype: {
          description:
            'Full-screen Phaser 3 shop stage paired with a responsive DOM HUD, 6 animated guests, and plain TypeScript modules for daily seeding, scoring, and Web Audio.',
        },
        usabilityStudy: {
          intro:
            'Game rules and UI checks verified across 8 Vitest suites (choices, matching, daily, hints, scoring, stats, data, and audio).',
          round1: [
            'Blocked Easy distractors that share 2+ shown notes with the target perfume.',
            'Kept Med autocomplete spoiler-free with alias and fuzzy matching for all 30 perfumes.',
            'Added calendar-day Daily seeding with a localStorage replay lock and midnight countdown.',
          ],
          round2: [
            'Added Dark Velvet and Vintage Parchment themes with instant reload restore.',
            'Wired keyboard shortcuts ([1-4] picks, [H] hints, [M] mute, [Enter]/[Space], [Esc]).',
            'Scaled the Phaser canvas with ResizeObserver so pixel art stays sharp on mobile.',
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
          'Keyboard Controls: 1-4 picks, H hints, M mute, Enter/Space continue, and Escape close.',
          'Two High-Contrast Themes: Dark Velvet and Vintage Parchment with visible focus rings and audio mute.',
          'Live Regions & Dialogs: Uses aria-live updates, native <dialog> modals, and responsive scaling.',
        ],
      },
      goingForward: {
        impact: 'Live at noseknow.vercel.app with 30 perfumes, 6 guests, Classic and Daily modes, and no external sprites.',
        whatILearned: 'Keeping game rules in plain TypeScript outside Phaser makes edge cases easy to test.',
        nextSteps: [
          'Add custom pixel-art PNG bottle overrides in /public/assets/.',
          'Add more perfumes and scent notes past the first 30.',
          'Add a reduced-motion toggle for particles and typewriter text.',
        ],
      },
    },
  },
];

export const defaultFeaturedId = (projects.find((item) => item.featured) || projects[0]).id;
