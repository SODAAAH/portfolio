interface ProjectDiagramProps {
  type: 'waters' | 'solar' | 'baon';
  caption: string;
}

export function ProjectDiagram({ type, caption }: ProjectDiagramProps) {
  return (
    <figure className="overflow-hidden rounded-lg border border-slate-800 bg-[#060913]">
      <div className="flex items-center justify-between border-b border-slate-800/80 bg-[#0B1120] px-3.5 py-2">
        <span className="font-mono text-[11px] uppercase tracking-wider text-[#9FB0CA]">
          Architecture Schematic
        </span>
        <span className="font-mono text-[11px] text-[#6F82A1]">SVG Blueprint</span>
      </div>
      <div className="p-4 sm:p-5">
        {type === 'waters' && <WatersBlueprint />}
        {type === 'solar' && <SolarBlueprint />}
        {type === 'baon' && <BaonBlueprint />}
      </div>
      <figcaption className="border-t border-slate-800/80 bg-[#0B1120]/70 px-3.5 py-2 font-mono text-[11px] text-[#9FB0CA]">
        {caption}
      </figcaption>
    </figure>
  );
}

function WatersBlueprint() {
  return (
    <svg
      viewBox="0 0 560 220"
      className="h-auto w-full"
      role="img"
      aria-label="Conceptual system topology for Mababanaba Waters showing PWA clients connecting to PHP 8 and PDO backend, MySQL database, Semaphore SMS, and VAPID Web Push"
    >
      <rect x="14" y="24" width="136" height="58" rx="8" fill="#0B1120" stroke="#3B82F6" strokeOpacity="0.6" />
      <text x="82" y="48" textAnchor="middle" fill="#E8EEF7" fontSize="12" fontWeight="600" fontFamily="DM Sans, sans-serif">
        Multi-Tenant PWA
      </text>
      <text x="82" y="66" textAnchor="middle" fill="#9FB0CA" fontSize="10" fontFamily="JetBrains Mono, monospace">
        Customer · Rider · Admin
      </text>

      <rect x="14" y="128" width="136" height="58" rx="8" fill="#0B1120" stroke="#334155" />
      <text x="82" y="152" textAnchor="middle" fill="#E8EEF7" fontSize="12" fontWeight="600" fontFamily="DM Sans, sans-serif">
        Service Worker
      </text>
      <text x="82" y="170" textAnchor="middle" fill="#9FB0CA" fontSize="10" fontFamily="JetBrains Mono, monospace">
        Offline Cache + Push
      </text>

      <rect x="208" y="64" width="144" height="84" rx="8" fill="#111A2E" stroke="#60A5FA" strokeWidth="1.5" />
      <text x="280" y="94" textAnchor="middle" fill="#60A5FA" fontSize="11" fontFamily="JetBrains Mono, monospace">
        CORE ENGINE
      </text>
      <text x="280" y="114" textAnchor="middle" fill="#E8EEF7" fontSize="13" fontWeight="600" fontFamily="DM Sans, sans-serif">
        PHP 8 + PDO API
      </text>
      <text x="280" y="132" textAnchor="middle" fill="#9FB0CA" fontSize="10" fontFamily="JetBrains Mono, monospace">
        RBAC · Cron · Migrations
      </text>

      <rect x="410" y="16" width="136" height="52" rx="8" fill="#0B1120" stroke="#34D399" strokeOpacity="0.55" />
      <text x="478" y="38" textAnchor="middle" fill="#E8EEF7" fontSize="12" fontWeight="600" fontFamily="DM Sans, sans-serif">
        MySQL / MariaDB
      </text>
      <text x="478" y="55" textAnchor="middle" fill="#9FB0CA" fontSize="10" fontFamily="JetBrains Mono, monospace">
        Orders · Stock · Points
      </text>

      <rect x="410" y="84" width="136" height="52" rx="8" fill="#0B1120" stroke="#8B7CF6" strokeOpacity="0.55" />
      <text x="478" y="106" textAnchor="middle" fill="#E8EEF7" fontSize="12" fontWeight="600" fontFamily="DM Sans, sans-serif">
        Semaphore & VAPID
      </text>
      <text x="478" y="123" textAnchor="middle" fill="#9FB0CA" fontSize="10" fontFamily="JetBrains Mono, monospace">
        SMS OTP + Web Push
      </text>

      <rect x="410" y="152" width="136" height="52" rx="8" fill="#0B1120" stroke="#334155" />
      <text x="478" y="174" textAnchor="middle" fill="#E8EEF7" fontSize="12" fontWeight="600" fontFamily="DM Sans, sans-serif">
        QR Payment Proof
      </text>
      <text x="478" y="191" textAnchor="middle" fill="#9FB0CA" fontSize="10" fontFamily="JetBrains Mono, monospace">
        GCash / Maya Tracking
      </text>

      <path d="M150 53 H179 V95 H208" fill="none" stroke="#3B82F6" strokeWidth="1.5" />
      <path d="M150 157 H179 V120 H208" fill="none" stroke="#64748B" strokeWidth="1.5" strokeDasharray="4 4" />
      <path d="M352 90 H381 V42 H410" fill="none" stroke="#34D399" strokeWidth="1.5" />
      <path d="M352 108 H410" fill="none" stroke="#8B7CF6" strokeWidth="1.5" />
      <path d="M352 126 H381 V178 H410" fill="none" stroke="#64748B" strokeWidth="1.5" />
    </svg>
  );
}

function SolarBlueprint() {
  return (
    <svg
      viewBox="0 0 560 220"
      className="h-auto w-full"
      role="img"
      aria-label="Conceptual data flow for SolarScope showing Deye Cloud and CSV/Excel ingestion into Pandas and FastAPI trapezoidal integration, then ECharts and PDF reporting"
    >
      <rect x="14" y="34" width="140" height="58" rx="8" fill="#0B1120" stroke="#3B82F6" strokeOpacity="0.6" />
      <text x="84" y="58" textAnchor="middle" fill="#E8EEF7" fontSize="12" fontWeight="600" fontFamily="DM Sans, sans-serif">
        Telemetry Sources
      </text>
      <text x="84" y="76" textAnchor="middle" fill="#9FB0CA" fontSize="10" fontFamily="JetBrains Mono, monospace">
        Deye Cloud · CSV / XLSX
      </text>

      <rect x="14" y="128" width="140" height="54" rx="8" fill="#0B1120" stroke="#334155" />
      <text x="84" y="151" textAnchor="middle" fill="#E8EEF7" fontSize="12" fontWeight="600" fontFamily="DM Sans, sans-serif">
        SHA-256 Guard
      </text>
      <text x="84" y="168" textAnchor="middle" fill="#9FB0CA" fontSize="10" fontFamily="JetBrains Mono, monospace">
        Deduplication + Blob
      </text>

      <rect x="206" y="42" width="154" height="136" rx="8" fill="#111A2E" stroke="#60A5FA" strokeWidth="1.5" />
      <text x="283" y="68" textAnchor="middle" fill="#60A5FA" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
        FASTAPI + PANDAS/NUMPY
      </text>
      <path
        d="M226 128 L248 112 L270 92 L294 86 L318 106 L340 128 Z"
        fill="#3B82F6"
        fillOpacity="0.18"
        stroke="#60A5FA"
        strokeWidth="1.5"
      />
      <text x="283" y="148" textAnchor="middle" fill="#E8EEF7" fontSize="11.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
        Trapezoidal Energy Math
      </text>
      <text x="283" y="165" textAnchor="middle" fill="#9FB0CA" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        Standby Loss · Tariff Sim
      </text>

      <rect x="410" y="34" width="136" height="60" rx="8" fill="#0B1120" stroke="#34D399" strokeOpacity="0.55" />
      <text x="478" y="59" textAnchor="middle" fill="#E8EEF7" fontSize="12" fontWeight="600" fontFamily="DM Sans, sans-serif">
        React 19 + ECharts
      </text>
      <text x="478" y="77" textAnchor="middle" fill="#9FB0CA" fontSize="10" fontFamily="JetBrains Mono, monospace">
        Generation · Battery · Grid
      </text>

      <rect x="410" y="124" width="136" height="60" rx="8" fill="#0B1120" stroke="#8B7CF6" strokeOpacity="0.55" />
      <text x="478" y="149" textAnchor="middle" fill="#E8EEF7" fontSize="12" fontWeight="600" fontFamily="DM Sans, sans-serif">
        Upgrade & PDF Lab
      </text>
      <text x="478" y="167" textAnchor="middle" fill="#9FB0CA" fontSize="10" fontFamily="JetBrains Mono, monospace">
        TEI Cost · ReportLab PDF
      </text>

      <path d="M154 63 H180 V88 H206" fill="none" stroke="#3B82F6" strokeWidth="1.5" />
      <path d="M154 155 H180 V132 H206" fill="none" stroke="#64748B" strokeWidth="1.5" />
      <path d="M360 88 H385 V64 H410" fill="none" stroke="#34D399" strokeWidth="1.5" />
      <path d="M360 132 H385 V154 H410" fill="none" stroke="#8B7CF6" strokeWidth="1.5" />
    </svg>
  );
}

function BaonBlueprint() {
  return (
    <svg
      viewBox="0 0 560 220"
      className="h-auto w-full"
      role="img"
      aria-label="Conceptual on-device architecture for BaonPlan showing ML Kit OCR and EXIF scrubbing feeding integer-centavo accounting and Room SQLite with biometric lock"
    >
      <rect x="16" y="28" width="144" height="62" rx="8" fill="#0B1120" stroke="#8B7CF6" strokeOpacity="0.6" />
      <text x="88" y="53" textAnchor="middle" fill="#E8EEF7" fontSize="12" fontWeight="600" fontFamily="DM Sans, sans-serif">
        Loan Screenshot Input
      </text>
      <text x="88" y="72" textAnchor="middle" fill="#9FB0CA" fontSize="10" fontFamily="JetBrains Mono, monospace">
        Google ML Kit On-Device OCR
      </text>

      <rect x="16" y="128" width="144" height="62" rx="8" fill="#0B1120" stroke="#34D399" strokeOpacity="0.55" />
      <text x="88" y="153" textAnchor="middle" fill="#E8EEF7" fontSize="12" fontWeight="600" fontFamily="DM Sans, sans-serif">
        EXIF Metadata Scrub
      </text>
      <text x="88" y="172" textAnchor="middle" fill="#9FB0CA" fontSize="10" fontFamily="JetBrains Mono, monospace">
        Local Privacy Sanitizer
      </text>

      <rect x="208" y="42" width="148" height="136" rx="8" fill="#111A2E" stroke="#60A5FA" strokeWidth="1.5" />
      <text x="282" y="70" textAnchor="middle" fill="#60A5FA" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
        KOTLIN + COMPOSE M3
      </text>
      <text x="282" y="100" textAnchor="middle" fill="#E8EEF7" fontSize="13" fontWeight="600" fontFamily="DM Sans, sans-serif">
        Centavo Ledger
      </text>
      <text x="282" y="120" textAnchor="middle" fill="#9FB0CA" fontSize="10" fontFamily="JetBrains Mono, monospace">
        Exact Integer Math (0 Drift)
      </text>
      <rect x="228" y="136" width="108" height="26" rx="5" fill="#060913" stroke="#334155" />
      <text x="282" y="153" textAnchor="middle" fill="#E8EEF7" fontSize="10" fontFamily="JetBrains Mono, monospace">
        Biometric App Lock
      </text>

      <rect x="404" y="28" width="140" height="62" rx="8" fill="#0B1120" stroke="#3B82F6" strokeOpacity="0.6" />
      <text x="474" y="53" textAnchor="middle" fill="#E8EEF7" fontSize="12" fontWeight="600" fontFamily="DM Sans, sans-serif">
        Room SQLite + Store
      </text>
      <text x="474" y="72" textAnchor="middle" fill="#9FB0CA" fontSize="10" fontFamily="JetBrains Mono, monospace">
        100% Offline Persistence
      </text>

      <rect x="404" y="128" width="140" height="62" rx="8" fill="#0B1120" stroke="#334155" />
      <text x="474" y="153" textAnchor="middle" fill="#E8EEF7" fontSize="12" fontWeight="600" fontFamily="DM Sans, sans-serif">
        Portable Backups
      </text>
      <text x="474" y="172" textAnchor="middle" fill="#9FB0CA" fontSize="10" fontFamily="JetBrains Mono, monospace">
        JSON / CSV Export & CI
      </text>

      <path d="M160 59 H184 V88 H208" fill="none" stroke="#8B7CF6" strokeWidth="1.5" />
      <path d="M160 159 H184 V130 H208" fill="none" stroke="#34D399" strokeWidth="1.5" />
      <path d="M356 88 H380 V59 H404" fill="none" stroke="#3B82F6" strokeWidth="1.5" />
      <path d="M356 130 H380 V159 H404" fill="none" stroke="#64748B" strokeWidth="1.5" />
    </svg>
  );
}
