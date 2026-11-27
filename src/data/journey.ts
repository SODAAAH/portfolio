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
    title: 'BSIT Major in Network Administration',
    setting: 'Tarlac State University · 2023–2027',
    summary:
      'Entered Tarlac State University to formalize networking fundamentals—routing, switching, subnetting, and cybersecurity pathways—while serving briefly as a Student Assistant at the TSU Library.',
    turningPoint: 'Used networking discipline as an anchor while branching into software and systems.',
    artifacts: ['CCNA Intro to Networks', 'Cybersecurity Path', 'TSU Library SA']
  },
  {
    id: 'building',
    index: '05',
    era: 'Building',
    title: 'From Zero Backend Experience to Full Systems',
    setting: 'Capstone & independent engineering (2026)',
    summary:
      'Took on an entire multi-tenant capstone platform—Mababanaba Waters—learning PHP 8, PDO, MySQL migrations, SMS OTPs, and Web Push along the way. Followed with SolarScope in Python/React and BaonPlan in Kotlin/Compose.',
    turningPoint: 'Proved that unfamiliar stacks stop feeling intimidating once you ship through them.',
    artifacts: ['Mababanaba Waters', 'SolarScope', 'BaonPlan', 'CI & Testing']
  },
  {
    id: 'today',
    index: '06',
    era: 'Today',
    title: 'Exploring Without Arbitrary Boundaries',
    setting: 'Ongoing curiosity & OJT readiness',
    summary:
      'Continuing to bridge infrastructure thinking with application engineering—studying operating systems, Android internals, security, and AI-assisted workflows while questioning every assumption and learning in public.',
    turningPoint: 'Curiosity has no boundaries, and the map is still being drawn.',
    artifacts: ['Cross-Discipline Builds', 'Systems Mindset', 'Continuous Learning']
  }
];
