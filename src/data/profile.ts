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
  archiveTitle: 'Web Development & IT Support Portfolio',
  tagline: 'It started with curiosity.',
  closingThesis: 'It started with curiosity. It continues with building practical applications and solving real technical problems.',
  roleLine: 'Graduating BSIT Student · Web Development · IT Support',
  heroHeadline: 'I build useful applications and solve technical problems.',
  heroIntro:
    "I'm JM Aquino, a graduating Information Technology student at Tarlac State University, focused on web development and IT support. I enjoy building practical applications, working with databases and APIs, and troubleshooting technical problems.",
  focusPillars: [
    'Web Development',
    'IT Support',
    'Network Administration Background'
  ],
  resumePath: '/JM-AQUINO-Resume.pdf',
  location: 'Tarlac City, Philippines',
  university: 'Tarlac State University',
  degree: 'BS Information Technology — Major in Networking Administration',
  profileImagePath: '/images/profile.jpg',
  storyParagraphs: [
    'It started with curiosity about how things work.',
    'One of my earliest memories was trying to install a Minecraft Pocket Edition APK on a phone that refused to cooperate. Parsing errors, failed installs, and countless searches never discouraged me—I just wanted to understand the cause and make it work.',
    'That same troubleshooting mindset followed me through configuring Windows Server labs in Senior High School, working with relational databases, and eventually building full-stack web and mobile applications.',
    "Today, I'm a fourth-year BSIT student majoring in Networking Administration at Tarlac State University, channeling my systems and troubleshooting background primarily into Web Development and IT Support.",
    'One of my biggest milestones was developing an entire multi-tenant capstone system from scratch—learning PHP 8, PDO database design, automated migrations, and third-party API integrations along the way.',
    'I focus on shipping software that works reliably, debugging issues methodically from root cause up, and learning whatever tools a team needs next.'
  ],
  personalTraits: [
    'Detail-oriented and methodical—documents work clearly and focuses on tested, reliable deliverables',
    'Commits fully once focused on diagnosing a technical issue or finishing a build',
    'Verifies database integrity, edge cases, and responsive behavior rather than relying on assumptions'
  ],
  offScreenInterests: ['Web Development', 'IT Support', 'Databases & APIs', 'Android & Systems'],
  contactMessage:
    "I'm open to Web Development and IT Support opportunities, including OJT, internships, and entry-level positions. I'm eager to contribute my technical skills, continue learning, and work on practical solutions with a team.",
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
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/jhnmykl',
    href: 'https://www.linkedin.com/in/jhnmykl/',
    external: true
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/SODAAAH',
    href: 'https://github.com/SODAAAH',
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
