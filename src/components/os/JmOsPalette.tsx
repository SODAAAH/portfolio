import {
  ArrowRight,
  Compass,
  Copy,
  ExternalLink,
  FolderGit2,
  Layers,
  Search,
  Sparkles,
  Terminal,
  X
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { OS_MODULES } from '../../data/os';
import { PROFILE } from '../../data/profile';
import { ARCHIVE_PROJECTS, FLAGSHIP_PROJECTS } from '../../data/projects';
import { EXPLORATION_ZONES } from '../../data/universe';
import { copyToClipboard } from '../../utils/clipboard';

interface PaletteAction {
  id: string;
  group: 'JM.OS Apps' | 'Projects' | 'Exploration Zones' | 'System';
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
}

export function JmOsPalette({
  isOpen,
  onClose,
  onNavigateSection,
  onSelectProject,
  onSelectZone,
  motionReduced,
  onToggleMotion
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
    const appActions: PaletteAction[] = OS_MODULES.map((mod) => ({
      id: `app-${mod.id}`,
      group: 'JM.OS Apps',
      title: `${mod.appCode} — ${mod.label}`,
      subtitle: mod.summary,
      badge: `Alt+${mod.shortcut}`,
      run: () => {
        onNavigateSection(mod.sectionId);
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
      badge: 'Archive',
      run: () => {
        onNavigateSection('archive');
        onClose();
      }
    }));

    const zoneActions: PaletteAction[] = EXPLORATION_ZONES.map((zone) => ({
      id: `zone-${zone.id}`,
      group: 'Exploration Zones',
      title: zone.name,
      subtitle: zone.usedInBuilds.slice(0, 3).join(' · '),
      badge: zone.sectorCode,
      run: () => {
        onSelectZone(zone.id);
        onNavigateSection('universe');
        onClose();
      }
    }));

    const systemActions: PaletteAction[] = [
      {
        id: 'sys-copy-email',
        group: 'System',
        title: 'Copy primary email address',
        subtitle: PROFILE.primaryEmail,
        badge: 'Clipboard',
        run: async () => {
          const ok = await copyToClipboard(PROFILE.primaryEmail);
          setCopyStatus(ok ? 'Email copied to clipboard.' : PROFILE.primaryEmail);
        }
      },
      {
        id: 'sys-toggle-motion',
        group: 'System',
        title: motionReduced ? 'Enable ambient orbital motion' : 'Pause ambient orbital motion',
        subtitle: 'Overrides ambient canvas movement without changing content access',
        badge: motionReduced ? 'Static' : 'Active',
        run: () => {
          onToggleMotion();
        }
      },
      {
        id: 'sys-github',
        group: 'System',
        title: 'Open GitHub profile (SODAAAH)',
        subtitle: 'https://github.com/SODAAAH',
        badge: 'External',
        run: () => {
          window.open('https://github.com/SODAAAH', '_blank', 'noopener,noreferrer');
          onClose();
        }
      }
    ];

    return [...appActions, ...flagshipActions, ...archiveActions, ...zoneActions, ...systemActions];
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
      case 'JM.OS Apps':
        return <Terminal className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />;
      case 'Projects':
        return <FolderGit2 className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />;
      case 'Exploration Zones':
        return <Compass className="h-4 w-4 text-[#8B7CF6]" aria-hidden="true" />;
      case 'System':
        return <Layers className="h-4 w-4 text-[#9FB0CA]" aria-hidden="true" />;
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="jmos-palette-title"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-16 sm:pt-24"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-xl border border-slate-700/90 bg-[#0B1120] shadow-2xl"
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-6 items-center rounded bg-[#17223B] px-2 font-mono text-xs font-medium text-[#60A5FA]">
              JM.OS
            </span>
            <h2 id="jmos-palette-title" className="text-sm font-medium text-[#E8EEF7]">
              System Navigator & Quick Launch
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close JM.OS palette"
            className="cursor-pointer rounded-md p-1.5 text-[#9FB0CA] transition-colors duration-150 hover:bg-[#17223B] hover:text-[#E8EEF7]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-[#9FB0CA]" aria-hidden="true" />
          <label htmlFor="jmos-search-input" className="sr-only">
            Search JM.OS apps, projects, or technical zones
          </label>
          <input
            ref={inputRef}
            id="jmos-search-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to PROFILE, SolarScope, Cybersecurity, or copy email..."
            className="w-full bg-transparent text-sm text-[#E8EEF7] placeholder:text-[#6F82A1] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="cursor-pointer rounded px-2 py-0.5 text-xs text-[#9FB0CA] hover:bg-[#17223B] hover:text-[#E8EEF7]"
            >
              Clear
            </button>
          )}
        </div>

        {copyStatus && (
          <div
            role="status"
            aria-live="polite"
            className="flex items-center gap-2 border-b border-slate-800 bg-[#111A2E] px-4 py-2 text-xs text-[#60A5FA]"
          >
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copyStatus}</span>
          </div>
        )}

        <div className="max-h-96 overflow-y-auto p-2" role="listbox" aria-label="JM.OS commands">
          {filtered.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-[#9FB0CA]">
              No matching app, project, or exploration zone for "{query}".
            </div>
          ) : (
            <ul className="space-y-1">
              {filtered.map((item, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <li key={item.id} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      onClick={item.run}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors duration-100 ${
                        isSelected ? 'bg-[#17223B] text-[#E8EEF7]' : 'text-[#E8EEF7] hover:bg-[#111A2E]'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-800 bg-[#060913]">
                          {renderGroupIcon(item.group)}
                        </span>
                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium">{item.title}</div>
                          <div className="truncate text-xs text-[#9FB0CA]">{item.subtitle}</div>
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <span className="rounded border border-slate-700/80 bg-[#060913] px-2 py-0.5 font-mono text-[11px] text-[#9FB0CA]">
                          {item.badge}
                        </span>
                        {item.badge === 'External' ? (
                          <ExternalLink className="h-3.5 w-3.5 text-[#6F82A1]" aria-hidden="true" />
                        ) : (
                          <ArrowRight className="h-3.5 w-3.5 text-[#6F82A1]" aria-hidden="true" />
                        )}
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 bg-[#060913] px-4 py-2.5 text-xs text-[#9FB0CA]">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
              <span>Arrows to navigate · Enter to launch · Esc to close</span>
            </span>
          </div>
          <span className="font-mono text-[11px] text-[#6F82A1]">JM.OS v1.0 · SODAAAH</span>
        </div>
      </div>
    </div>
  );
}
