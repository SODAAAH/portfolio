import { ArrowDownRight, Compass, Terminal } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { NetworkUniverse } from '../visuals/NetworkUniverse';

interface HeroSectionProps {
  motionReduced: boolean;
  onNavigateSection: (sectionId: string) => void;
  onOpenOs: () => void;
}

export function HeroSection({ motionReduced, onNavigateSection, onOpenOs }: HeroSectionProps) {
  return (
    <section
      id="universe-hero"
      aria-labelledby="hero-heading"
      className="universe-grid radial-backdrop relative border-b border-slate-800/80 pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:px-8">
        <div className="space-y-7">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-[#9FB0CA]">
            <span className="text-[#60A5FA]">{PROFILE.handle}</span>
            <span aria-hidden="true" className="text-slate-600">
              ·
            </span>
            <span>{PROFILE.location}</span>
            <span aria-hidden="true" className="text-slate-600">
              ·
            </span>
            <span>{PROFILE.university}</span>
          </div>

          <div className="space-y-4">
            <h1
              id="hero-heading"
              className="font-display text-5xl font-bold tracking-tight text-[#E8EEF7] sm:text-6xl lg:text-7xl"
            >
              {PROFILE.displayName}
            </h1>
            <p className="font-display text-2xl font-medium tracking-tight text-[#60A5FA] sm:text-3xl">
              "{PROFILE.tagline}"
            </p>
          </div>

          <p className="max-w-prose text-base leading-relaxed text-[#E8EEF7]/90 sm:text-lg">
            {PROFILE.heroIntro}
          </p>

          <p className="font-mono text-xs tracking-wide text-[#9FB0CA] sm:text-sm">
            {PROFILE.roleLine}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => onNavigateSection('universe')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#3B82F6] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#2563EB]"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>Enter Exploration Universe</span>
            </button>

            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('projects');
              }}
              className="inline-flex items-center gap-1.5 rounded-md px-2 py-2 text-sm font-medium text-[#E8EEF7] underline decoration-slate-600 underline-offset-4 transition-colors duration-150 hover:text-[#60A5FA] hover:decoration-[#60A5FA]"
            >
              <span>Inspect Selected Projects</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onOpenOs}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-slate-700/90 bg-[#0B1120] px-3.5 py-2 font-mono text-xs text-[#9FB0CA] transition-colors duration-150 hover:border-slate-500 hover:text-[#E8EEF7]"
            >
              <Terminal className="h-3.5 w-3.5 text-[#8B7CF6]" aria-hidden="true" />
              <span>Launch JM.OS</span>
            </button>
          </div>
        </div>

        <NetworkUniverse motionReduced={motionReduced} onNavigateSection={onNavigateSection} />
      </div>
    </section>
  );
}
