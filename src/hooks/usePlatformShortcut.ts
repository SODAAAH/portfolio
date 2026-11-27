import { useEffect, useState } from 'react';

export interface PlatformShortcut {
  isMac: boolean;
  modifierLabel: string;
  compactLabel: string;
  spokenLabel: string;
}

export function usePlatformShortcut(): PlatformShortcut {
  const [isMac, setIsMac] = useState(false);

  useEffect(() => {
    if (typeof navigator === 'undefined') {
      return;
    }
    const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
    const platformHint = (nav.userAgentData?.platform || navigator.platform || navigator.userAgent || '').toLowerCase();
    setIsMac(/mac|iphone|ipad|ipod/.test(platformHint));
  }, []);

  if (isMac) {
    return {
      isMac: true,
      modifierLabel: 'Cmd',
      compactLabel: '⌘K',
      spokenLabel: 'Cmd+K'
    };
  }

  return {
    isMac: false,
    modifierLabel: 'Ctrl',
    compactLabel: 'Ctrl+K',
    spokenLabel: 'Ctrl+K'
  };
}
