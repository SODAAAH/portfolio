interface ProjectDiagramProps {
  type: 'waters' | 'solar' | 'baon';
  caption: string;
  tone?: 'light' | 'dark';
}

export function ProjectDiagram({ type, caption, tone = 'light' }: ProjectDiagramProps) {
  const isDark = tone === 'dark';

  return (
    <figure
      className={`overflow-hidden rounded border ${
        isDark
          ? 'border-[#2E302B] bg-[#1C1D1A] text-[#F5F2EB]'
          : 'border-[#D4CEC0] bg-[#F5F2EB] text-[#171815]'
      }`}
    >
      <div
        className={`flex items-center justify-between border-b px-4 py-2 ${
          isDark ? 'border-[#2E302B] bg-[#121311]' : 'border-[#D4CEC0] bg-[#EAE5DA]'
        }`}
      >
        <span
          className={`font-mono text-[11px] uppercase tracking-wider ${
            isDark ? 'text-[#B8B3A6]' : 'text-[#52524B]'
          }`}
        >
          Architecture Schematic
        </span>
        <span className={`font-mono text-[11px] ${isDark ? 'text-[#EB8647]' : 'text-[#9E4712]'}`}>
          Conceptual Diagram
        </span>
      </div>
      <div className="p-4 sm:p-5">
        {type === 'waters' && <WatersBlueprint />}
        {type === 'solar' && <SolarBlueprint />}
        {type === 'baon' && <BaonBlueprint />}
      </div>
      <figcaption
        className={`border-t px-4 py-2 font-mono text-[11px] ${
          isDark
            ? 'border-[#2E302B] bg-[#121311] text-[#B8B3A6]'
            : 'border-[#D4CEC0] bg-[#FAF8F3] text-[#52524B]'
        }`}
      >
        {caption}
      </figcaption>
    </figure>
  );
}

function WatersBlueprint() {
  return (
    <svg
      viewBox="0 0 620 228"
      className="h-auto w-full"
      role="img"
      aria-label="Conceptual system topology for Mababanaba Waters showing PWA clients connecting to PHP 8 and PDO backend, MySQL database, Semaphore SMS, and VAPID Web Push"
    >
      <rect x="12" y="24" width="164" height="58" rx="4" fill="#FAF8F3" stroke="#D96B27" />
      <text x="94" y="48" textAnchor="middle" fill="#171815" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        Multi-Tenant PWA
      </text>
      <text x="94" y="66" textAnchor="middle" fill="#52524B" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        Customer · Rider · Admin
      </text>

      <rect x="12" y="132" width="164" height="58" rx="4" fill="#FAF8F3" stroke="#D4CEC0" />
      <text x="94" y="156" textAnchor="middle" fill="#171815" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        Service Worker
      </text>
      <text x="94" y="174" textAnchor="middle" fill="#52524B" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        Offline Cache + Push
      </text>

      <rect x="226" y="66" width="168" height="86" rx="4" fill="#121311" stroke="#D96B27" strokeWidth="1.5" />
      <text x="310" y="96" textAnchor="middle" fill="#EB8647" fontSize="10" fontFamily="JetBrains Mono, monospace">
        CORE ENGINE
      </text>
      <text x="310" y="116" textAnchor="middle" fill="#F5F2EB" fontSize="13" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        PHP 8 + PDO API
      </text>
      <text x="310" y="134" textAnchor="middle" fill="#B8B3A6" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        RBAC · Cron · Migrations
      </text>

      <rect x="444" y="16" width="164" height="54" rx="4" fill="#FAF8F3" stroke="#15803D" />
      <text x="526" y="39" textAnchor="middle" fill="#171815" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        MySQL / MariaDB
      </text>
      <text x="526" y="56" textAnchor="middle" fill="#52524B" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        Orders · Stock · Points
      </text>

      <rect x="444" y="86" width="164" height="54" rx="4" fill="#FAF8F3" stroke="#D96B27" />
      <text x="526" y="109" textAnchor="middle" fill="#171815" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        Semaphore &amp; VAPID
      </text>
      <text x="526" y="126" textAnchor="middle" fill="#52524B" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        SMS OTP + Web Push
      </text>

      <rect x="444" y="156" width="164" height="54" rx="4" fill="#FAF8F3" stroke="#D4CEC0" />
      <text x="526" y="179" textAnchor="middle" fill="#171815" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        QR Payment Proof
      </text>
      <text x="526" y="196" textAnchor="middle" fill="#52524B" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        GCash / Maya Tracking
      </text>

      <path d="M176 53 H201 V96 H226" fill="none" stroke="#D96B27" strokeWidth="1.5" />
      <path d="M176 161 H201 V122 H226" fill="none" stroke="#6B6A61" strokeWidth="1.5" strokeDasharray="4 4" />
      <path d="M394 92 H419 V43 H444" fill="none" stroke="#15803D" strokeWidth="1.5" />
      <path d="M394 113 H444" fill="none" stroke="#D96B27" strokeWidth="1.5" />
      <path d="M394 130 H419 V183 H444" fill="none" stroke="#6B6A61" strokeWidth="1.5" />
    </svg>
  );
}

function SolarBlueprint() {
  return (
    <svg
      viewBox="0 0 620 228"
      className="h-auto w-full"
      role="img"
      aria-label="Conceptual data flow for SolarScope showing Deye Cloud and CSV/Excel ingestion into Pandas and FastAPI trapezoidal integration, then ECharts and PDF reporting"
    >
      <rect x="12" y="34" width="164" height="58" rx="4" fill="#121311" stroke="#EB8647" />
      <text x="94" y="58" textAnchor="middle" fill="#F5F2EB" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        Telemetry Sources
      </text>
      <text x="94" y="76" textAnchor="middle" fill="#B8B3A6" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        Deye Cloud · CSV / XLSX
      </text>

      <rect x="12" y="132" width="164" height="56" rx="4" fill="#121311" stroke="#2E302B" />
      <text x="94" y="155" textAnchor="middle" fill="#F5F2EB" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        SHA-256 Guard
      </text>
      <text x="94" y="172" textAnchor="middle" fill="#B8B3A6" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        Deduplication + Blob
      </text>

      <rect x="224" y="42" width="172" height="142" rx="4" fill="#121311" stroke="#EB8647" strokeWidth="1.5" />
      <text x="310" y="68" textAnchor="middle" fill="#EB8647" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        FASTAPI + PANDAS/NUMPY
      </text>
      <path
        d="M248 130 L272 114 L296 92 L322 86 L346 108 L370 130 Z"
        fill="#D96B27"
        fillOpacity="0.22"
        stroke="#EB8647"
        strokeWidth="1.5"
      />
      <text x="310" y="152" textAnchor="middle" fill="#F5F2EB" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        Trapezoidal Energy Math
      </text>
      <text x="310" y="169" textAnchor="middle" fill="#B8B3A6" fontSize="9" fontFamily="JetBrains Mono, monospace">
        Standby Loss · Tariff Sim
      </text>

      <rect x="444" y="34" width="164" height="60" rx="4" fill="#121311" stroke="#4ADE80" />
      <text x="526" y="59" textAnchor="middle" fill="#F5F2EB" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        React 19 + ECharts
      </text>
      <text x="526" y="77" textAnchor="middle" fill="#B8B3A6" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        Solar · Battery · Grid
      </text>

      <rect x="444" y="128" width="164" height="60" rx="4" fill="#121311" stroke="#2E302B" />
      <text x="526" y="153" textAnchor="middle" fill="#F5F2EB" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        Upgrade &amp; PDF Lab
      </text>
      <text x="526" y="171" textAnchor="middle" fill="#B8B3A6" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        TEI Cost · ReportLab PDF
      </text>

      <path d="M176 63 H200 V90 H224" fill="none" stroke="#EB8647" strokeWidth="1.5" />
      <path d="M176 160 H200 V134 H224" fill="none" stroke="#6B6A61" strokeWidth="1.5" />
      <path d="M396 90 H420 V64 H444" fill="none" stroke="#4ADE80" strokeWidth="1.5" />
      <path d="M396 134 H420 V158 H444" fill="none" stroke="#B8B3A6" strokeWidth="1.5" />
    </svg>
  );
}

function BaonBlueprint() {
  return (
    <svg
      viewBox="0 0 620 228"
      className="h-auto w-full"
      role="img"
      aria-label="Conceptual on-device architecture for BaonPlan showing ML Kit OCR and EXIF scrubbing feeding integer-centavo accounting and Room SQLite with biometric lock"
    >
      <rect x="12" y="28" width="164" height="62" rx="4" fill="#FAF8F3" stroke="#D96B27" />
      <text x="94" y="53" textAnchor="middle" fill="#171815" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        Loan Screenshot Input
      </text>
      <text x="94" y="72" textAnchor="middle" fill="#52524B" fontSize="9" fontFamily="JetBrains Mono, monospace">
        ML Kit On-Device OCR
      </text>

      <rect x="12" y="132" width="164" height="62" rx="4" fill="#FAF8F3" stroke="#15803D" />
      <text x="94" y="157" textAnchor="middle" fill="#171815" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        EXIF Metadata Scrub
      </text>
      <text x="94" y="176" textAnchor="middle" fill="#52524B" fontSize="9" fontFamily="JetBrains Mono, monospace">
        Local Privacy Sanitizer
      </text>

      <rect x="226" y="42" width="168" height="140" rx="4" fill="#121311" stroke="#D96B27" strokeWidth="1.5" />
      <text x="310" y="70" textAnchor="middle" fill="#EB8647" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        KOTLIN + COMPOSE M3
      </text>
      <text x="310" y="100" textAnchor="middle" fill="#F5F2EB" fontSize="13" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        Centavo Ledger
      </text>
      <text x="310" y="120" textAnchor="middle" fill="#B8B3A6" fontSize="9" fontFamily="JetBrains Mono, monospace">
        Integer Math (0 Drift)
      </text>
      <rect x="250" y="138" width="120" height="26" rx="3" fill="#1C1D1A" stroke="#2E302B" />
      <text x="310" y="155" textAnchor="middle" fill="#F5F2EB" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        Biometric App Lock
      </text>

      <rect x="444" y="28" width="164" height="62" rx="4" fill="#FAF8F3" stroke="#D4CEC0" />
      <text x="526" y="53" textAnchor="middle" fill="#171815" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        Room SQLite + DataStore
      </text>
      <text x="526" y="72" textAnchor="middle" fill="#52524B" fontSize="9" fontFamily="JetBrains Mono, monospace">
        100% Offline Local DB
      </text>

      <rect x="444" y="132" width="164" height="62" rx="4" fill="#FAF8F3" stroke="#15803D" />
      <text x="526" y="157" textAnchor="middle" fill="#171815" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        Backup &amp; CI Checks
      </text>
      <text x="526" y="176" textAnchor="middle" fill="#52524B" fontSize="9" fontFamily="JetBrains Mono, monospace">
        JSON / CSV · GH Actions
      </text>

      <path d="M176 59 H201 V90 H226" fill="none" stroke="#D96B27" strokeWidth="1.5" />
      <path d="M176 163 H201 V130 H226" fill="none" stroke="#15803D" strokeWidth="1.5" />
      <path d="M394 90 H419 V59 H444" fill="none" stroke="#6B6A61" strokeWidth="1.5" />
      <path d="M394 130 H419 V163 H444" fill="none" stroke="#15803D" strokeWidth="1.5" />
    </svg>
  );
}
