import { ChevronLeft, ChevronRight, GitCommitHorizontal } from 'lucide-react';
import { useState } from 'react';
import { JOURNEY_MILESTONES } from '../../data/journey';

export function JourneySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = JOURNEY_MILESTONES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + JOURNEY_MILESTONES.length) % JOURNEY_MILESTONES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % JOURNEY_MILESTONES.length);
  };

  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="border-y border-slate-800/80 bg-[#080E1C] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-[#60A5FA]">
              JM.OS // TIMELINE
            </span>
            <h2
              id="journey-heading"
              className="mt-1 font-display text-3xl font-bold tracking-tight text-[#E8EEF7] sm:text-4xl"
            >
              From APK parsing errors to full systems
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous journey milestone"
              className="inline-flex cursor-pointer items-center justify-center rounded-md border border-slate-700 bg-[#0B1120] p-2 text-[#E8EEF7] transition-colors duration-150 hover:border-[#3B82F6] hover:bg-[#111A2E]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="font-mono text-xs text-[#9FB0CA]">
              {current.index} / 0{JOURNEY_MILESTONES.length}
            </span>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next journey milestone"
              className="inline-flex cursor-pointer items-center justify-center rounded-md border border-slate-700 bg-[#0B1120] p-2 text-[#E8EEF7] transition-colors duration-150 hover:border-[#3B82F6] hover:bg-[#111A2E]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <nav
          aria-label="Journey milestone chapters"
          className="mt-10 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6"
        >
          {JOURNEY_MILESTONES.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-current={isSelected ? 'step' : undefined}
                className={`cursor-pointer rounded-lg border px-3 py-3 text-left transition-colors duration-150 ${
                  isSelected
                    ? 'border-[#3B82F6] bg-[#111A2E] text-[#E8EEF7]'
                    : 'border-slate-800/90 bg-[#0B1120]/70 text-[#9FB0CA] hover:border-slate-700 hover:text-[#E8EEF7]'
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className={isSelected ? 'text-[#60A5FA]' : 'text-[#6F82A1]'}>
                    {item.index}
                  </span>
                  <GitCommitHorizontal
                    className={`h-3.5 w-3.5 ${isSelected ? 'text-[#60A5FA]' : 'text-slate-700'}`}
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-1.5 text-sm font-medium">{item.era}</div>
              </button>
            );
          })}
        </nav>

        <article
          aria-live="polite"
          className="mt-6 grid grid-cols-1 gap-8 rounded-xl border border-slate-800 bg-[#0B1120] p-6 sm:p-8 lg:grid-cols-[1.35fr_0.65fr]"
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#9FB0CA]">
              <span className="rounded bg-[#17223B] px-2 py-0.5 text-[#60A5FA]">
                CHAPTER {current.index}
              </span>
              <span>{current.setting}</span>
            </div>

            <h3 className="font-display text-2xl font-bold text-[#E8EEF7] sm:text-3xl">
              {current.title}
            </h3>

            <p className="max-w-prose text-base leading-relaxed text-[#E8EEF7]/90">
              {current.summary}
            </p>
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-lg border border-slate-800/90 bg-[#060913] p-5">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#8B7CF6]">
                Turning Point
              </span>
              <p className="mt-2 text-sm leading-relaxed text-[#E8EEF7]">{current.turningPoint}</p>
            </div>

            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#9FB0CA]">
                Artifacts & Anchors
              </span>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {current.artifacts.map((artifact) => (
                  <li
                    key={artifact}
                    className="rounded-md border border-slate-800 bg-[#0B1120] px-2.5 py-1 font-mono text-xs text-[#9FB0CA]"
                  >
                    {artifact}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
