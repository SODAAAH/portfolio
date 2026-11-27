export interface ExplorationZone {
  id: string;
  name: string;
  shortName: string;
  indexCode: string;
  summary: string;
  usedInBuilds: string[];
  exploredHandsOn: string[];
  currentlyLearning: string[];
  relatedProjectIds: string[];
}

export const EXPLORATION_ZONES: ExplorationZone[] = [
  {
    id: 'software-dev',
    name: 'Web & Software Development',
    shortName: 'Web & Software',
    indexCode: '01',
    summary:
      'Primary career focus: building complete web and data applications by connecting clean interfaces, typed APIs, relational schemas, and automated tests.',
    usedInBuilds: ['TypeScript & React 19', 'Python & FastAPI', 'PHP 8 & PDO', 'Tailwind CSS', 'Pandas & NumPy'],
    exploredHandsOn: ['Next.js App Router & Server Actions', 'Apache ECharts & ReportLab PDFs', 'Playwright & pytest'],
    currentlyLearning: ['Backend Architecture Patterns', 'Database Query Optimization', 'End-to-End Reliability'],
    relatedProjectIds: ['solarscope', 'mababanaba-waters', 'topup', 'msg4u']
  },
  {
    id: 'operating-systems',
    name: 'IT Support & Operating Systems',
    shortName: 'IT Support & OS',
    indexCode: '02',
    summary:
      'Secondary career focus: diagnosing software, OS, permission, and service issues methodically across desktop and mobile environments.',
    usedInBuilds: ['Windows Services & PowerShell', 'Technical Troubleshooting', 'PWA Service Workers'],
    exploredHandsOn: ['Windows Server Environments', 'System Diagnostics & Logs', 'Linux CLI Basics'],
    currentlyLearning: ['Active Directory & User Support Workflows', 'Ticketing & Escalation Standards', 'Linux System Administration'],
    relatedProjectIds: ['baonplan', 'offline-reviewer']
  },
  {
    id: 'mobile-tech',
    name: 'Mobile Technology',
    shortName: 'Mobile Tech',
    indexCode: '03',
    summary:
      'Building offline-first native Android apps in Kotlin and Jetpack Compose with local persistence and device-aware constraints.',
    usedInBuilds: ['Kotlin & Jetpack Compose', 'Material 3', 'Room SQLite & DataStore', 'Google ML Kit OCR'],
    exploredHandsOn: ['Android Storage Access Framework', 'Biometric Auth & EXIF Scrubbing', 'Device Troubleshooting'],
    currentlyLearning: ['Android NDK / JNI Basics', 'Background WorkManager Scheduling', 'Play-Ready Build Hardening'],
    relatedProjectIds: ['baonplan', 'offline-reviewer']
  },
  {
    id: 'sysadmin',
    name: 'Deployment & Systems Reliability',
    shortName: 'Deployment & Ops',
    indexCode: '04',
    summary:
      'Keeping web applications dependable through automated database migrations, scheduled jobs, repeatable deployments, and CI checks.',
    usedInBuilds: ['Automated DB Migrations', 'Cron-Based Processing', 'GitHub Actions CI', 'Vercel Deployment'],
    exploredHandsOn: ['Microsoft Windows Server (SHS TVL-ICT)', 'TESDA Hands-On Technical Tasks', 'VAPID Key & Env Hygiene'],
    currentlyLearning: ['Automated Monitoring & Alerting', 'Reverse Proxy & Service Hardening', 'Backup Verification Drills'],
    relatedProjectIds: ['mababanaba-waters', 'solarscope']
  },
  {
    id: 'cybersecurity',
    name: 'Application & Data Security',
    shortName: 'Security',
    indexCode: '05',
    summary:
      'Approaching software defensively—validating inputs, isolating tenant access, stripping sensitive metadata, and applying analyst fundamentals.',
    usedInBuilds: ['PHP Security & Regression Tests', 'EXIF Metadata Stripping', 'SHA-256 Deduplication', 'SMS OTP Flows'],
    exploredHandsOn: ['Cisco Junior Cybersecurity Analyst Path', 'Zero-Internet Android Manifests', 'Role-Based Access Control'],
    currentlyLearning: ['Web Application Hardening', 'Log Triage & Incident Basics', 'Secure Session Management'],
    relatedProjectIds: ['mababanaba-waters', 'baonplan', 'offline-reviewer']
  },
  {
    id: 'hardware-performance',
    name: 'Hardware & Performance',
    shortName: 'Hardware',
    indexCode: '06',
    summary:
      'Respecting physical constraints—from budget Android RAM limits to solar inverter telemetry and standby losses.',
    usedInBuilds: ['Streaming Document Parsers', 'SQLite WAL Mode', 'Energy-Balance & Standby Loss Math'],
    exploredHandsOn: ['PC & Mobile Performance Tuning', 'RAM Pre-Flight Threshold Checks', 'Client Bundle Weight Audits'],
    currentlyLearning: ['Embedded & IoT Telemetry', 'Battery & Thermal Profiling', 'Web Vitals Instrumentation'],
    relatedProjectIds: ['solarscope', 'offline-reviewer']
  },
  {
    id: 'networking',
    name: 'Networking Foundation (Academic)',
    shortName: 'Networking',
    indexCode: '07',
    summary:
      'Academic foundation from my BSIT Networking Administration major—understanding IP addressing, routing, DNS, and client-server communication to support web apps and troubleshooting.',
    usedInBuilds: ['IP Addressing & Subnetting', 'Basic Routing and Switching', 'API & Webhook Integration'],
    exploredHandsOn: ['Local Network Diagnostics', 'Client-Server Topology Planning', 'DNS & Live Deployment Routing'],
    currentlyLearning: ['Network Diagnostics for Web Services', 'HTTP/TLS Troubleshooting'],
    relatedProjectIds: ['mababanaba-waters', 'solarscope']
  },
  {
    id: 'ai',
    name: 'On-Device Inference & OCR',
    shortName: 'On-Device ML',
    indexCode: '08',
    summary:
      'Integrating offline document scanning and local inference inside mobile apps with deterministic fallbacks.',
    usedInBuilds: ['Google ML Kit On-Device OCR', 'Deterministic Rule-Based Question Generation'],
    exploredHandsOn: ['Optional On-Device GGUF via llama.cpp', 'AI Safety & Governance Seminars'],
    currentlyLearning: ['Local Quantized Model Constraints', 'Resource-Safe Fallbacks'],
    relatedProjectIds: ['baonplan', 'offline-reviewer']
  }
];
