export interface SocialLink {
  id: string;
  label: string;
  value: string;
  href: string;
  external: boolean;
}

export interface EducationItem {
  institution: string;
  program: string;
  period: string;
  location: string;
  note?: string;
}

export interface CertificationItem {
  provider: string;
  title: string;
  date: string;
  kind: string;
}

export interface SeminarItem {
  title: string;
  organizer: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  responsibilities: string[];
}

export interface SkillCategory {
  id: string;
  category: string;
  summary: string;
  items: string[];
}

export const PROFILE = {
  name: 'JM Aquino',
  displayName: 'JM AQUINO',
  initials: 'JMA',
  handle: 'SODAAAH',
  archiveTitle: 'The Curiosity Archive',
  tagline: 'Curiosity has no boundaries.',
  closingThesis: 'It started with curiosity. It continues with everything I have yet to discover.',
  roleLine: 'IT Student · Network Administration · Technology Enthusiast',
  heroHeadline: 'IT STARTED WITH AN APK ERROR.',
  heroIntro:
    "I'm JM Aquino, an IT student specializing in Network Administration, exploring the many ways technology can be understood, improved, and built.",
  location: 'Tarlac City, Philippines',
  university: 'Tarlac State University',
  degree: 'BS Information Technology — Major in Network Administration',
  profileImagePath: '/images/profile.jpg',
  storyParagraphs: [
    "I've always been curious about how things work.",
    'It started with something as simple as trying to install a Minecraft Pocket Edition APK on a phone that refused to cooperate. Parsing errors, failed installs, and countless searches never really discouraged me. I just wanted to make it work.',
    'That same curiosity followed me through phones, recording videos, gaming, server configuration, and eventually software development.',
    "Today, I'm an IT student specializing in Network Administration, but I've never treated my major as a boundary. I enjoy exploring unfamiliar technologies, experimenting with systems, building applications, and understanding what happens behind the scenes.",
    'One of my biggest milestones was developing an entire capstone system, starting with very little knowledge and learning what I needed along the way.',
    "I don't claim to know everything. I simply enjoy discovering what I don't know yet. And I'm always willing to start learning again."
  ],
  personalTraits: [
    'Introverted, quiet, and observant—prefers letting finished work speak',
    'Commits fully once focused on a problem or build',
    'Uses AI as an investigative study companion, testing and questioning every result'
  ],
  offScreenInterests: ['Anime', 'K-Dramas', 'Manhwa', 'Webtoons', 'League of Legends', 'Mobile Legends'],
  contactMessage:
    'Open to OJT opportunities, IT & network administration internships, future IT opportunities, and meaningful technical collaboration.',
  primaryEmail: 'jahnmichaelaquino@gmail.com'
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'email',
    label: 'Email',
    value: 'jahnmichaelaquino@gmail.com',
    href: 'mailto:jahnmichaelaquino@gmail.com',
    external: false
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/SODAAAH',
    href: 'https://github.com/SODAAAH',
    external: true
  },
  {
    id: 'facebook',
    label: 'Facebook',
    value: 'facebook.com/jhnmykl',
    href: 'https://www.facebook.com/jhnmykl/',
    external: true
  }
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Tarlac State University',
    program: 'Bachelor of Science in Information Technology — Major in Networking Administration',
    period: '2023–2027',
    location: 'Tarlac City, Philippines',
    note: 'Fourth-year student focusing on network administration, systems workflows, and full-cycle capstone development.'
  },
  {
    institution: 'Tarlac National High School',
    program: 'Senior High School — TVL-ICT Strand',
    period: 'Graduated with Honors · 2023',
    location: 'Tarlac City, Philippines',
    note: 'Hands-on configuration of Microsoft Windows Server environments and TESDA practical technical tasks.'
  }
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    provider: 'Cisco Networking Academy',
    title: 'Junior Cybersecurity Analyst Career Path',
    date: 'May 2026',
    kind: 'Training Credential'
  },
  {
    provider: 'Cisco Networking Academy',
    title: 'CCNA: Introduction to Networks',
    date: 'January 2025',
    kind: 'Course Training Credential'
  }
];

export const SEMINARS: SeminarItem[] = [
  {
    title: 'Making the Case for Working on AI Safety and Governance in the Philippines',
    organizer: 'UP ISC'
  },
  {
    title: 'BISTECH Season 2 Episode #8: Robotics Prototype: IoT Integration Projects',
    organizer: 'DOST-CALABARZON'
  },
  {
    title: 'PRESS START: Game Development in Region VIII',
    organizer: 'DICT Region VIII'
  }
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Student Assistant',
    organization: 'TSU Library',
    period: 'August 2025 – October 2025',
    responsibilities: [
      'Guided library patrons in locating resources and navigating catalog systems.',
      'Assisted library staff with clerical duties and daily workflow organization.',
      'Maintained orderly study areas.'
    ]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'networking',
    category: 'Networking & Systems',
    summary: 'Core coursework and practical troubleshooting across local systems and networks.',
    items: [
      'Technical Troubleshooting',
      'Windows Services',
      'PowerShell',
      'Basic Routing and Switching',
      'IP Addressing and Subnetting'
    ]
  },
  {
    id: 'programming',
    category: 'Programming Languages',
    summary: 'Languages used across coursework, web backends, native Android, and scripts.',
    items: ['Kotlin', 'Python', 'TypeScript', 'JavaScript', 'PHP', 'SQL']
  },
  {
    id: 'web-mobile',
    category: 'Web & Mobile Development',
    summary: 'UI toolkits and server frameworks used to build web apps and offline Android tools.',
    items: ['React', 'FastAPI', 'Node.js', 'Jetpack Compose', 'Tailwind CSS', 'HTML', 'CSS']
  },
  {
    id: 'databases',
    category: 'Databases & Storage',
    summary: 'Relational engines, local mobile persistence, and cloud object storage.',
    items: ['MySQL', 'MariaDB', 'SQLite', 'Room Database', 'DataStore', 'Vercel Blob']
  },
  {
    id: 'data',
    category: 'Data Processing & Visualization',
    summary: 'Numerical computation, telemetry analysis, charting, and PDF generation.',
    items: ['Pandas', 'NumPy', 'Apache ECharts', 'ReportLab']
  },
  {
    id: 'tools',
    category: 'Tools & Testing',
    summary: 'Version control, CI automation, IDEs, and unit/browser verification tools.',
    items: [
      'Git',
      'GitHub',
      'GitHub Actions',
      'Android Studio',
      'Vite',
      'pytest',
      'Robolectric',
      'Playwright',
      'Puppeteer'
    ]
  }
];
