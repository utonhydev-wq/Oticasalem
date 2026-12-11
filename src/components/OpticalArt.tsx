/**
 * Authorial vector optical graphics inspired by precision optometry:
 * 1px editorial hairlines, refraction rings, optical reticles, corner marks,
 * and minimal frame silhouettes. Strictly wrapped inside overflow-hidden pointer-events-none.
 */

export function HeroOpticalBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Subtle architectural grid lines */}
      <svg
        viewBox="0 0 1440 760"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full text-[#251C4F]/[0.07] dark:text-[#D8E226]/[0.08]"
      >
        {/* Vertical & horizontal editorial hairlines */}
        <line x1="120" y1="0" x2="120" y2="760" stroke="currentColor" strokeWidth="1" />
        <line x1="1320" y1="0" x2="1320" y2="760" stroke="currentColor" strokeWidth="1" />
        <line x1="0" y1="140" x2="1440" y2="140" stroke="currentColor" strokeWidth="1" />
        <line x1="0" y1="640" x2="1440" y2="640" stroke="currentColor" strokeWidth="1" />

        {/* Large subtle refraction arcs on the right optical field */}
        <circle
          cx="1090"
          cy="360"
          r="290"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="3 7"
        />
        <circle cx="1090" cy="360" r="215" stroke="currentColor" strokeWidth="1" />
        <circle cx="1090" cy="360" r="142" stroke="currentColor" strokeWidth="1" />

        {/* Optical axis crosshairs */}
        <line
          x1="760"
          y1="360"
          x2="1420"
          y2="360"
          stroke="currentColor"
          strokeWidth="1"
        />
        <line
          x1="1090"
          y1="40"
          x2="1090"
          y2="680"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>

      {/* Soft optical ambient wash (no neon clutter) */}
      <div className="absolute -top-24 right-[-10%] h-[420px] w-[420px] rounded-full bg-[#251C4F]/[0.045] blur-3xl dark:bg-[#251C4F]/35" />
      <div className="absolute bottom-0 left-[-8%] h-[300px] w-[300px] rounded-full bg-[#D8E226]/[0.06] blur-3xl dark:bg-[#D8E226]/[0.045]" />
    </div>
  );
}

export function HeroEmblemCalibrationFrame() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <svg
        viewBox="0 0 420 420"
        fill="none"
        className="h-full w-full text-[#251C4F]/15 dark:text-[#D8E226]/20"
      >
        {/* Outer precision lens calibration ring */}
        <circle cx="210" cy="210" r="184" stroke="currentColor" strokeWidth="1" />
        <circle
          cx="210"
          cy="210"
          r="154"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="2 6"
        />
        <circle cx="210" cy="210" r="124" stroke="currentColor" strokeWidth="1" />

        {/* Degree calibration ticks around top and bottom arcs */}
        {Array.from({ length: 24 }).map((_, index) => {
          const angle = (index * 15 * Math.PI) / 180;
          const isMajor = index % 6 === 0;
          const innerR = isMajor ? 172 : 178;
          const outerR = 184;
          const x1 = 210 + Math.cos(angle) * innerR;
          const y1 = 210 + Math.sin(angle) * innerR;
          const x2 = 210 + Math.cos(angle) * outerR;
          const y2 = 210 + Math.sin(angle) * outerR;
          return (
            <line
              key={index}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="currentColor"
              strokeWidth={isMajor ? '1.4' : '0.9'}
            />
          );
        })}

        {/* Corner registration crop marks */}
        <path d="M24 44V24h20" stroke="currentColor" strokeWidth="1.25" />
        <path d="M396 44V24h-20" stroke="currentColor" strokeWidth="1.25" />
        <path d="M24 376v20h20" stroke="currentColor" strokeWidth="1.25" />
        <path d="M396 376v20h-20" stroke="currentColor" strokeWidth="1.25" />

        {/* Minimalist optical accent dots on horizontal meridian */}
        <circle cx="26" cy="210" r="2.5" fill="#B5BF18" className="dark:fill-[#D8E226]" />
        <circle cx="394" cy="210" r="2.5" fill="#B5BF18" className="dark:fill-[#D8E226]" />
      </svg>
    </div>
  );
}

export function ComputerizedExamArt() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none overflow-hidden select-none"
    >
      <svg
        viewBox="0 0 280 128"
        fill="none"
        className="h-auto w-full text-[#251C4F]/25 dark:text-[#D8E226]/30"
      >
        {/* Horizontal optical baseline */}
        <line x1="8" y1="64" x2="272" y2="64" stroke="currentColor" strokeWidth="1" />
        {/* Refraction wave path */}
        <path
          d="M16 64 C52 24, 88 24, 140 64 C192 104, 228 104, 264 64"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeDasharray="3 4"
        />
        {/* Concentric keratometer lens rings */}
        <circle cx="140" cy="64" r="46" stroke="currentColor" strokeWidth="1" />
        <circle cx="140" cy="64" r="30" stroke="currentColor" strokeWidth="1.15" />
        <circle cx="140" cy="64" r="14" stroke="#B5BF18" className="dark:stroke-[#D8E226]" strokeWidth="1.4" />
        <circle cx="140" cy="64" r="3" fill="#B5BF18" className="dark:fill-[#D8E226]" />
        {/* Focus brackets */}
        <path d="M102 34v-8h8" stroke="currentColor" strokeWidth="1.25" />
        <path d="M178 34v-8h-8" stroke="currentColor" strokeWidth="1.25" />
        <path d="M102 94v8h8" stroke="currentColor" strokeWidth="1.25" />
        <path d="M178 94v8h-8" stroke="currentColor" strokeWidth="1.25" />
        {/* Precision millimeter scale ticks */}
        {[36, 52, 68, 84, 196, 212, 228, 244].map((x) => (
          <line
            key={x}
            x1={x}
            y1="59"
            x2={x}
            y2="69"
            stroke="currentColor"
            strokeWidth="1"
          />
        ))}
      </svg>
    </div>
  );
}

export function HomeCareArt() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none overflow-hidden select-none"
    >
      <svg
        viewBox="0 0 220 112"
        fill="none"
        className="h-auto w-full text-white/25 dark:text-[#D8E226]/28"
      >
        {/* Minimal architectural house silhouette */}
        <path
          d="M28 54 110 14l82 40"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M48 45v52h124V45"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="3 4"
        />
        {/* Clean optical frame resting inside the home contour */}
        <rect
          x="67"
          y="56"
          width="36"
          height="24"
          rx="10"
          stroke="#D8E226"
          strokeWidth="1.5"
        />
        <rect
          x="117"
          y="56"
          width="36"
          height="24"
          rx="10"
          stroke="#D8E226"
          strokeWidth="1.5"
        />
        <path d="M103 66c3-3 11-3 14 0" stroke="#D8E226" strokeWidth="1.5" />
        <line x1="58" y1="63" x2="67" y2="63" stroke="#D8E226" strokeWidth="1.4" />
        <line x1="153" y1="63" x2="162" y2="63" stroke="#D8E226" strokeWidth="1.4" />
      </svg>
    </div>
  );
}

export function FrameSilhouettesArt() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none overflow-hidden select-none"
    >
      <svg
        viewBox="0 0 420 96"
        fill="none"
        className="h-auto w-full text-[#251C4F]/40 dark:text-[#F4F3FA]/45"
      >
        {/* Editorial baseline */}
        <line
          x1="0"
          y1="82"
          x2="420"
          y2="82"
          stroke="currentColor"
          strokeWidth="0.75"
          opacity="0.35"
        />

        {/* Silhouette 1: Classic Round */}
        <g transform="translate(18, 22)">
          <circle cx="30" cy="24" r="19" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="80" cy="24" r="19" stroke="currentColor" strokeWidth="1.6" />
          <path d="M49 21c3.5-3 8.5-3 12 0" stroke="currentColor" strokeWidth="1.6" />
          <line x1="4" y1="20" x2="11" y2="20" stroke="currentColor" strokeWidth="1.5" />
          <line x1="99" y1="20" x2="106" y2="20" stroke="currentColor" strokeWidth="1.5" />
        </g>

        {/* Silhouette 2: Structured Rectangular (accented) */}
        <g transform="translate(154, 22)">
          <rect
            x="10"
            y="8"
            width="40"
            height="30"
            rx="6"
            stroke="#251C4F"
            className="dark:stroke-[#D8E226]"
            strokeWidth="1.75"
          />
          <rect
            x="62"
            y="8"
            width="40"
            height="30"
            rx="6"
            stroke="#251C4F"
            className="dark:stroke-[#D8E226]"
            strokeWidth="1.75"
          />
          <path
            d="M50 18h12"
            stroke="#251C4F"
            className="dark:stroke-[#D8E226]"
            strokeWidth="1.75"
          />
          <line
            x1="2"
            y1="15"
            x2="10"
            y2="15"
            stroke="#251C4F"
            className="dark:stroke-[#D8E226]"
            strokeWidth="1.6"
          />
          <line
            x1="102"
            y1="15"
            x2="110"
            y2="15"
            stroke="#251C4F"
            className="dark:stroke-[#D8E226]"
            strokeWidth="1.6"
          />
        </g>

        {/* Silhouette 3: Editorial Geometric Hex */}
        <g transform="translate(292, 22)">
          <path
            d="M16 11h28l8 12-6 16H14l-6-16 8-12Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M66 11h28l8 12-6 16H64l-6-16 8-12Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M51 19h8" stroke="currentColor" strokeWidth="1.6" />
          <line x1="2" y1="16" x2="10" y2="16" stroke="currentColor" strokeWidth="1.5" />
          <line x1="100" y1="16" x2="108" y2="16" stroke="currentColor" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

export function LocationReticleArt() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -right-10 -bottom-10 h-44 w-44 overflow-hidden select-none"
    >
      <svg
        viewBox="0 0 180 180"
        fill="none"
        className="h-full w-full text-[#251C4F]/[0.09] dark:text-[#D8E226]/[0.12]"
      >
        <circle cx="90" cy="90" r="76" stroke="currentColor" strokeWidth="1" />
        <circle
          cx="90"
          cy="90"
          r="52"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <circle cx="90" cy="90" r="24" stroke="currentColor" strokeWidth="1" />
        <line x1="90" y1="4" x2="90" y2="176" stroke="currentColor" strokeWidth="1" />
        <line x1="4" y1="90" x2="176" y2="90" stroke="currentColor" strokeWidth="1" />
      </svg>
    </div>
  );
}
