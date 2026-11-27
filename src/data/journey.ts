export interface JourneyMilestone {
  id: string;
  index: string;
  era: string;
  title: string;
  setting: string;
  summary: string;
  turningPoint: string;
  artifacts: string[];
}

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'childhood',
    index: '01',
    era: 'Childhood',
    title: 'First APK Errors & Phone Curiosity',
    setting: 'Handheld devices & trial-and-error',
    summary:
      'Started out as the curious kid taking apart settings menus and sideloading Minecraft Pocket Edition APKs. Repeated package parsing errors taught patience: search, test, inspect compatibility, and try again until it finally launched.',
    turningPoint: 'Realized software failure is a puzzle with a cause, not a dead end.',
    artifacts: ['Android APKs', 'Package Troubleshooting', 'Device Tweaking']
  },
  {
    id: 'early-interests',
    index: '02',
    era: 'Early Interests',
    title: 'Recording, Uploading & Competitive Games',
    setting: 'Screen capture, editing & high school gaming',
    summary:
      'Curiosity around phones grew into recording gameplay, editing clips, and uploading videos to YouTube. In high school, League of Legends and Mobile Legends introduced deeper interest in latency, frame pacing, and game systems.',
    turningPoint: 'Moved from passive user to someone thinking about capture workflows and performance.',
    artifacts: ['YouTube Uploads', 'Screen Recording', 'League of Legends', 'Mobile Legends']
  },
  {
    id: 'senior-high',
    index: '03',
    era: 'Senior High School',
    title: 'TVL-ICT & Windows Server Labs',
    setting: 'Tarlac National High School · Graduated with Honors (2023)',
    summary:
      'Chose the TVL-ICT strand and gravitated toward hands-on technical tasks—configuring Microsoft Windows Server environments, practicing structured IT routines, and preparing for TESDA competency assessments.',
    turningPoint: 'Discovered how servers, permissions, and networks fit together as living systems.',
    artifacts: ['Windows Server', 'TVL-ICT', 'TESDA Practical Tasks', 'Honors']
  },
  {
    id: 'college',
    index: '04',
    era: 'College',
    title: 'BSIT Major in Networking Administration',
    setting: 'Tarlac State University · 2023–2027',
    summary:
      'Entered Tarlac State University to build a foundation in networking fundamentals—routing, switching, subnetting, and cybersecurity—while serving as a Student Assistant at the TSU Library.',
    turningPoint: 'Used networking and systems fundamentals as a foundation while focusing heavily on web development and practical troubleshooting.',
    artifacts: ['CCNA Intro to Networks', 'Cybersecurity Path', 'TSU Library SA']
  },
  {
    id: 'building',
    index: '05',
    era: 'Building',
    title: 'Shipping Full-Stack Web & Mobile Systems',
    setting: 'Capstone & independent engineering (2026)',
    summary:
      'Built a multi-tenant capstone platform—Mababanaba Waters—with PHP 8, PDO, MySQL migrations, SMS OTPs, and Web Push, followed by SolarScope in Python/React and BaonPlan in Kotlin/Compose.',
    turningPoint: 'Proved that unfamiliar stacks stop feeling intimidating once you break down requirements and ship through them.',
    artifacts: ['Mababanaba Waters', 'SolarScope', 'BaonPlan', 'CI & Testing']
  },
  {
    id: 'today',
    index: '06',
    era: 'Today',
    title: 'Focused on Web Development & IT Support',
    setting: 'Graduating student · OJT & entry-level readiness',
    summary:
      'Applying my curiosity and BSIT foundation toward building reliable web applications, working cleanly with databases and APIs, and troubleshooting software and system issues in team environments.',
    turningPoint: 'It started with curiosity—now focused on delivering practical value on day one.',
    artifacts: ['Web Development', 'IT Support', 'Continuous Learning']
  }
];
