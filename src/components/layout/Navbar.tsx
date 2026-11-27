import { Menu, Pause, Play, Search, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NAV_SECTIONS } from '../../data/os';
import { PROFILE } from '../../data/profile';
import { PlatformShortcut } from '../../hooks/usePlatformShortcut';

interface NavbarProps {
  activeSection: string;
  motionReduced: boolean;
  shortcut: PlatformShortcut;
  onToggleMotion: () => void;
  onOpenPalette: () => void;
  onNavigate: (sectionId: string) => void;
}

const PRIMARY_NAV_IDS = ['projects', 'archive', 'skills', 'credentials', 'profile', 'contact'];

export function Navbar({
  activeSection,
  motionReduced,
  shortcut,
  onToggleMotion,
  onOpenPalette,
  onNavigate
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const primaryLinks = NAV_SECTIONS.filter((item) => PRIMARY_NAV_IDS.includes(item.id));

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#D4CEC0] bg-[#F5F2EB]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-baseline gap-3">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('hero');
            }}
            className="font-display text-xl font-semibold tracking-tight text-[#171815] transition-colors duration-150 hover:text-[#9E4712]"
          >
            {PROFILE.name}
          </a>
          <span className="hidden font-mono text-xs text-[#6B6A61] sm:inline" translate="no">
            {PROFILE.handle}
          </span>
        </div>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {primaryLinks.map((item) => {
            const isActive = activeSection === item.sectionId;
            return (
              <a
                key={item.id}
                href={`#${item.sectionId}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.sectionId);
                }}
                className={`rounded px-3 py-1.5 text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? 'bg-[#EAE5DA] text-[#9E4712]'
                    : 'text-[#52524B] hover:bg-[#EAE5DA]/60 hover:text-[#171815]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleMotion}
            aria-label={motionReduced ? 'Resume subtle transitions' : 'Pause subtle transitions'}
            title={motionReduced ? 'Resume subtle transitions' : 'Pause subtle transitions'}
            className="hidden h-9 w-9 cursor-pointer items-center justify-center rounded border border-[#D4CEC0] bg-[#FAF8F3] text-[#52524B] transition-colors duration-150 hover:border-[#171815] hover:text-[#171815] sm:inline-flex"
          >
            {motionReduced ? (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenPalette}
            aria-label={`Open quick archive jump (${shortcut.spokenLabel})`}
            className="inline-flex h-9 cursor-pointer items-center gap-2 rounded border border-[#D4CEC0] bg-[#FAF8F3] px-3 text-xs font-medium text-[#171815] transition-colors duration-150 hover:border-[#D96B27] hover:text-[#9E4712]"
          >
            <Search className="h-3.5 w-3.5 text-[#D96B27]" aria-hidden="true" />
            <span>Index</span>
            <kbd className="hidden rounded border border-[#D4CEC0] bg-[#F5F2EB] px-1.5 py-0.5 font-mono text-[10px] text-[#52524B] sm:inline-block">
              {shortcut.compactLabel}
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded border border-[#D4CEC0] bg-[#FAF8F3] text-[#171815] transition-colors duration-150 hover:border-[#171815] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-[#D4CEC0] bg-[#FAF8F3] px-4 py-4 lg:hidden"
        >
          <ul className="divide-y divide-[#D4CEC0]">
            {NAV_SECTIONS.map((item) => {
              const isActive = activeSection === item.sectionId;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.sectionId}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.sectionId);
                    }}
                    className={`flex items-center justify-between py-3 text-sm transition-colors duration-150 ${
                      isActive ? 'font-semibold text-[#9E4712]' : 'text-[#171815] hover:text-[#9E4712]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-[#6B6A61]">0{item.shortcut}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mt-4 border-t border-[#D4CEC0] pt-3">
            <button
              type="button"
              onClick={onToggleMotion}
              className="flex min-h-10 w-full cursor-pointer items-center justify-between rounded border border-[#D4CEC0] bg-[#F5F2EB] px-3 py-2 text-xs text-[#52524B] hover:text-[#171815]"
            >
              <span>Subtle Page Transitions</span>
              <span className="font-mono text-[#9E4712]">{motionReduced ? 'Paused' : 'Active'}</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
