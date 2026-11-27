import { Lock, ScanText, ShieldCheck, Smartphone } from 'lucide-react';
import { useState } from 'react';
import { FlagshipProject } from '../../data/projects';

interface ProjectVisualFrameProps {
  project: FlagshipProject;
  darkSurface?: boolean;
}

export function ProjectVisualFrame({ project, darkSurface = false }: ProjectVisualFrameProps) {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  if (project.visualKind === 'gallery' && project.gallery && project.gallery.length > 0) {
    const activeSlide = project.gallery[activeSlideIndex] ?? project.gallery[0];

    return (
      <figure className="overflow-hidden rounded-md border border-[#D4CEC0] bg-[#FAF8F3]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D4CEC0] bg-[#EAE5DA] px-4 py-2.5">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#52524B]">
            <Smartphone className="h-3.5 w-3.5 text-[#D96B27]" aria-hidden="true" />
            <span>{project.name} · Android Capture</span>
          </span>

          <div role="tablist" aria-label={`${project.name} screenshots`} className="flex items-center gap-1">
            {project.gallery.map((item, idx) => {
              const isSelected = idx === activeSlideIndex;
              return (
                <button
                  key={item.label}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveSlideIndex(idx)}
                  className={`cursor-pointer rounded px-2.5 py-1 font-mono text-[11px] transition-colors duration-150 ${
                    isSelected
                      ? 'bg-[#171815] text-[#F5F2EB]'
                      : 'text-[#52524B] hover:bg-[#FAF8F3] hover:text-[#171815]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex justify-center bg-[#EAE5DA] px-6 py-6 sm:py-8">
          <div className="w-full max-w-[270px] overflow-hidden rounded-2xl border-4 border-[#171815] bg-[#121311] shadow-md sm:max-w-[290px]">
            <img
              src={activeSlide.src}
              alt={activeSlide.alt}
              width={activeSlide.width}
              height={activeSlide.height}
              loading="lazy"
              className="h-auto w-full object-cover"
            />
          </div>
        </div>

        <figcaption className="border-t border-[#D4CEC0] bg-[#F5F2EB] px-4 py-2.5 font-mono text-[11px] leading-relaxed text-[#52524B]">
          {project.visualCaption}
        </figcaption>
      </figure>
    );
  }

  if (project.visualKind === 'screenshot' && project.screenshotPath) {
    const cleanHost = project.liveUrl?.replace(/^https?:\/\//, '').replace(/\/$/, '') ?? '';
    const isPortrait =
      project.screenshotWidth !== undefined &&
      project.screenshotHeight !== undefined &&
      project.screenshotWidth < project.screenshotHeight;

    return (
      <figure
        className={`overflow-hidden rounded-md border ${
          darkSurface
            ? 'border-[#2E302B] bg-[#1C1D1A]'
            : 'border-[#D4CEC0] bg-[#F5F2EB]'
        }`}
      >
        <div
          className={`flex items-center justify-between border-b px-4 py-2.5 ${
            darkSurface ? 'border-[#2E302B] bg-[#121311]' : 'border-[#D4CEC0] bg-[#EAE5DA]'
          }`}
        >
          <span
            className={`truncate font-mono text-[11px] ${
              darkSurface ? 'text-[#B8B3A6]' : 'text-[#52524B]'
            }`}
          >
            {cleanHost}
          </span>
          <span
            className={`shrink-0 font-mono text-[10px] ${
              darkSurface ? 'text-[#4ADE80]' : 'text-[#15803D]'
            }`}
          >
            {isPortrait ? 'MOBILE CAPTURE' : 'LIVE CAPTURE'}
          </span>
        </div>

        {isPortrait ? (
          <div className={`flex justify-center px-6 py-6 sm:py-8 ${darkSurface ? 'bg-[#1C1D1A]' : 'bg-[#EAE5DA]'}`}>
            <div className="w-full max-w-[270px] overflow-hidden rounded-2xl border-4 border-[#171815] bg-[#121311] shadow-md sm:max-w-[290px]">
              <img
                src={project.screenshotPath}
                alt={project.screenshotAlt ?? `${project.name} live interface`}
                width={project.screenshotWidth}
                height={project.screenshotHeight}
                loading="lazy"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        ) : (
          <div className="overflow-hidden">
            <img
              src={project.screenshotPath}
              alt={project.screenshotAlt ?? `${project.name} live interface`}
              width={project.screenshotWidth}
              height={project.screenshotHeight}
              loading="lazy"
              className="h-auto w-full object-cover"
            />
          </div>
        )}

        <figcaption
          className={`border-t px-4 py-2.5 font-mono text-[11px] leading-relaxed ${
            darkSurface
              ? 'border-[#2E302B] bg-[#121311] text-[#B8B3A6]'
              : 'border-[#D4CEC0] bg-[#FAF8F3] text-[#52524B]'
          }`}
        >
          {project.visualCaption}
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="overflow-hidden rounded-md border border-[#D4CEC0] bg-[#FAF8F3]">
      <div className="flex items-center justify-between border-b border-[#D4CEC0] bg-[#EAE5DA] px-4 py-2.5">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#52524B]">
          <Smartphone className="h-3.5 w-3.5 text-[#D96B27]" aria-hidden="true" />
          <span>BaonPlan · Native Android</span>
        </span>
        <span className="font-mono text-[10px] text-[#9E4712]">CONCEPTUAL ILLUSTRATION</span>
      </div>

      <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-[0.95fr_1.05fr] sm:items-center sm:p-6">
        <div className="rounded-lg border-2 border-[#171815] bg-[#121311] p-4 text-[#F5F2EB]">
          <div className="flex items-center justify-between border-b border-[#2E302B] pb-2 font-mono text-[10px] text-[#B8B3A6]">
            <span>MATERIAL 3 · OFFLINE</span>
            <Lock className="h-3 w-3 text-[#4ADE80]" aria-hidden="true" />
          </div>
          <div className="mt-4 space-y-3">
            <div>
              <p className="font-mono text-[10px] text-[#B8B3A6]">INTEGER LEDGER</p>
              <p className="mt-0.5 font-display text-2xl font-semibold tabular-nums text-[#F5F2EB]">
                Zero Centavo Drift
              </p>
            </div>
            <div className="space-y-2 border-t border-[#2E302B] pt-3 font-mono text-[11px]">
              <div className="flex items-center justify-between">
                <span className="text-[#B8B3A6]">Persistence</span>
                <span className="text-[#F5F2EB]">Room SQLite</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#B8B3A6]">Network</span>
                <span className="text-[#4ADE80]">Offline-First</span>
              </div>
            </div>
          </div>
        </div>

        <div className="divide-y divide-[#D4CEC0] border-y border-[#D4CEC0]">
          <div className="flex items-start gap-3 py-3">
            <ScanText className="mt-0.5 h-4 w-4 shrink-0 text-[#D96B27]" aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold text-[#171815]">On-Device ML Kit OCR</p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#52524B]">
                Extracts loan dates and amounts locally from screenshots.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 py-3">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold text-[#171815]">EXIF Scrubbing &amp; Biometrics</p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#52524B]">
                Strips photo metadata and gates access with device biometrics.
              </p>
            </div>
          </div>
        </div>
      </div>

      <figcaption className="border-t border-[#D4CEC0] bg-[#F5F2EB] px-4 py-2.5 font-mono text-[11px] leading-relaxed text-[#52524B]">
        {project.visualCaption}
      </figcaption>
    </figure>
  );
}
