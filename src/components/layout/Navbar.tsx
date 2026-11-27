import { Command, Menu, Pause, Play, Terminal, X } from 'lucide-react';
import { useState } from 'react';
import { OS_MODULES } from '../../data/os';

interface NavbarProps {
  activeSection: string;
  motionReduced: boolean;
  onToggleMotion: () => void;
  onOpenOs: () => void;
  onNavigate: (sectionId: string) => void;
}

export function Navbar({
  activeSection,
  motionReduced,
  onToggleMotion,
  onOpenOs,
  onNavigate
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const currentModule =
    OS_MODULES.find((mod) => mod.sectionId === activeSection) ?? {
      appCode: 'UNIVERSE',
      label: 'Landing',
      sectionId: 'universe-hero'
    };

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#060913]/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <a
            href="#universe-hero"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('universe-hero');
            }}
            className="flex items-center gap-2.5 rounded-md py-1 text-sm font-semibold tracking-tight text-[#E8EEF7] transition-colors duration-150 hover:text-[#60A5FA]"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-slate-700 bg-[#0B1120] font-mono text-xs text-[#60A5FA]">
              JM
            </span>
            <span className="font-display text-base">JM Aquino</span>
          </a>
          <span className="hidden text-xs text-slate-600 sm:inline" aria-hidden="true">
            /
          </span>
          <span className="hidden font-mono text-xs text-[#9FB0CA] sm:inline">
            {currentModule.appCode}
          </span>
        </div>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {OS_MODULES.map((mod) => {
            const isActive = activeSection === mod.sectionId;
            return (
              <a
                key={mod.id}
                href={`#${mod.sectionId}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(mod.sectionId);
                }}
                className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? 'bg-[#111A2E] text-[#60A5FA]'
                    : 'text-[#9FB0CA] hover:bg-[#0B1120] hover:text-[#E8EEF7]'
                }`}
              >
                {mod.appCode.charAt(0) + mod.appCode.slice(1).toLowerCase()}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleMotion}
            aria-label={motionReduced ? 'Resume ambient motion' : 'Pause ambient motion'}
            title={motionReduced ? 'Resume ambient motion' : 'Pause ambient motion'}
            className="hidden cursor-pointer items-center justify-center rounded-md border border-slate-800 bg-[#0B1120] p-2 text-[#9FB0CA] transition-colors duration-150 hover:border-slate-700 hover:text-[#E8EEF7] sm:inline-flex"
          >
            {motionReduced ? (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenOs}
            aria-label="Open JM.OS command navigator"
            className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-slate-700/90 bg-[#0B1120] px-3 py-1.5 text-xs font-medium text-[#E8EEF7] transition-colors duration-150 hover:border-[#3B82F6] hover:bg-[#111A2E]"
          >
            <Terminal className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
            <span className="font-mono">JM.OS</span>
            <kbd className="hidden items-center gap-0.5 rounded border border-slate-700 bg-[#060913] px-1.5 py-0.5 font-mono text-[10px] text-[#9FB0CA] sm:inline-flex">
              <Command className="h-2.5 w-2.5" aria-hidden="true" />K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex cursor-pointer items-center justify-center rounded-md border border-slate-800 bg-[#0B1120] p-2 text-[#E8EEF7] transition-colors duration-150 hover:border-slate-700 lg:hidden"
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
          className="border-t border-slate-800 bg-[#0B1120] px-4 py-4 lg:hidden"
        >
          <ul className="space-y-1">
            {OS_MODULES.map((mod) => {
              const isActive = activeSection === mod.sectionId;
              return (
                <li key={mod.id}>
                  <a
                    href={`#${mod.sectionId}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(mod.sectionId);
                    }}
                    className={`flex items-center justify-between rounded-md px-3 py-2.5 text-sm transition-colors duration-150 ${
                      isActive
                        ? 'bg-[#17223B] text-[#60A5FA]'
                        : 'text-[#E8EEF7] hover:bg-[#111A2E]'
                    }`}
                  >
                    <span className="font-medium">{mod.label}</span>
                    <span className="font-mono text-xs text-[#9FB0CA]">{mod.appCode}</span>
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-3 border-t border-slate-800 pt-3">
            <button
              type="button"
              onClick={onToggleMotion}
              className="flex w-full cursor-pointer items-center justify-between rounded-md border border-slate-800 bg-[#060913] px-3 py-2 text-xs text-[#9FB0CA] hover:text-[#E8EEF7]"
            >
              <span>Ambient Orbital Motion</span>
              <span className="font-mono text-[#60A5FA]">{motionReduced ? 'Paused' : 'Active'}</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
