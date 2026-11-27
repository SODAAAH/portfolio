export interface OsModule {
  id: string;
  appCode: string;
  label: string;
  sectionId: string;
  summary: string;
  shortcut: string;
}

export const OS_MODULES: OsModule[] = [
  {
    id: 'profile',
    appCode: 'PROFILE',
    label: 'About JM Aquino',
    sectionId: 'profile',
    summary: 'Personal story, traits, photo frame, and interests outside IT',
    shortcut: '1'
  },
  {
    id: 'timeline',
    appCode: 'TIMELINE',
    label: 'My Journey',
    sectionId: 'journey',
    summary: 'Six chapters from MCPE APK errors to full systems',
    shortcut: '2'
  },
  {
    id: 'explorer',
    appCode: 'EXPLORER',
    label: 'Exploration Universe',
    sectionId: 'universe',
    summary: 'Eight technical zones split by used, explored, and learning',
    shortcut: '3'
  },
  {
    id: 'projects',
    appCode: 'PROJECTS',
    label: 'Selected Projects',
    sectionId: 'projects',
    summary: 'Mababanaba Waters, SolarScope, and BaonPlan case studies',
    shortcut: '4'
  },
  {
    id: 'archive',
    appCode: 'ARCHIVE',
    label: 'Experiments & Archive',
    sectionId: 'archive',
    summary: 'Offline Reviewer, msg4u, and Kagura Tracker from GitHub',
    shortcut: '5'
  },
  {
    id: 'credentials',
    appCode: 'CREDENTIALS',
    label: 'Education & Toolkit',
    sectionId: 'credentials',
    summary: 'TSU BSIT, Cisco certifications, seminars, and skills index',
    shortcut: '6'
  },
  {
    id: 'contact',
    appCode: 'CONTACT',
    label: 'Contact & Links',
    sectionId: 'contact',
    summary: 'Email, GitHub (SODAAAH), and Facebook',
    shortcut: '7'
  }
];
