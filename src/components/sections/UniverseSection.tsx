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
import { ARCHIVE_PROJECTS, FLAGSHIP_PROJECTS } from '../../data/projects';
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
      return { id: archive.id, name: archive.name, kind: 'Experiment' as const };
    }
    return null;
  };

  return (
    <section
      id="exploration"
      aria-labelledby="exploration-heading"
      className="border-b border-[#D4CEC0] bg-[#F5F2EB] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#D4CEC0] pb-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#9E4712]">Technical Exploration</p>
            <h2
              id="exploration-heading"
              className="mt-2 font-display text-3xl font-semibold leading-[1.12] tracking-[-0.022em] text-[#171815] text-balance sm:text-4xl"
            >
              Technical depth across web, support &amp; systems
            </h2>
            <p className="mt-3 max-w-[60ch] text-base leading-[1.65] text-[#52524B]">
              BSIT Networking Administration is my academic foundation, while my practical work
              focuses on Web Development and IT Support. Select any area to inspect shipped builds
              and hands-on experience.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
            <span className="inline-flex items-center gap-1.5 text-[#15803D]">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Used in Builds</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#9E4712]">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Explored Hands-On</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#52524B]">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Currently Learning</span>
            </span>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          <div
            role="tablist"
            aria-label="Technical exploration disciplines"
            className="divide-y divide-[#D4CEC0] border-y border-[#D4CEC0]"
          >
            {EXPLORATION_ZONES.map((zone) => {
              const isSelected = zone.id === activeZone.id;
              const itemCount =
                zone.usedInBuilds.length +
                zone.exploredHandsOn.length +
                zone.currentlyLearning.length;

              return (
                <button
                  key={zone.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="exploration-detail-panel"
                  onClick={() => onSelectZone(zone.id)}
                  className={`flex min-h-12 w-full cursor-pointer items-center justify-between gap-4 px-3 py-3 text-left transition-colors duration-150 ${
                    isSelected
                      ? 'border-l-2 border-[#D96B27] bg-[#FAF8F3] text-[#171815]'
                      : 'text-[#52524B] hover:bg-[#FAF8F3]/60 hover:text-[#171815]'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="font-mono text-xs tabular-nums text-[#6B6A61]">
                      {zone.indexCode}
                    </span>
                    <span
                      className={isSelected ? 'text-[#D96B27]' : 'text-[#6B6A61]'}
                      aria-hidden="true"
                    >
                      {getZoneIcon(zone.id)}
                    </span>
                    <span className="truncate text-sm font-medium">{zone.name}</span>
                  </div>
                  <span className="shrink-0 font-mono text-xs tabular-nums text-[#6B6A61]">
                    {itemCount}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            id="exploration-detail-panel"
            role="tabpanel"
            aria-live="polite"
            className="flex flex-col justify-between gap-8 border-t border-[#D4CEC0] pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10"
          >
            <div className="space-y-6">
              <div>
                <p className="font-mono text-xs text-[#9E4712]">
                  Discipline {activeZone.indexCode}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#171815] sm:text-3xl">
                  {activeZone.name}
                </h3>
                <p className="mt-2.5 max-w-[60ch] text-sm leading-[1.65] text-[#52524B] sm:text-base">
                  {activeZone.summary}
                </p>
              </div>

              <dl className="divide-y divide-[#D4CEC0] border-y border-[#D4CEC0]">
                <div className="py-4">
                  <dt className="flex items-center gap-2 font-mono text-xs font-medium text-[#15803D]">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>USED IN ACTUAL BUILDS</span>
                  </dt>
                  <dd className="mt-2.5 text-sm leading-relaxed text-[#171815]">
                    {activeZone.usedInBuilds.join(' · ')}
                  </dd>
                </div>

                <div className="py-4">
                  <dt className="flex items-center gap-2 font-mono text-xs font-medium text-[#9E4712]">
                    <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>EXPLORED HANDS-ON</span>
                  </dt>
                  <dd className="mt-2.5 text-sm leading-relaxed text-[#52524B]">
                    {activeZone.exploredHandsOn.join(' · ')}
                  </dd>
                </div>

                <div className="py-4">
                  <dt className="flex items-center gap-2 font-mono text-xs font-medium text-[#52524B]">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>CURRENTLY LEARNING</span>
                  </dt>
                  <dd className="mt-2.5 text-sm leading-relaxed text-[#52524B]">
                    {activeZone.currentlyLearning.join(' · ')}
                  </dd>
                </div>
              </dl>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#6B6A61]">
                Evidenced in
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2.5">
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
                      className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded border border-[#D4CEC0] bg-[#FAF8F3] px-3 py-1.5 text-xs font-medium text-[#171815] transition-colors duration-150 hover:border-[#D96B27] hover:text-[#9E4712]"
                    >
                      <span>{meta.name}</span>
                      <span className="font-mono text-[10px] text-[#6B6A61]">{meta.kind}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
