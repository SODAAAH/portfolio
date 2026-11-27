export interface ProjectGalleryItem {
  label: string;
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface FlagshipProject {
  id: string;
  index: string;
  name: string;
  fullTitle: string;
  type: string;
  year: string;
  tagline: string;
  description: string;
  purpose: string;
  contribution: string;
  demoAccess?: string;
  stack: string[];
  capabilities: string[];
  challenges: string[];
  learned: string;
  githubUrl: string;
  liveUrl?: string;
  screenshotPath?: string;
  screenshotWidth?: number;
  screenshotHeight?: number;
  screenshotAlt?: string;
  gallery?: ProjectGalleryItem[];
  visualCaption: string;
  visualKind: 'screenshot' | 'gallery' | 'conceptual';
  diagramLabel: string;
  diagramType: 'waters' | 'solar' | 'baon';
}

export interface ArchiveProject {
  id: string;
  name: string;
  year: string;
  category: string;
  summary: string;
  details: string[];
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  liveLabel?: string;
}

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: 'solarscope',
    index: '01',
    name: 'SolarScope',
    fullTitle: 'SolarScope — Solar Energy Analytics & Telemetry Platform',
    type: 'Personal Web Application',
    year: '2026',
    tagline: 'Telemetry diagnostics, trapezoidal energy math, and Tarlac Electric Inc. cost modeling.',
    description:
      'A solar energy analytics and telemetry platform built with Python (FastAPI), React 19, and TypeScript to help users understand solar generation, battery performance, grid consumption, and electricity costs.',
    purpose:
      'Raw inverter portals and spreadsheet exports rarely answer practical questions like how much energy is lost to standby overhead, whether a battery upgrade pays off, or what utility bills would look like without solar.',
    contribution:
      'Designed and built the Python + FastAPI numerical backend, React 19 + TypeScript analytics interface, Excel/CSV ingestion pipeline with SHA-256 deduplication, energy-balance engine, and ReportLab PDF reporting.',
    demoAccess: 'One-click "Explore Demo Workspace" sign-in on the login screen loads a pre-populated sample solar installation.',
    stack: [
      'Python',
      'FastAPI',
      'React 19',
      'TypeScript',
      'Tailwind CSS',
      'Apache ECharts',
      'Pandas',
      'NumPy'
    ],
    capabilities: [
      'Deye Cloud telemetry integration',
      'Solar generation monitoring',
      'Battery performance analysis',
      'Grid consumption analysis',
      'Timestamp-based trapezoidal energy calculations',
      'Energy-balance diagnostics',
      'Standby-loss modeling',
      'Tarlac Electric Inc. utility cost estimation',
      'Multi-file Excel and CSV importing',
      'SHA-256 deduplication',
      'Hardware-upgrade simulator',
      'PDF reporting',
      'Vercel Blob persistence'
    ],
    challenges: [
      'Integrating irregular telemetry intervals accurately by calculating energy over real timestamps with trapezoidal numerical integration.',
      'Detecting overlapping or duplicate Excel and CSV exports cleanly via SHA-256 content hashing before aggregating datasets.',
      'Translating Tarlac Electric Inc. tariff structures and inverter standby losses into interactive ECharts visuals and printable PDF diagnostics.'
    ],
    learned:
      'Combining Pandas and NumPy numerical processing with FastAPI and a React 19 + ECharts frontend showed me how software turns noisy physical telemetry into decisions homeowners can act on.',
    githubUrl: 'https://github.com/SODAAAH/SolarScope',
    liveUrl: 'https://solarscope-phi.vercel.app/',
    screenshotPath: '/images/solarscope.webp',
    screenshotWidth: 1200,
    screenshotHeight: 1090,
    screenshotAlt: 'SolarScope live telemetry dashboard showing real-time inverter power flow, accumulative production, and household metrics',
    visualCaption: 'Live telemetry dashboard captured from solarscope-phi.vercel.app showing inverter power flow and daily metrics.',
    visualKind: 'screenshot',
    diagramLabel: 'Conceptual Telemetry Pipeline — architectural overview inside technical dossier',
    diagramType: 'solar'
  },
  {
    id: 'mababanaba-waters',
    index: '02',
    name: 'Mababanaba Waters',
    fullTitle:
      'Web-Based Water Refilling Station Management System with Ordering and Delivery in Barangay Mababanaba',
    type: 'College Capstone Project',
    year: '2026',
    tagline: 'Multi-tenant PWA unifying local water station ordering, delivery dispatch, and daily operations.',
    description:
      'A multi-tenant Progressive Web App built to bring customer ordering, delivery dispatch, inventory monitoring, and payment verification into one workflow for water refilling stations in Barangay Mababanaba.',
    purpose:
      'Local water refilling stations often juggle phone or chat orders, paper logs, and manual delivery tracking across separate tools. This system consolidates customer ordering, QR payment-proof checks, rider dispatch, and station inventory into one shared platform.',
    contribution:
      'Led full-cycle system development—from relational schema design and PHP 8 + PDO endpoints to the Progressive Web App interface, external service integrations, automated migrations, and PHP security/regression tests.',
    demoAccess: 'Sandbox demo logins for Customer, Station Admin, and Delivery Staff are accessible directly from the login screen.',
    stack: ['Vanilla JavaScript', 'Tailwind CSS', 'PHP 8', 'PDO', 'MySQL / MariaDB'],
    capabilities: [
      'Multi-tenant Progressive Web App',
      'Role-based station access',
      'Customer ordering',
      'Delivery dispatch',
      'Inventory monitoring',
      'Semaphore SMS OTP verification',
      'VAPID Web Push notifications',
      'GCash / Maya QR payment-proof tracking',
      'Customer loyalty points',
      'Service-worker offline caching',
      'Automated database migrations',
      'Cron-based processing',
      'PHP security and regression tests'
    ],
    challenges: [
      'Coordinating multi-tenant data isolation and role permissions across customers, riders, and station admins in raw PHP 8 + PDO.',
      'Connecting real-world workflows—offline service-worker caching, SMS OTP verification, VAPID push alerts, and QR payment-proof tracking—into predictable state transitions.',
      'Keeping schema changes repeatable with automated migrations and verifying core paths with PHP security and regression tests.'
    ],
    learned:
      'This capstone strengthened my command of relational data modeling, PDO query hygiene, third-party APIs, background cron tasks, and coordinating dozens of moving parts into one dependable web application.',
    githubUrl: 'https://github.com/SODAAAH/mababanaba-water-system',
    liveUrl: 'https://mbbnbwater.com',
    screenshotPath: '/images/mababanaba-waters.webp',
    screenshotWidth: 540,
    screenshotHeight: 1168,
    screenshotAlt: 'Mababanaba Waters customer-facing PWA dashboard showing loyalty points, quick reorder, and available water stations',
    visualCaption: 'Live customer PWA dashboard captured in mobile orientation from mbbnbwater.com.',
    visualKind: 'screenshot',
    diagramLabel: 'Conceptual System Topology — architectural overview inside technical dossier',
    diagramType: 'waters'
  },
  {
    id: 'baonplan',
    index: '03',
    name: 'BaonPlan',
    fullTitle: 'BaonPlan — Offline-First Personal Finance & Debt Tracker',
    type: 'Personal Mobile Application',
    year: '2026',
    tagline: 'Privacy-conscious native Android finance companion with on-device OCR and integer-centavo math.',
    description:
      'An offline-first Android personal finance and debt tracking application engineered for allowance tracking, expenses, savings goals, and payment schedules without cloud accounts.',
    purpose:
      'Students tracking allowances, shared expenses, and loan schedules need fast, private accounting that works without mobile data—without floating-point drift or uploading sensitive screenshots to external servers.',
    contribution:
      'Built the native Android architecture in Kotlin and Jetpack Compose with Material 3, Room SQLite persistence, exact integer-centavo arithmetic, Google ML Kit on-device OCR, EXIF metadata removal, and GitHub Actions CI checks.',
    stack: [
      'Kotlin',
      'Jetpack Compose',
      'Material 3',
      'Room SQLite',
      'DataStore',
      'Google ML Kit',
      'GitHub Actions'
    ],
    capabilities: [
      'Allowance tracking',
      'Expense tracking',
      'Savings goals',
      'Payment schedules',
      'On-device OCR',
      'Loan screenshot processing',
      'EXIF metadata removal',
      'Integer-centavo arithmetic',
      'Biometric application locking',
      'JSON / CSV backup and restore',
      'Automated CI checks'
    ],
    challenges: [
      'Eliminating floating-point rounding drift in financial totals by performing calculations strictly in integer centavos.',
      'Extracting structured amounts and dates from loan screenshots completely on-device via Google ML Kit while stripping EXIF metadata.',
      'Designing portable JSON and CSV backup/restore flows paired with biometric app locking in an offline-first environment.'
    ],
    learned:
      'Deepened my understanding of native Android state management, Room database design, privacy-conscious media handling, and disciplined CI checks for mobile software.',
    githubUrl: 'https://github.com/SODAAAH/BaonPlan',
    screenshotPath: '/images/baonplan-overview.png',
    screenshotWidth: 1220,
    screenshotHeight: 2712,
    screenshotAlt: 'BaonPlan Android home screen showing weekly budget overview, allowance carryover, and remaining debt summary',
    gallery: [
      {
        label: 'Overview',
        src: '/images/baonplan-overview.png',
        width: 1220,
        height: 2712,
        alt: 'BaonPlan home dashboard showing remaining debt, next payment due, and weekly budget breakdown'
      },
      {
        label: 'Budget',
        src: '/images/baonplan-budget.png',
        width: 1220,
        height: 2712,
        alt: 'BaonPlan weekly budget screen showing safe-to-spend balance, daily meal presets, and debt reserve'
      },
      {
        label: 'Debts',
        src: '/images/baonplan-debts.png',
        width: 1220,
        height: 2712,
        alt: 'BaonPlan debts tab with scan debt OCR action and itemized loan due dates'
      }
    ],
    visualCaption: 'Actual Material 3 screenshots captured on Android showing Home Overview, Weekly Budget, and Debt Tracking.',
    visualKind: 'gallery',
    diagramLabel: 'Conceptual On-Device Architecture — architectural overview inside technical dossier',
    diagramType: 'baon'
  }
];

export const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    id: 'offline-reviewer',
    name: 'Offline Reviewer',
    year: '2026',
    category: 'Native Android · Document Parser & Study Tool',
    summary:
      'A 100% offline native Android reviewer with zero network permissions that converts local PDF, DOCX, PPTX, TXT, Markdown, and XLSX files into active recall decks, SuperMemo-2 spaced repetition schedules, and timed mock exams.',
    details: [
      'Deterministic rule-based generator producing 6 question types with 0 MB required model weights and streaming parsers built for budget devices.',
      'Room SQLite persistence with WAL mode, document provenance tracking, and ZIP backup/restore.',
      'Optional isolated llama.cpp runtime (NDK/JNI) for local quantized inference with RAM pre-flight checks and automatic algorithmic fallback.'
    ],
    stack: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Room SQLite', 'DataStore', 'C++17 / JNI'],
    githubUrl: 'https://github.com/SODAAAH/Offline-Reviewer',
    liveUrl: 'https://github.com/SODAAAH/Offline-Reviewer/releases',
    liveLabel: 'Releases'
  },
  {
    id: 'msg4u',
    name: 'msg4u · Distance Airmail',
    year: '2026',
    category: 'Web Application · Spatial PWA',
    summary:
      'An experimental slow-messaging web application where messages travel across real geographic coordinates using physical speed models and scheduled delivery queues.',
    details: [
      'Supabase PostGIS spherical geodesic distance calculations paired with Upstash QStash delayed delivery scheduling.',
      'Live courier route tracking on Mapbox GL with en-route weather context and Web Push arrival alerts.',
      'Interactive envelope opening animation with procedural Web Audio sound synthesis and a keepsake archive.'
    ],
    stack: ['Next.js 14', 'TypeScript', 'Supabase PostGIS', 'Upstash QStash', 'Mapbox GL', 'Serwist'],
    githubUrl: 'https://github.com/SODAAAH/msg4u'
  },
  {
    id: 'topup',
    name: 'Event Pacing & Budget Modeling Engine',
    year: '2026',
    category: 'Web Tool · React & Unit-Tested Math',
    summary:
      'A deterministic mathematical pacing engine, 31-day event roadmap checklist, and budget/draw-history analyzer built for Mobile Legends event planning (Kagura Ashen Remnant Tracker).',
    details: [
      'Isolates true expected yield per draw by deducting milestone bonuses against 100, 110, and 115 target thresholds.',
      'Logs transactions alongside rolling distribution analysis, reserve tracking, and recharge cost modeling.',
      'Includes local persistence, JSON/CSV import and export, and automated Vitest unit coverage.'
    ],
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Vitest'],
    githubUrl: 'https://github.com/SODAAAH/topup',
    liveUrl: 'https://topup-xi-snowy.vercel.app',
    liveLabel: 'Live App'
  }
];
