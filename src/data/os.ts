export interface ArchiveSectionNav {
  id: string;
  label: string;
  sectionId: string;
  summary: string;
  shortcut: string;
}

export const NAV_SECTIONS: ArchiveSectionNav[] = [
  {
    id: 'projects',
    label: 'Projects',
    sectionId: 'projects',
    summary: 'SolarScope, Mababanaba Waters, and BaonPlan case studies',
    shortcut: '1'
  },
  {
    id: 'archive',
    label: 'Experiments',
    sectionId: 'archive',
    summary: 'Offline Reviewer, msg4u, and Event Pacing & Budget Engine',
    shortcut: '2'
  },
  {
    id: 'skills',
    label: 'Toolkit',
    sectionId: 'skills',
    summary: 'Languages, frameworks, databases, and troubleshooting tools',
    shortcut: '3'
  },
  {
    id: 'credentials',
    label: 'Credentials',
    sectionId: 'credentials',
    summary: 'TSU BSIT, TNHS honors, library experience, and Cisco training',
    shortcut: '4'
  },
  {
    id: 'profile',
    label: 'Story',
    sectionId: 'profile',
    summary: 'Personal background, curiosity roots, and work approach',
    shortcut: '5'
  },
  {
    id: 'journey',
    label: 'Journey',
    sectionId: 'journey',
    summary: 'Six chapters from early APK parsing errors to shipped systems',
    shortcut: '6'
  },
  {
    id: 'exploration',
    label: 'Exploration',
    sectionId: 'exploration',
    summary: 'Technical areas split by shipped builds, hands-on study, and learning',
    shortcut: '7'
  },
  {
    id: 'contact',
    label: 'Contact',
    sectionId: 'contact',
    summary: 'Email, LinkedIn, GitHub (SODAAAH), Resume, and live apps',
    shortcut: '8'
  }
];
