export interface ArchiveSectionNav {
  id: string;
  label: string;
  sectionId: string;
  summary: string;
  shortcut: string;
}

export const NAV_SECTIONS: ArchiveSectionNav[] = [
  {
    id: 'profile',
    label: 'Story',
    sectionId: 'profile',
    summary: 'Personal background, curiosity roots, and life outside IT',
    shortcut: '1'
  },
  {
    id: 'journey',
    label: 'Journey',
    sectionId: 'journey',
    summary: 'Six chapters from early APK parsing errors to full systems',
    shortcut: '2'
  },
  {
    id: 'exploration',
    label: 'Exploration',
    sectionId: 'exploration',
    summary: 'Eight technical disciplines split by builds, hands-on study, and active learning',
    shortcut: '3'
  },
  {
    id: 'projects',
    label: 'Projects',
    sectionId: 'projects',
    summary: 'Mababanaba Waters, SolarScope, and BaonPlan case studies',
    shortcut: '4'
  },
  {
    id: 'archive',
    label: 'Experiments',
    sectionId: 'archive',
    summary: 'Offline Reviewer, msg4u, and Kagura Ashen Remnant Tracker',
    shortcut: '5'
  },
  {
    id: 'credentials',
    label: 'Credentials',
    sectionId: 'credentials',
    summary: 'TSU BSIT, TNHS honors, library experience, and Cisco Networking Academy training',
    shortcut: '6'
  },
  {
    id: 'skills',
    label: 'Toolkit',
    sectionId: 'skills',
    summary: 'Languages, frameworks, databases, and tools worked with',
    shortcut: '7'
  },
  {
    id: 'contact',
    label: 'Contact',
    sectionId: 'contact',
    summary: 'Email, GitHub (SODAAAH), Facebook, and project links',
    shortcut: '8'
  }
];
