import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Cpu,
  Globe,
  Layers,
  Lock,
  Server,
  Smartphone,
  Sparkles,
  Wrench
} from 'lucide-react';
import { FLAGSHIP_PROJECTS, ARCHIVE_PROJECTS } from '../../data/projects';
import { EXPLORATION_ZONES } from '../../data/universe';

interface UniverseSectionProps {
  selectedZoneId: string;
  onSelectZone: (zoneId: string) => void;
  onSelectProject: (projectId: string) => void;
}

export function UniverseSection({
  selectedZoneId,
  onSelectZone,
  onSelectProject
}: UniverseSectionProps) {
  const activeZone =
    EXPLORATION_ZONES.find((zone) => zone.id === selectedZoneId) ?? EXPLORATION_ZONES[0];

  const getZoneIcon = (id: string) => {
    switch (id) {
      case 'networking':
        return <Globe className="h-4 w-4" aria-hidden="true" />;
      case 'software-dev':
        return <Layers className="h-4 w-4" aria-hidden="true" />;
      case 'mobile-tech':
        return <Smartphone className="h-4 w-4" aria-hidden="true" />;
      case 'operating-systems':
        return <Cpu className="h-4 w-4" aria-hidden="true" />;
      case 'cybersecurity':
        return <Lock className="h-4 w-4" aria-hidden="true" />;
      case 'hardware-performance':
        return <Wrench className="h-4 w-4" aria-hidden="true" />;
      case 'ai':
        return <Sparkles className="h-4 w-4" aria-hidden="true" />;
      case 'sysadmin':
        return <Server className="h-4 w-4" aria-hidden="true" />;
      default:
        return <Compass className="h-4 w-4" aria-hidden="true" />;
    }
  };

  const resolveProjectMeta = (id: string) => {
    const flagship = FLAGSHIP_PROJECTS.find((p) => p.id === id);
    if (flagship) {
      return { id: flagship.id, name: flagship.name, kind: 'Flagship' as const };
    }
    const archive = ARCHIVE_PROJECTS.find((p) => p.id === id);
    if (archive) {
      return { id: archive.id, name: archive.name, kind: 'Archive' as const };
    }
    return null;
  };

  return (
    <section
      id="universe"
      aria-labelledby="universe-heading"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
    >
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-wider text-[#60A5FA]">
            JM.OS // EXPLORER
          </span>
          <h2
            id="universe-heading"
            className="mt-1 font-display text-3xl font-bold tracking-tight text-[#E8EEF7] sm:text-4xl"
          >
            Exploration Universe
          </h2>
          <p className="mt-2 text-base leading-relaxed text-[#9FB0CA]">
            Select any technical zone to see what I have actually used in builds, what I have
            explored hands-on, and what I am still learning.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
          <span className="inline-flex items-center gap-1.5 text-[#34D399]">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Used in Builds</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#60A5FA]">
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Explored</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#F59E0B]">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Learning</span>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div
          role="tablist"
          aria-label="Exploration Universe zones"
          className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1"
        >
          {EXPLORATION_ZONES.map((zone) => {
            const isSelected = zone.id === activeZone.id;
            return (
              <button
                key={zone.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="universe-zone-panel"
                onClick={() => onSelectZone(zone.id)}
                className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left transition-colors duration-150 ${
                  isSelected
                    ? 'border-[#3B82F6] bg-[#111A2E] text-[#E8EEF7]'
                    : 'border-slate-800/90 bg-[#0B1120] text-[#9FB0CA] hover:border-slate-700 hover:text-[#E8EEF7]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md border ${
                      isSelected
                        ? 'border-[#3B82F6]/60 bg-[#060913] text-[#60A5FA]'
                        : 'border-slate-800 bg-[#060913] text-[#9FB0CA]'
                    }`}
                  >
                    {getZoneIcon(zone.id)}
                  </span>
                  <div>
                    <div className="text-sm font-medium">{zone.name}</div>
                    <div className="font-mono text-[11px] text-[#6F82A1]">{zone.sectorCode}</div>
                  </div>
                </div>
                <span className="font-mono text-xs text-[#6F82A1]">
                  {zone.usedInBuilds.length + zone.exploredHandsOn.length + zone.currentlyLearning.length}
                </span>
              </button>
            );
          })}
        </div>

        <div
          id="universe-zone-panel"
          role="tabpanel"
          aria-live="polite"
          className="flex flex-col justify-between gap-6 rounded-xl border border-slate-800 bg-[#0B1120] p-6 sm:p-8"
        >
          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs text-[#60A5FA]">{activeZone.sectorCode}</span>
                <span className="font-mono text-xs text-[#6F82A1]">DEPTH BREAKDOWN</span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#E8EEF7]">
                {activeZone.name}
              </h3>
              <p className="mt-2 max-w-prose text-sm leading-relaxed text-[#9FB0CA]">
                {activeZone.summary}
              </p>
            </div>

            <div className="space-y-4">
              <div className="rounded-lg border border-slate-800/90 bg-[#060913] p-4">
                <div className="flex items-center gap-2 font-mono text-xs text-[#34D399]">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>USED IN BUILDS</span>
                </div>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {activeZone.usedInBuilds.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-[#34D399]/25 bg-[#0B1120] px-2.5 py-1 text-xs text-[#E8EEF7]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg border border-slate-800/90 bg-[#060913] p-4">
                <div className="flex items-center gap-2 font-mono text-xs text-[#60A5FA]">
                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>EXPLORED HANDS-ON</span>
                </div>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {activeZone.exploredHandsOn.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-[#3B82F6]/25 bg-[#0B1120] px-2.5 py-1 text-xs text-[#E8EEF7]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg border border-slate-800/90 bg-[#060913] p-4">
                <div className="flex items-center gap-2 font-mono text-xs text-[#F59E0B]">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>STILL LEARNING</span>
                </div>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {activeZone.currentlyLearning.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-[#F59E0B]/25 bg-[#0B1120] px-2.5 py-1 text-xs text-[#E8EEF7]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-4">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#9FB0CA]">
              Connected Work
            </span>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {activeZone.relatedProjectIds.map((pid) => {
                const meta = resolveProjectMeta(pid);
                if (!meta) {
                  return null;
                }
                return (
                  <button
                    key={meta.id}
                    type="button"
                    onClick={() => onSelectProject(meta.id)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-slate-700 bg-[#111A2E] px-3 py-1.5 text-xs font-medium text-[#E8EEF7] transition-colors duration-150 hover:border-[#60A5FA] hover:text-[#60A5FA]"
                  >
                    <span>{meta.name}</span>
                    <span className="font-mono text-[10px] text-[#9FB0CA]">({meta.kind})</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
