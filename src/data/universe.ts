export interface HeroNode {
  id: string;
  label: string;
  code: string;
  angleDeg: number;
  ring: 'inner' | 'outer';
  headline: string;
  description: string;
  targetSection: string;
  metricLabel: string;
}

export interface ExplorationZone {
  id: string;
  name: string;
  shortName: string;
  sectorCode: string;
  summary: string;
  usedInBuilds: string[];
  exploredHandsOn: string[];
  currentlyLearning: string[];
  relatedProjectIds: string[];
}

export const HERO_NODES: HeroNode[] = [
  {
    id: 'build',
    label: 'Build',
    code: 'ND-01',
    angleDeg: -72,
    ring: 'outer',
    headline: 'Turning unfamiliar specs into working systems',
    description:
      'From a multi-tenant PHP capstone PWA to an offline Kotlin finance app and solar telemetry dashboard.',
    targetSection: '#projects',
    metricLabel: '3 Flagships · 3 Archive Builds'
  },
  {
    id: 'explore',
    label: 'Explore',
    code: 'ND-02',
    angleDeg: 0,
    ring: 'inner',
    headline: 'Crossing disciplines beyond a single major',
    description:
      'Formal Network Administration grounding paired with curiosity across OS internals, Android, data, and security.',
    targetSection: '#universe',
    metricLabel: '8 Connected Zones'
  },
  {
    id: 'discover',
    label: 'Discover',
    code: 'ND-03',
    angleDeg: 72,
    ring: 'outer',
    headline: 'Started by fixing APK parsing errors on a phone',
    description:
      'Every error message is an invitation to trace what happens beneath the surface.',
    targetSection: '#journey',
    metricLabel: '6 Journey Milestones'
  },
  {
    id: 'optimize',
    label: 'Optimize',
    code: 'ND-04',
    angleDeg: 148,
    ring: 'inner',
    headline: 'Respecting constraints, memory, and latency',
    description:
      'Offline-first SQLite WAL storage, service-worker caching, SHA-256 deduplication, and performance tuning.',
    targetSection: '#archive',
    metricLabel: 'Offline-First & Telemetry'
  },
  {
    id: 'learn',
    label: 'Learn',
    code: 'ND-05',
    angleDeg: 218,
    ring: 'outer',
    headline: 'Questioning tools instead of pretending mastery',
    description:
      'Using AI as a study companion—testing suggestions, reading docs, and verifying behavior empirically.',
    targetSection: '#profile',
    metricLabel: 'Always Starting Again'
  }
];

export const EXPLORATION_ZONES: ExplorationZone[] = [
  {
    id: 'networking',
    name: 'Networking & Infrastructure',
    shortName: 'Networking',
    sectorCode: 'ZONE-01',
    summary:
      'My academic core at Tarlac State University—understanding how packets route, how subnets segment, and why networks behave the way they do.',
    usedInBuilds: ['IP Addressing & Subnetting', 'Basic Routing & Switching', 'API & Webhook Integration'],
    exploredHandsOn: ['Local Network Diagnostics', 'Client-Server Topology Planning', 'DNS & Live Deployment Routing'],
    currentlyLearning: ['Enterprise Switch Configuration', 'VLAN Segmentation Patterns', 'Network Traffic Capture Analysis'],
    relatedProjectIds: ['mababanaba-waters', 'solarscope']
  },
  {
    id: 'software-dev',
    name: 'Software Development',
    shortName: 'Software Dev',
    sectorCode: 'ZONE-02',
    summary:
      'Building complete web and data applications by connecting clean interfaces, typed APIs, relational schemas, and automated tests.',
    usedInBuilds: ['TypeScript & React 19', 'Python & FastAPI', 'PHP 8 & PDO', 'Tailwind CSS', 'Pandas & NumPy'],
    exploredHandsOn: ['Next.js App Router & Server Actions', 'Apache ECharts & ReportLab PDFs', 'Playwright & pytest'],
    currentlyLearning: ['Backend Architecture Patterns', 'Database Query Optimization', 'End-to-End Reliability'],
    relatedProjectIds: ['mababanaba-waters', 'solarscope', 'topup', 'msg4u']
  },
  {
    id: 'mobile-tech',
    name: 'Mobile Technology',
    shortName: 'Mobile Tech',
    sectorCode: 'ZONE-03',
    summary:
      'Where my curiosity first began—moving from troubleshooting Android APKs as a kid to writing native Kotlin and Jetpack Compose apps.',
    usedInBuilds: ['Kotlin & Jetpack Compose', 'Material 3', 'Room SQLite & DataStore', 'Google ML Kit OCR'],
    exploredHandsOn: ['Android Customization', 'Custom ROMs & Kernels', 'Biometric Auth & EXIF Scrubbing'],
    currentlyLearning: ['Android NDK / JNI Basics', 'Background WorkManager Scheduling', 'Play-Ready Build Hardening'],
    relatedProjectIds: ['baonplan', 'offline-reviewer']
  },
  {
    id: 'operating-systems',
    name: 'Operating Systems',
    shortName: 'Operating Sys',
    sectorCode: 'ZONE-04',
    summary:
      'Understanding how desktop and mobile operating systems manage permissions, services, storage, and process lifecycles.',
    usedInBuilds: ['Windows Services & PowerShell', 'Android Storage Access Framework', 'PWA Service Workers'],
    exploredHandsOn: ['Windows Server Environments', 'Android Boot & Kernel Concepts', 'Linux CLI Basics'],
    currentlyLearning: ['Linux System Administration', 'Process & Memory Diagnostics', 'Containerized Workflows'],
    relatedProjectIds: ['baonplan', 'offline-reviewer']
  },
  {
    id: 'cybersecurity',
    name: 'Cybersecurity',
    shortName: 'Cybersecurity',
    sectorCode: 'ZONE-05',
    summary:
      'Approaching software and networks defensively—reducing exposed data, validating inputs, and studying analyst fundamentals.',
    usedInBuilds: ['PHP Security & Regression Tests', 'EXIF Metadata Stripping', 'SHA-256 Deduplication', 'SMS OTP Flows'],
    exploredHandsOn: ['Cisco Junior Cybersecurity Analyst Path', 'Zero-Internet Android Manifests', 'Role-Based Access Control'],
    currentlyLearning: ['Threat Detection & Log Triage', 'Web Application Hardening', 'Secure Network Auditing'],
    relatedProjectIds: ['mababanaba-waters', 'baonplan', 'offline-reviewer']
  },
  {
    id: 'hardware-performance',
    name: 'Hardware & Performance',
    shortName: 'Hardware',
    sectorCode: 'ZONE-06',
    summary:
      'Respecting physical constraints—from budget Android RAM limits and frame pacing to solar inverter telemetry and standby losses.',
    usedInBuilds: ['Streaming Document Parsers', 'SQLite WAL Mode', 'Energy-Balance & Standby Loss Math'],
    exploredHandsOn: ['PC & Mobile Performance Tuning', 'RAM Pre-Flight Threshold Checks', 'Client Bundle Weight Audits'],
    currentlyLearning: ['Embedded & IoT Telemetry', 'Battery & Thermal Profiling', 'Web Vitals Instrumentation'],
    relatedProjectIds: ['solarscope', 'offline-reviewer']
  },
  {
    id: 'ai',
    name: 'Artificial Intelligence',
    shortName: 'AI & Companions',
    sectorCode: 'ZONE-07',
    summary:
      'Treating AI both as a technology to integrate thoughtfully and as a study partner whose suggestions must always be tested and understood.',
    usedInBuilds: ['Google ML Kit On-Device OCR', 'AI-Assisted Study & Refactoring Workflows'],
    exploredHandsOn: ['Optional On-Device GGUF via llama.cpp', 'AI Safety & Governance Seminars'],
    currentlyLearning: ['Local Quantized Model Constraints', 'Evaluating AI-Generated Code Rigorously', 'Deterministic Fallbacks'],
    relatedProjectIds: ['baonplan', 'offline-reviewer']
  },
  {
    id: 'sysadmin',
    name: 'Systems Administration',
    shortName: 'SysAdmin',
    sectorCode: 'ZONE-08',
    summary:
      'Keeping services running reliably through automated migrations, scheduled jobs, repeatable deployments, and clean documentation.',
    usedInBuilds: ['Automated DB Migrations', 'Cron-Based Processing', 'GitHub Actions CI', 'Vercel Deployment'],
    exploredHandsOn: ['Microsoft Windows Server (SHS TVL-ICT)', 'TESDA Hands-On Technical Tasks', 'VAPID Key & Env Hygiene'],
    currentlyLearning: ['Automated Monitoring & Alerting', 'Reverse Proxy & Service Hardening', 'Backup Verification Drills'],
    relatedProjectIds: ['mababanaba-waters', 'solarscope']
  }
];
