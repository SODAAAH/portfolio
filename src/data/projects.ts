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
  stack: string[];
  capabilities: string[];
  challenges: string[];
  learned: string;
  githubUrl: string;
  liveUrl?: string;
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
    id: 'mababanaba-waters',
    index: '01',
    name: 'Mababanaba Waters',
    fullTitle:
      'Web-Based Water Refilling Station Management System with Ordering and Delivery in Barangay Mababanaba',
    type: 'College Capstone Project',
    year: '2026',
    tagline: 'Multi-tenant PWA unifying local water station ordering, delivery dispatch, and operations.',
    description:
      'A web-based water refilling station management platform designed to consolidate customer ordering, delivery dispatch, inventory monitoring, and daily station operations in Barangay Mababanaba.',
    purpose:
      'Local water refilling stations often juggle phone/chat orders, paper logs, and manual delivery tracking across separate workflows. This system brings customer ordering, payment verification, rider dispatch, and station inventory into one cohesive platform.',
    contribution:
      'I personally handled essentially the entire system development—from database schema design and backend PHP endpoints to the multi-tenant Progressive Web App interface, external service integrations, and automated testing.',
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
      'Coordinating multi-tenant data isolation and role permissions across station staff, riders, and customers using raw PHP 8 + PDO.',
      'Connecting unreliable real-world workflows—offline service-worker caching, SMS OTP verification, VAPID push alerts, and manual QR payment-proof verification—into predictable state transitions.',
      'Keeping schema changes repeatable with automated migrations and verifying core paths with PHP security and regression tests.'
    ],
    learned:
      'Starting with very little backend experience, this capstone forced me to learn relational data modeling, secure PDO queries, third-party API integrations, background cron jobs, and how dozens of moving parts fit together into one dependable product.',
    githubUrl: 'https://github.com/SODAAAH/mababanaba-water-system',
    liveUrl: 'https://mbbnbwater.com',
    diagramLabel: 'Conceptual System Topology — not an application screenshot',
    diagramType: 'waters'
  },
  {
    id: 'solarscope',
    index: '02',
    name: 'SolarScope',
    fullTitle: 'SolarScope — Solar Energy Analytics & Telemetry Platform',
    type: 'Personal Project',
    year: '2026',
    tagline: 'Telemetry diagnostics, energy-balance math, and local utility cost modeling.',
    description:
      'A solar energy analytics and telemetry platform built to help users understand solar generation, battery performance, grid consumption, and real electricity costs.',
    purpose:
      'Raw inverter portals and spreadsheet exports rarely answer practical homeowner questions like how much energy is lost to standby overhead, whether a battery upgrade pays off, or what local utility bills would look like without solar.',
    contribution:
      'Designed and built the FastAPI numerical backend, React 19 + TypeScript analytics interface, multi-file ingestion pipeline, energy-balance engine, and PDF report generator.',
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
      'Standby loss modeling',
      'Tarlac Electric Inc. utility cost estimation',
      'Multi-file Excel and CSV importing',
      'SHA-256 deduplication',
      'Hardware-upgrade simulator',
      'PDF reporting',
      'Vercel Blob persistence'
    ],
    challenges: [
      'Handling irregular telemetry intervals accurately by integrating power curves over real timestamps using trapezoidal numerical integration.',
      'Detecting overlapping or duplicate Excel/CSV exports cleanly via SHA-256 content hashing before aggregating into historical datasets.',
      'Translating local Tarlac Electric Inc. tariff structures and inverter standby losses into clear visual charts and printable PDF diagnostics.'
    ],
    learned:
      'Combining Python data engineering (Pandas/NumPy) with FastAPI and a responsive React 19 + ECharts frontend showed me how software turns noisy physical telemetry into decisions people can act on.',
    githubUrl: 'https://github.com/SODAAAH/SolarScope',
    liveUrl: 'https://solarscope-phi.vercel.app/',
    diagramLabel: 'Conceptual Telemetry Pipeline — not an application screenshot',
    diagramType: 'solar'
  },
  {
    id: 'baonplan',
    index: '03',
    name: 'BaonPlan',
    fullTitle: 'BaonPlan — Offline-First Personal Finance & Debt Tracker',
    type: 'Personal Project',
    year: '2026',
    tagline: 'Privacy-first native Android finance companion with on-device OCR and exact centavo math.',
    description:
      'An offline-first personal finance and debt tracking Android application engineered for allowance planning, expenses, savings goals, and payment schedules without requiring a cloud account.',
    purpose:
      'Students managing allowances, shared expenses, and loan schedules need fast, private tracking that works everywhere—even without mobile data—without rounding errors or uploading financial screenshots to external servers.',
    contribution:
      'Built the native Android architecture in Kotlin and Jetpack Compose, including Room SQLite persistence, exact integer-centavo accounting, on-device ML Kit OCR, EXIF stripping, and GitHub Actions CI checks.',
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
      'Avoiding floating-point drift in financial totals by standardizing calculations around integer-centavo arithmetic.',
      'Extracting structured amounts and dates from loan screenshots completely on-device via Google ML Kit while stripping EXIF metadata for privacy.',
      'Designing portable JSON and CSV backup/restore flows paired with biometric app locking in a 100% offline environment.'
    ],
    learned:
      'Deepened my understanding of native Android state management, Room database design, privacy-conscious media handling, and disciplined CI verification for mobile releases.',
    githubUrl: 'https://github.com/SODAAAH/BaonPlan',
    diagramLabel: 'Conceptual On-Device Architecture — not an application screenshot',
    diagramType: 'baon'
  }
];

export const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    id: 'offline-reviewer',
    name: 'Offline Reviewer',
    year: '2026',
    category: 'Native Android · Study Tool',
    summary:
      'A 100% offline native Android student reviewer with zero network permissions that converts local PDF, DOCX, PPTX, TXT, Markdown, and XLSX files into active recall decks, SuperMemo-2 spaced repetition schedules, and timed mock exams.',
    details: [
      'Deterministic algorithmic generator producing 6 question types with Jaccard deduplication and 0 MB required model weights.',
      'Streaming document parsers built for budget devices, plus Room SQLite WAL mode and ZIP backup/restore.',
      'Optional isolated llama.cpp runtime (NDK/JNI) for Qwen3.5-2B GGUF models with RAM pre-flight checks (>= 2.5 GB free) and automatic fallback.'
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
    category: 'Experimental PWA · Spatial Web',
    summary:
      'A slow-messaging distance airmail web app where letters travel across real geographic distance using physical speed models instead of instant delivery.',
    details: [
      'PostGIS geodesic distance calculations paired with Upstash QStash delayed delivery scheduling.',
      'Live courier route tracking on Mapbox GL with en-route atmospheric weather context and Web Push arrival alerts.',
      'Interactive wax-seal opening animation with procedural Web Audio sound synthesis and a keepsake archive.'
    ],
    stack: ['Next.js 14', 'TypeScript', 'Supabase PostGIS', 'Upstash QStash', 'Mapbox GL', 'Serwist'],
    githubUrl: 'https://github.com/SODAAAH/msg4u'
  },
  {
    id: 'topup',
    name: 'Kagura Ashen Remnant Tracker',
    year: '2026',
    category: 'Interactive Tool · Game Companion',
    summary:
      'A deterministic mathematical pacing engine, daily event roadmap checklist, diamond budget tracker, and draw-history analyzer for Mobile Legends: Bang Bang event planning.',
    details: [
      'Compares planned recharge tasks against actual draws, blue/promo diamonds spent, and target milestones.',
      'Logs individual draws with rolling average distribution charts and statistical sample analysis.',
      'Includes local storage persistence, JSON/CSV import/export, and Vitest unit tests.'
    ],
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Vitest'],
    githubUrl: 'https://github.com/SODAAAH/topup',
    liveUrl: 'https://topup-xi-snowy.vercel.app',
    liveLabel: 'Live App'
  }
];
