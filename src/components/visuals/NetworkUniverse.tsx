import { ArrowUpRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { HERO_NODES, HeroNode } from '../../data/universe';

interface NetworkUniverseProps {
  motionReduced: boolean;
  onNavigateSection: (sectionId: string) => void;
}

export function NetworkUniverse({ motionReduced, onNavigateSection }: NetworkUniverseProps) {
  const [activeNodeId, setActiveNodeId] = useState<string>(HERO_NODES[0].id);
  const [isPaused, setIsPaused] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const activeNode: HeroNode =
    HERO_NODES.find((node) => node.id === activeNodeId) ?? HERO_NODES[0];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }

    let animationFrameId = 0;
    let phase = 0;

    const renderFrame = () => {
      const rect = canvas.getBoundingClientRect();
      const size = Math.max(280, Math.min(rect.width, 460));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.floor(size * dpr) || canvas.height !== Math.floor(size * dpr)) {
        canvas.width = Math.floor(size * dpr);
        canvas.height = Math.floor(size * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, size, size);

      const cx = size / 2;
      const cy = size / 2;
      const outerR = size * 0.39;
      const innerR = size * 0.25;

      ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(59, 130, 246, 0.22)';
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = 'rgba(139, 124, 246, 0.14)';
      ctx.beginPath();
      ctx.arc(cx, cy, size * 0.12, 0, Math.PI * 2);
      ctx.stroke();

      const points = HERO_NODES.map((node) => {
        const radius = node.ring === 'outer' ? outerR : innerR;
        const rad = (node.angleDeg * Math.PI) / 180;
        return {
          id: node.id,
          x: cx + Math.cos(rad) * radius,
          y: cy + Math.sin(rad) * radius
        };
      });

      points.forEach((pt, index) => {
        const next = points[(index + 1) % points.length];
        const isLinked = pt.id === activeNode.id || next.id === activeNode.id;

        ctx.strokeStyle = isLinked ? 'rgba(96, 165, 250, 0.48)' : 'rgba(148, 163, 184, 0.14)';
        ctx.lineWidth = isLinked ? 1.5 : 1;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(pt.x, pt.y);
        ctx.stroke();

        ctx.strokeStyle = isLinked ? 'rgba(139, 124, 246, 0.38)' : 'rgba(148, 163, 184, 0.1)';
        ctx.beginPath();
        ctx.moveTo(pt.x, pt.y);
        ctx.lineTo(next.x, next.y);
        ctx.stroke();

        if (!motionReduced && !isPaused) {
          const t = ((phase * 0.008 + index * 0.2) % 1 + 1) % 1;
          const px = cx + (pt.x - cx) * t;
          const py = cy + (pt.y - cy) * t;
          ctx.fillStyle = pt.id === activeNode.id ? '#60A5FA' : 'rgba(139, 124, 246, 0.65)';
          ctx.beginPath();
          ctx.arc(px, py, pt.id === activeNode.id ? 2.4 : 1.6, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      ctx.fillStyle = '#0B1120';
      ctx.strokeStyle = '#3B82F6';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#E8EEF7';
      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('JM.OS', cx, cy);

      ctx.restore();

      if (!motionReduced && !isPaused) {
        phase += 1;
        animationFrameId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();
    const handleResize = () => renderFrame();
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [activeNode.id, isPaused, motionReduced]);

  return (
    <div
      className="rounded-xl border border-slate-800/90 bg-[#0B1120]/90 p-5 sm:p-6"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#60A5FA]">
            Interactive Topology
          </span>
          <p className="mt-0.5 text-xs text-[#9FB0CA]">Select a node to inspect a path</p>
        </div>
        <span className="rounded border border-slate-700/80 bg-[#060913] px-2 py-0.5 font-mono text-[11px] text-[#9FB0CA]">
          {activeNode.code}
        </span>
      </div>

      <div className="relative mx-auto my-4 aspect-square w-full max-w-[340px] sm:max-w-[380px]">
        <canvas ref={canvasRef} className="h-full w-full" aria-hidden="true" />

        {HERO_NODES.map((node) => {
          const radiusPct = node.ring === 'outer' ? 39 : 25;
          const rad = (node.angleDeg * Math.PI) / 180;
          const leftPct = 50 + Math.cos(rad) * radiusPct;
          const topPct = 50 + Math.sin(rad) * radiusPct;
          const isSelected = node.id === activeNode.id;

          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setActiveNodeId(node.id)}
              onFocus={() => setActiveNodeId(node.id)}
              aria-pressed={isSelected}
              style={{
                left: `${leftPct}%`,
                top: `${topPct}%`
              }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-md border px-2.5 py-1 text-xs font-medium transition-colors duration-150 ${
                isSelected
                  ? 'z-10 border-[#60A5FA] bg-[#17223B] text-white shadow-md'
                  : 'border-slate-700/90 bg-[#060913]/95 text-[#E8EEF7] hover:border-[#3B82F6] hover:bg-[#111A2E]'
              }`}
            >
              {node.label}
            </button>
          );
        })}
      </div>

      <div className="rounded-lg border border-slate-800 bg-[#060913] p-4" aria-live="polite">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs text-[#60A5FA]">
            {activeNode.label.toUpperCase()} // {activeNode.metricLabel}
          </span>
          <button
            type="button"
            onClick={() => onNavigateSection(activeNode.targetSection.replace('#', ''))}
            className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[#E8EEF7] underline decoration-slate-600 underline-offset-4 transition-colors duration-150 hover:text-[#60A5FA] hover:decoration-[#60A5FA]"
          >
            <span>Open section</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
        <h2 className="mt-2 font-display text-base font-semibold text-[#E8EEF7]">
          {activeNode.headline}
        </h2>
        <p className="mt-1 text-sm leading-relaxed text-[#9FB0CA]">{activeNode.description}</p>
      </div>
    </div>
  );
}
