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
  shortInitials: 'JM',
  handle: 'SODAAAH',
  tagline: 'Curiosity has no boundaries.',
  roleLine: 'IT Student | Network Administration | Technology Enthusiast',
  heroIntro:
    'An IT student, technology enthusiast, and lifelong explorer of the things that make technology work.',
  location: 'Tarlac City, Philippines',
  university: 'Tarlac State University',
  degree: 'BS Information Technology — Major in Network Administration',
  profileImagePath: '/images/profile.jpg',
  storyParagraphs: [
    "I've always been curious about how things work behind the screen.",
    'It started with something as simple as trying to install a Minecraft Pocket Edition APK on a phone that refused to cooperate. Parsing errors, failed installs, and late-night searches never really discouraged me—they pulled me deeper in until I figured out how to make things run.',
    'That same curiosity followed me from exploring phones and recording early YouTube videos, through gaming and TVL-ICT Windows Server labs in senior high school, and into pursuing a BS in Information Technology majoring in Network Administration at Tarlac State University.',
    'Even with networking as my formal major, I have never treated it as a fence. I enjoy crossing between disciplines—building full-stack web apps, writing native Android software, inspecting hardware performance, customizing operating systems, and connecting APIs to solve practical problems.',
    'One of my biggest personal milestones was building an entire capstone system essentially from the ground up, starting with very little backend knowledge and learning databases, migrations, SMS OTPs, and push services along the way. I use AI as a learning companion to explore ideas, question its output, and study how things actually behave in practice.',
    "I don't claim to know everything. I simply enjoy discovering what I don't know yet—and I'm always ready to start learning again."
  ],
  personalTraits: [
    'Introverted and observant—prefers letting finished work speak',
    'Commits fully once focused on a problem or build',
    'Uses AI as an investigative study partner, not a black box'
  ],
  offScreenInterests: ['Anime', 'K-Dramas', 'Manhwa', 'Webtoons', 'League of Legends', 'Mobile Legends'],
  contactMessage:
    'Open to OJT opportunities, IT & network administration internships, junior engineering roles, and thoughtful technical collaborations.',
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
    note: 'Fourth-year student focusing on network infrastructure, systems administration, and full-cycle software capstone development.'
  },
  {
    institution: 'Tarlac National High School',
    program: 'Senior High School — TVL-ICT Strand',
    period: 'Graduated 2023',
    location: 'Tarlac City, Philippines',
    note: 'Graduated with Honors; hands-on configuration of Microsoft Windows Server environments and TESDA technical competency tasks.'
  }
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    provider: 'Cisco Networking Academy',
    title: 'Junior Cybersecurity Analyst Career Path',
    date: 'May 2026'
  },
  {
    provider: 'Cisco Networking Academy',
    title: 'CCNA: Introduction to Networks',
    date: 'January 2025'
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
      'Assisted library patrons in locating resources and navigating catalog systems.',
      'Supported library staff with clerical duties and workflow organization.',
      'Maintained orderly study areas and supported daily operations.'
    ]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'networking',
    category: 'Networking & Systems',
    summary: 'Core academic foundation and practical troubleshooting across local systems and network layers.',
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
    category: 'Programming',
    summary: 'Languages used across coursework, backend services, native Android apps, and web tools.',
    items: ['Kotlin', 'Python', 'TypeScript', 'JavaScript', 'PHP', 'SQL']
  },
  {
    id: 'web-mobile',
    category: 'Web & Mobile',
    summary: 'Frameworks and UI toolkits used to build responsive web applications and offline Android software.',
    items: ['React', 'FastAPI', 'Node.js', 'Jetpack Compose', 'Tailwind CSS', 'HTML', 'CSS']
  },
  {
    id: 'databases',
    category: 'Databases & Storage',
    summary: 'Relational engines, local mobile persistence, and cloud object storage used in shipped builds.',
    items: ['MySQL', 'MariaDB', 'SQLite', 'Room Database', 'DataStore', 'Vercel Blob']
  },
  {
    id: 'data',
    category: 'Data Processing & Visualization',
    summary: 'Numerical computation, telemetry aggregation, interactive charting, and PDF generation.',
    items: ['Pandas', 'NumPy', 'Apache ECharts', 'ReportLab']
  },
  {
    id: 'tools',
    category: 'Tools & Testing',
    summary: 'Version control, CI pipelines, IDE workflows, and automated browser/unit verification.',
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
