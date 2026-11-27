import {
  ArrowRight,
  BookOpen,
  Compass,
  Copy,
  ExternalLink,
  FolderGit2,
  Search,
  SlidersHorizontal,
  X
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { NAV_SECTIONS } from '../../data/os';
import { PROFILE } from '../../data/profile';
import { ARCHIVE_PROJECTS, FLAGSHIP_PROJECTS } from '../../data/projects';
import { EXPLORATION_ZONES } from '../../data/universe';
import { PlatformShortcut } from '../../hooks/usePlatformShortcut';
import { copyToClipboard } from '../../utils/clipboard';

interface PaletteAction {
  id: string;
  group: 'Sections' | 'Projects' | 'Exploration' | 'Actions';
  title: string;
  subtitle: string;
  badge: string;
  run: () => void;
}

interface JmOsPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateSection: (sectionId: string) => void;
  onSelectProject: (projectId: string) => void;
  onSelectZone: (zoneId: string) => void;
  motionReduced: boolean;
  onToggleMotion: () => void;
  shortcut: PlatformShortcut;
}

export function JmOsPalette({
  isOpen,
  onClose,
  onNavigateSection,
  onSelectProject,
  onSelectZone,
  motionReduced,
  onToggleMotion,
  shortcut
}: JmOsPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copyStatus, setCopyStatus] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setCopyStatus(null);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const actions = useMemo<PaletteAction[]>(() => {
    const sectionActions: PaletteAction[] = NAV_SECTIONS.map((sec) => ({
      id: `sec-${sec.id}`,
      group: 'Sections',
      title: sec.label,
      subtitle: sec.summary,
      badge: `0${sec.shortcut}`,
      run: () => {
        onNavigateSection(sec.sectionId);
        onClose();
      }
    }));

    const flagshipActions: PaletteAction[] = FLAGSHIP_PROJECTS.map((proj) => ({
      id: `proj-${proj.id}`,
      group: 'Projects',
      title: proj.name,
      subtitle: `${proj.type} · ${proj.stack.slice(0, 4).join(', ')}`,
      badge: 'Flagship',
      run: () => {
        onSelectProject(proj.id);
        onClose();
      }
    }));

    const archiveActions: PaletteAction[] = ARCHIVE_PROJECTS.map((proj) => ({
      id: `arch-${proj.id}`,
      group: 'Projects',
      title: proj.name,
      subtitle: `${proj.category} · ${proj.stack.slice(0, 3).join(', ')}`,
      badge: 'Experiment',
      run: () => {
        onSelectProject(proj.id);
        onClose();
      }
    }));

    const zoneActions: PaletteAction[] = EXPLORATION_ZONES.map((zone) => ({
      id: `zone-${zone.id}`,
      group: 'Exploration',
      title: zone.name,
      subtitle: zone.usedInBuilds.slice(0, 3).join(' · '),
      badge: zone.indexCode,
      run: () => {
        onSelectZone(zone.id);
        onNavigateSection('exploration');
        onClose();
      }
    }));

    const utilityActions: PaletteAction[] = [
      {
        id: 'act-resume',
        group: 'Actions',
        title: 'Download / Open Resume (PDF)',
        subtitle: 'JM-AQUINO-Resume.pdf',
        badge: 'Resume',
        run: () => {
          window.open(PROFILE.resumePath, '_blank', 'noopener,noreferrer');
          onClose();
        }
      },
      {
        id: 'act-copy-email',
        group: 'Actions',
        title: 'Copy primary email address',
        subtitle: PROFILE.primaryEmail,
        badge: 'Clipboard',
        run: async () => {
          const ok = await copyToClipboard(PROFILE.primaryEmail);
          setCopyStatus(ok ? 'Email copied to clipboard.' : PROFILE.primaryEmail);
        }
      },
      {
        id: 'act-toggle-motion',
        group: 'Actions',
        title: motionReduced ? 'Resume subtle page transitions' : 'Pause subtle page transitions',
        subtitle: 'Toggles motion preference across the portfolio',
        badge: motionReduced ? 'Paused' : 'Active',
        run: () => {
          onToggleMotion();
        }
      },
      {
        id: 'act-linkedin',
        group: 'Actions',
        title: 'Open LinkedIn profile',
        subtitle: 'https://www.linkedin.com/in/jhnmykl/',
        badge: 'External',
        run: () => {
          window.open('https://www.linkedin.com/in/jhnmykl/', '_blank', 'noopener,noreferrer');
          onClose();
        }
      },
      {
        id: 'act-github',
        group: 'Actions',
        title: 'Open GitHub profile (SODAAAH)',
        subtitle: 'https://github.com/SODAAAH',
        badge: 'External',
        run: () => {
          window.open('https://github.com/SODAAAH', '_blank', 'noopener,noreferrer');
          onClose();
        }
      }
    ];

    return [...sectionActions, ...flagshipActions, ...archiveActions, ...zoneActions, ...utilityActions];
  }, [motionReduced, onClose, onNavigateSection, onSelectProject, onSelectZone, onToggleMotion]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return actions;
    }
    return actions.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.badge.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  if (!isOpen) {
    return null;
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (filtered.length === 0) {
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = filtered[selectedIndex];
      if (target) {
        target.run();
      }
    }
  };

  const renderGroupIcon = (group: PaletteAction['group']) => {
    switch (group) {
      case 'Sections':
        return <BookOpen className="h-4 w-4 text-[#9E4712]" aria-hidden="true" />;
      case 'Projects':
        return <FolderGit2 className="h-4 w-4 text-[#D96B27]" aria-hidden="true" />;
      case 'Exploration':
        return <Compass className="h-4 w-4 text-[#15803D]" aria-hidden="true" />;
      case 'Actions':
        return <SlidersHorizontal className="h-4 w-4 text-[#52524B]" aria-hidden="true" />;
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="archive-palette-title"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#121311]/55 px-4 pt-16 sm:pt-24"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-lg border border-[#D4CEC0] bg-[#FAF8F3] text-[#171815] shadow-xl"
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center justify-between border-b border-[#D4CEC0] bg-[#F5F2EB] px-4 py-3">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs font-medium text-[#9E4712]">ARCHIVE INDEX</span>
            <h2 id="archive-palette-title" className="text-sm font-medium text-[#171815]">
              Quick Navigation
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick navigation index"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded text-[#52524B] transition-colors duration-150 hover:bg-[#EAE5DA] hover:text-[#171815]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex items-center gap-3 border-b border-[#D4CEC0] px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-[#6B6A61]" aria-hidden="true" />
          <label htmlFor="archive-search-input" className="sr-only">
            Search sections, projects, or exploration domains
          </label>
          <input
            ref={inputRef}
            id="archive-search-input"
            type="text"
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to Story, SolarScope, Cybersecurity, or copy email…"
            className="w-full bg-transparent text-sm text-[#171815] placeholder:text-[#6B6A61] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="cursor-pointer rounded px-2 py-1 text-xs text-[#52524B] hover:bg-[#EAE5DA] hover:text-[#171815]"
            >
              Clear
            </button>
          )}
        </div>

        {copyStatus && (
          <div
            role="status"
            aria-live="polite"
            className="flex items-center gap-2 border-b border-[#D4CEC0] bg-[#EAE5DA] px-4 py-2 text-xs font-medium text-[#15803D]"
          >
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copyStatus}</span>
          </div>
        )}

        <div
          className="max-h-96 overflow-y-auto overscroll-contain p-2"
          role="listbox"
          aria-label="Archive navigation entries"
        >
          {filtered.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-[#52524B]">
              No matching section, project, or domain for “{query}”.
            </div>
          ) : (
            <ul className="divide-y divide-[#D4CEC0]/60">
              {filtered.map((item, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <li key={item.id} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      onClick={item.run}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded px-3 py-2.5 text-left transition-colors duration-100 ${
                        isSelected ? 'bg-[#EAE5DA] text-[#171815]' : 'text-[#171815] hover:bg-[#F5F2EB]'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-[#D4CEC0] bg-[#F5F2EB]">
                          {renderGroupIcon(item.group)}
                        </span>
                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium">{item.title}</div>
                          <div className="truncate text-xs text-[#52524B]">{item.subtitle}</div>
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <span className="rounded border border-[#D4CEC0] bg-[#F5F2EB] px-2 py-0.5 font-mono text-[11px] text-[#52524B]">
                          {item.badge}
                        </span>
                        {item.badge === 'External' ? (
                          <ExternalLink className="h-3.5 w-3.5 text-[#6B6A61]" aria-hidden="true" />
                        ) : (
                          <ArrowRight className="h-3.5 w-3.5 text-[#6B6A61]" aria-hidden="true" />
                        )}
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#D4CEC0] bg-[#F5F2EB] px-4 py-2.5 text-xs text-[#52524B]">
          <span>Arrows to navigate · Enter to open · Esc to close</span>
          <span className="font-mono text-[11px] text-[#6B6A61]">
            {shortcut.compactLabel} · The Curiosity Archive
          </span>
        </div>
      </div>
    </div>
  );
}
