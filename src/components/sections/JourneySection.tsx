import { ChevronLeft, ChevronRight } from 'lucide-react';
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
      className="bg-[#121311] py-24 text-[#F5F2EB] sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#2E302B] pb-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#EB8647]">Chronicle · 01 to 06</p>
            <h2
              id="journey-heading"
              className="mt-2 font-display text-3xl font-semibold leading-[1.12] tracking-[-0.022em] text-[#F5F2EB] text-balance sm:text-5xl"
            >
              From APK parsing errors to complete systems
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous journey chapter"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded border border-[#2E302B] bg-[#1C1D1A] text-[#F5F2EB] transition-colors duration-150 hover:border-[#D96B27] hover:text-[#EB8647]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="font-mono text-xs tabular-nums text-[#B8B3A6]">
              {current.index} / 0{JOURNEY_MILESTONES.length}
            </span>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next journey chapter"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded border border-[#2E302B] bg-[#1C1D1A] text-[#F5F2EB] transition-colors duration-150 hover:border-[#D96B27] hover:text-[#EB8647]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[19rem_1fr] lg:gap-14">
          <nav
            aria-label="Journey milestone chapters"
            className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-0 lg:divide-y lg:divide-[#2E302B] lg:overflow-visible lg:border-y lg:border-[#2E302B] lg:pb-0"
          >
            {JOURNEY_MILESTONES.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-current={isSelected ? 'step' : undefined}
                  className={`flex shrink-0 cursor-pointer items-baseline justify-between gap-4 border px-3.5 py-2.5 text-left transition-colors duration-150 lg:w-full lg:border-0 lg:px-2 lg:py-4 ${
                    isSelected
                      ? 'rounded border-[#D96B27] bg-[#1C1D1A] text-[#F5F2EB] lg:rounded-none lg:border-l-2 lg:border-[#D96B27] lg:pl-4'
                      : 'rounded border-[#2E302B] bg-transparent text-[#B8B3A6] hover:text-[#F5F2EB] lg:rounded-none'
                  }`}
                >
                  <div className="flex items-baseline gap-3">
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        isSelected ? 'text-[#EB8647]' : 'text-[#6B6A61]'
                      }`}
                    >
                      {item.index}
                    </span>
                    <span className="text-sm font-medium">{item.era}</span>
                  </div>
                </button>
              );
            })}
          </nav>

          <article aria-live="polite" className="space-y-8">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#B8B3A6]">
                <span className="text-[#EB8647]">CHAPTER {current.index}</span>
                <span aria-hidden="true" className="text-[#2E302B]">
                  /
                </span>
                <span>{current.setting}</span>
              </div>

              <h3 className="font-display text-2xl font-medium leading-[1.18] text-[#F5F2EB] text-balance sm:text-4xl">
                {current.title}
              </h3>

              <p className="max-w-[62ch] text-base leading-[1.7] text-[#F5F2EB]/90 sm:text-lg">
                {current.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 border-t border-[#2E302B] pt-6 sm:grid-cols-2">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#EB8647]">
                  Turning Point
                </p>
                <p className="mt-2 font-display text-lg italic leading-relaxed text-[#F5F2EB]">
                  {current.turningPoint}
                </p>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#B8B3A6]">
                  Anchors & Context
                </p>
                <p className="mt-2 font-mono text-xs leading-relaxed text-[#B8B3A6]">
                  {current.artifacts.join(' · ')}
                </p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
