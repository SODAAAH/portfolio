import { ArrowDownRight, FileText } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { HeroWorkbenchPlate } from '../visuals/HeroWorkbenchPlate';

interface HeroSectionProps {
  motionReduced: boolean;
  onNavigateSection: (sectionId: string) => void;
}

export function HeroSection({ motionReduced, onNavigateSection }: HeroSectionProps) {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="editorial-grid-paper border-b border-[#D4CEC0] bg-[#F5F2EB] pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 px-4 sm:px-6 lg:grid-cols-[1.2fr_0.95fr] lg:gap-14 lg:px-8">
        <div className="space-y-6 pt-2">
          <div className="space-y-1 text-xs font-medium text-[#52524B]">
            <p className="font-mono text-[#9E4712]">{PROFILE.name}</p>
            <p>{PROFILE.roleLine}</p>
          </div>

          <div className="space-y-4">
            <h1
              id="hero-heading"
              className="font-display text-4xl font-semibold leading-[1.05] tracking-[-0.028em] text-[#171815] text-balance sm:text-5xl lg:text-[4rem]"
            >
              {PROFILE.heroHeadline}
            </h1>

            <p className="max-w-[58ch] text-base leading-[1.65] text-[#52524B] sm:text-lg">
              {PROFILE.heroIntro}
            </p>
          </div>

          <ul
            aria-label="Core career positioning"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-[#D4CEC0] py-3 font-mono text-xs text-[#171815]"
          >
            {PROFILE.focusPillars.map((pillar, idx) => (
              <li key={pillar} className="inline-flex items-center gap-2">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    idx === 0 ? 'bg-[#D96B27]' : idx === 1 ? 'bg-[#15803D]' : 'bg-[#6B6A61]'
                  }`}
                  aria-hidden="true"
                />
                <span>{pillar}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('projects');
              }}
              className="inline-flex min-h-11 items-center gap-2 rounded bg-[#D96B27] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#BF581A]"
            >
              <span>View Projects</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              download="JM-AQUINO-Resume.pdf"
              className="inline-flex min-h-11 items-center gap-2 rounded border border-[#171815] bg-[#FAF8F3] px-4 py-2.5 text-sm font-semibold text-[#171815] transition-colors duration-150 hover:border-[#D96B27] hover:text-[#9E4712]"
            >
              <FileText className="h-4 w-4 text-[#D96B27]" aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('contact');
              }}
              className="inline-flex min-h-11 items-center gap-1.5 px-1 text-sm font-medium text-[#171815] underline decoration-[#171815]/45 underline-offset-4 transition-colors duration-150 hover:text-[#9E4712] hover:decoration-[#D96B27]"
            >
              <span>Contact Me</span>
            </a>
          </div>

          <dl className="grid grid-cols-2 gap-6 border-t border-[#D4CEC0] pt-6 sm:grid-cols-3">
            <div>
              <dt className="font-mono text-[11px] text-[#6B6A61]">CANDIDATE</dt>
              <dd className="mt-1 text-sm font-medium text-[#171815]">
                {PROFILE.displayName} <span className="font-mono text-xs text-[#6B6A61]">({PROFILE.handle})</span>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] text-[#6B6A61]">ACADEMICS</dt>
              <dd className="mt-1 text-sm font-medium text-[#171815]">{PROFILE.university}</dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="font-mono text-[11px] text-[#6B6A61]">BASED IN</dt>
              <dd className="mt-1 text-sm font-medium text-[#171815]">{PROFILE.location}</dd>
            </div>
          </dl>
        </div>

        <HeroWorkbenchPlate
          motionReduced={motionReduced}
          onNavigateSection={onNavigateSection}
        />
      </div>
    </section>
  );
}
