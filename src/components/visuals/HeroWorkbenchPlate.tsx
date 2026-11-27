import { ArrowDown, ArrowRight, Layers, Smartphone } from 'lucide-react';
import { PortraitFrame } from './PortraitFrame';

interface HeroWorkbenchPlateProps {
  motionReduced: boolean;
  onNavigateSection: (sectionId: string) => void;
}

export function HeroWorkbenchPlate({
  motionReduced,
  onNavigateSection
}: HeroWorkbenchPlateProps) {
  return (
    <div className="rounded-md border border-[#D4CEC0] bg-[#FAF8F3] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D4CEC0] pb-3 text-xs text-[#52524B]">
        <span className="inline-flex items-center gap-2 font-medium text-[#171815]">
          <Smartphone className="h-3.5 w-3.5 shrink-0 text-[#D96B27]" aria-hidden="true" />
          <span>Field Note · Origin to Systems</span>
        </span>
        <span className="font-mono text-[11px] tabular-nums text-[#6B6A61]">2016 → 2026</span>
      </div>

      <div className="mt-5 grid grid-cols-1 items-start gap-5 sm:grid-cols-[1fr_auto]">
        <div className="space-y-3">
          <div className="rounded border border-[#2E302B] bg-[#121311] p-4 text-[#F5F2EB]">
            <div className="flex items-center justify-between gap-3 border-b border-[#2E302B] pb-2 font-mono text-[10px] text-[#B8B3A6]">
              <span>HANDHELD LOG</span>
              <span className="shrink-0 text-[#EB8647]">APK</span>
            </div>
            <div className="mt-3 rounded border border-[#2E302B] bg-[#1C1D1A] p-3">
              <p className="font-mono text-xs font-medium text-[#EB8647]">Parsing Error</p>
              <p className="mt-1 text-xs leading-relaxed text-[#B8B3A6]">
                There was a problem parsing the package.
              </p>
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-[#B8B3A6]">
              <span>Retry · Inspect · Test</span>
              <span className="shrink-0 text-[#4ADE80]">Resolved</span>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-[#52524B]">
            From troubleshooting failed Android installs to shipping full-stack web, energy, and
            mobile software.
          </p>
        </div>

        <div className="flex justify-center sm:justify-end">
          <PortraitFrame />
        </div>
      </div>

      <div className="mt-5 space-y-2.5 border-t border-[#D4CEC0] pt-4">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 text-xs font-medium text-[#52524B]">
            <Layers className="h-3.5 w-3.5 shrink-0 text-[#9E4712]" aria-hidden="true" />
            <span>What that curiosity grew into</span>
          </span>
          <ArrowDown className="h-3.5 w-3.5 text-[#D96B27]" aria-hidden="true" />
        </div>

        <div className="divide-y divide-[#D4CEC0] border-y border-[#D4CEC0]">
          <button
            type="button"
            onClick={() => onNavigateSection('project-mababanaba-waters')}
            className={`group flex w-full cursor-pointer items-center justify-between gap-3 py-2.5 text-left ${
              motionReduced ? '' : 'transition-colors duration-150'
            }`}
          >
            <div className="min-w-0">
              <div className="text-sm font-semibold text-[#171815] group-hover:text-[#9E4712]">
                Mababanaba Waters
              </div>
              <div className="truncate font-mono text-[11px] text-[#6B6A61]">
                Multi-tenant PWA · PHP 8 &amp; MySQL
              </div>
            </div>
            <ArrowRight
              className="h-3.5 w-3.5 shrink-0 text-[#6B6A61] group-hover:text-[#D96B27]"
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() => onNavigateSection('project-solarscope')}
            className={`group flex w-full cursor-pointer items-center justify-between gap-3 py-2.5 text-left ${
              motionReduced ? '' : 'transition-colors duration-150'
            }`}
          >
            <div className="min-w-0">
              <div className="text-sm font-semibold text-[#171815] group-hover:text-[#9E4712]">
                SolarScope
              </div>
              <div className="truncate font-mono text-[11px] text-[#6B6A61]">
                FastAPI · React 19 · Energy Telemetry
              </div>
            </div>
            <ArrowRight
              className="h-3.5 w-3.5 shrink-0 text-[#6B6A61] group-hover:text-[#D96B27]"
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() => onNavigateSection('project-baonplan')}
            className={`group flex w-full cursor-pointer items-center justify-between gap-3 py-2.5 text-left ${
              motionReduced ? '' : 'transition-colors duration-150'
            }`}
          >
            <div className="min-w-0">
              <div className="text-sm font-semibold text-[#171815] group-hover:text-[#9E4712]">
                BaonPlan
              </div>
              <div className="truncate font-mono text-[11px] text-[#6B6A61]">
                Kotlin · Jetpack Compose · Offline OCR
              </div>
            </div>
            <ArrowRight
              className="h-3.5 w-3.5 shrink-0 text-[#6B6A61] group-hover:text-[#D96B27]"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </div>
  );
}
