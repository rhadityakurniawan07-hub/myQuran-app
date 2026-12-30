export function StarOrnament() {
  const starPoints = Array.from({ length: 16 }, (_, i) => {
    const radius = i % 2 === 0 ? 88 : 42
    const angle = (Math.PI * 2 * i) / 16 - Math.PI / 2
    return `${100 + Math.cos(angle) * radius},${100 + Math.sin(angle) * radius}`
  }).join(" ")

  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="star-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#806747" />
          <stop offset="30%" stopColor="#D4B477" />
          <stop offset="55%" stopColor="#B89A62" />
          <stop offset="80%" stopColor="#e8d3a0" />
          <stop offset="100%" stopColor="#806747" />
        </linearGradient>
        <radialGradient id="star-core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#16C79A" stopOpacity="0.6" />
          <stop offset="60%" stopColor="#16C79A" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#16C79A" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="star-disc" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0d2a26" />
          <stop offset="100%" stopColor="#07111d" />
        </radialGradient>
        <filter id="star-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g transform="translate(100 100)" filter="url(#star-glow)">
        <circle r="90" fill="url(#star-disc)" opacity="0.85" />
        <circle r="88" fill="none" stroke="url(#star-gold)" strokeWidth="1.4" opacity="0.9" />
        <circle r="82" fill="none" stroke="#B89A62" strokeWidth="0.6" opacity="0.6" />
        <polygon points={starPoints} fill="rgba(22, 199, 154, 0.06)" stroke="url(#star-gold)" strokeWidth="1.2" />
        <rect x="-62" y="-62" width="124" height="124" fill="none" stroke="url(#star-gold)" strokeWidth="1.4" />
        <rect
          x="-62"
          y="-62"
          width="124"
          height="124"
          fill="none"
          stroke="url(#star-gold)"
          strokeWidth="1.4"
          transform="rotate(45)"
        />
        <rect
          x="-46"
          y="-46"
          width="92"
          height="92"
          fill="none"
          stroke="url(#star-gold)"
          strokeWidth="0.9"
          opacity="0.85"
          transform="rotate(22.5)"
        />
        <circle r="54" fill="none" stroke="#16C79A" strokeWidth="0.9" opacity="0.65" />
        <circle r="30" fill="none" stroke="#B89A62" strokeWidth="0.8" opacity="0.85" />
        <circle r="18" fill="url(#star-core)" />
        {Array.from({ length: 8 }).map((_, i) => (
          <g key={`petal-${i}`} transform={`rotate(${i * 45})`}>
            <path d="M0 -30 C6 -38 6 -48 0 -56 C-6 -48 -6 -38 0 -30 Z" fill="none" stroke="url(#star-gold)" strokeWidth="0.7" />
            <line x1="0" y1="-54" x2="0" y2="-82" stroke="url(#star-gold)" strokeWidth="0.6" opacity="0.5" />
            <circle cx="0" cy="-70" r="1.6" fill="#16C79A" opacity="0.6" />
          </g>
        ))}
        {[0, 45, 90, 135].map((deg) => (
          <line
            key={deg}
            x1="0"
            y1="-62"
            x2="0"
            y2="62"
            stroke="url(#star-gold)"
            strokeWidth="0.6"
            opacity="0.45"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle className="star-core" r="11" fill="#16C79A" opacity="0.8" />
        <circle r="5" fill="#D4B477" />
        <circle r="2" fill="#07111D" />
      </g>
    </svg>
  )
}

export function MihrabBackdrop() {
  const archOuter =
    "M 720 18 C 800 62 890 108 970 178 C 1070 266 1160 380 1210 480 V 900 H 230 V 480 C 280 380 370 266 470 178 C 550 108 640 62 720 18 Z"
  const archBand =
    "M 720 46 C 794 88 878 132 952 196 C 1042 276 1126 382 1174 476 V 900 H 266 V 476 C 314 382 398 276 488 196 C 562 132 646 88 720 46 Z"
  const archCarved =
    "M 720 74 C 786 112 866 154 934 210 C 1018 282 1096 380 1142 472 V 900 H 298 V 472 C 344 380 422 282 506 210 C 574 154 654 112 720 74 Z"
  const archInner =
    "M 720 116 C 764 140 810 168 850 198 C 936 262 1020 358 1066 454 V 900 H 374 V 454 C 420 358 504 262 590 198 C 630 168 676 140 720 116 Z"

  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="mihrab-base" cx="50%" cy="42%" r="75%">
          <stop offset="0%" stopColor="#0B2824" />
          <stop offset="50%" stopColor="#0A1722" />
          <stop offset="100%" stopColor="#07111D" />
        </radialGradient>
        <radialGradient id="mihrab-panel" cx="50%" cy="36%" r="62%">
          <stop offset="0%" stopColor="#0d2f2a" />
          <stop offset="55%" stopColor="#0B2824" />
          <stop offset="100%" stopColor="#07111D" />
        </radialGradient>
        <linearGradient id="gold-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#806747" />
          <stop offset="22%" stopColor="#D4B477" />
          <stop offset="48%" stopColor="#B89A62" />
          <stop offset="72%" stopColor="#e8d3a0" />
          <stop offset="100%" stopColor="#806747" />
        </linearGradient>
        <linearGradient id="bronze-band" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3a3327" />
          <stop offset="50%" stopColor="#806747" />
          <stop offset="100%" stopColor="#2a2620" />
        </linearGradient>
        <linearGradient id="side-fade-left" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="70%" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="side-fade-right" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="70%" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <mask id="mask-left">
          <rect x="0" y="0" width="560" height="900" fill="url(#side-fade-left)" />
        </mask>
        <mask id="mask-right">
          <rect x="880" y="0" width="560" height="900" fill="url(#side-fade-right)" />
        </mask>
        <pattern id="girih" width="72" height="72" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="#24444a" strokeWidth="0.9" opacity="0.8">
            <rect x="14" y="14" width="44" height="44" />
            <rect x="14" y="14" width="44" height="44" transform="rotate(45 36 36)" />
            <path d="M0 36 L36 0 L72 36 L36 72 Z" />
            <circle cx="36" cy="36" r="7" />
            <path d="M0 0 L72 72 M72 0 L0 72" opacity="0.5" />
          </g>
          <g fill="none" stroke="#806747" strokeWidth="0.5" opacity="0.3">
            <circle cx="36" cy="36" r="26" />
          </g>
        </pattern>
        <pattern id="arabesque" width="40" height="40" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="#B89A62" strokeWidth="0.7" opacity="0.55">
            <path d="M20 4 C28 4 34 10 34 18 C34 26 28 32 20 36 C12 32 6 26 6 18 C6 10 12 4 20 4 Z" />
            <path d="M20 11 C25 15 25 21 20 26 C15 21 15 15 20 11 Z" />
            <path d="M0 20 C6 14 12 14 20 20 C28 26 34 26 40 20" />
            <circle cx="20" cy="20" r="1.4" />
          </g>
        </pattern>
        <pattern id="carving" width="34" height="34" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="#16302f" strokeWidth="2">
            <path d="M4 17 C10 5 24 5 30 17" />
            <path d="M4 17 C10 29 24 29 30 17" />
            <path d="M17 4 C23 10 23 24 17 30" opacity="0.7" />
            <circle cx="17" cy="17" r="2.5" />
          </g>
        </pattern>
        <filter id="emerald-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="10" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="soft-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id="vignette" cx="50%" cy="45%" r="72%">
          <stop offset="55%" stopColor="#050b13" stopOpacity="0" />
          <stop offset="100%" stopColor="#050b13" stopOpacity="0.65" />
        </radialGradient>
        <linearGradient id="inner-shadow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#07111D" stopOpacity="0.85" />
          <stop offset="30%" stopColor="#07111D" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#07111D" stopOpacity="0.45" />
        </linearGradient>
      </defs>

      <rect width="1440" height="900" fill="url(#mihrab-base)" />

      <g mask="url(#mask-left)">
        <rect x="0" y="0" width="1440" height="900" fill="url(#girih)" />
        <rect x="0" y="0" width="1440" height="900" fill="url(#arabesque)" opacity="0.3" />
        <path d={archOuter} fill="#07111D" />
      </g>
      <g mask="url(#mask-right)">
        <rect x="0" y="0" width="1440" height="900" fill="url(#girih)" />
        <rect x="0" y="0" width="1440" height="900" fill="url(#arabesque)" opacity="0.3" />
        <path d={archOuter} fill="#07111D" />
      </g>

      <path d={archOuter} fill="#081116" opacity="0.85" stroke="url(#bronze-band)" strokeWidth="2" />

      <g>
        <path d="M 230 470 C 196 500 156 522 96 546 C 164 568 202 612 230 682 Z" fill="#0b191f" stroke="url(#gold-metal)" strokeWidth="2" />
        <path d="M 230 470 C 200 502 168 524 122 546 C 176 566 206 606 230 660 Z" fill="url(#arabesque)" opacity="0.6" />
        <path d="M 1210 470 C 1244 500 1284 522 1344 546 C 1276 568 1238 612 1210 682 Z" fill="#0b191f" stroke="url(#gold-metal)" strokeWidth="2" />
        <path d="M 1210 470 C 1240 502 1272 524 1318 546 C 1264 566 1234 606 1210 660 Z" fill="url(#arabesque)" opacity="0.6" />
      </g>

      <path d={archOuter} fill="#0b191f" stroke="url(#gold-metal)" strokeWidth="3" />
      <path d={archOuter} fill="url(#carving)" opacity="0.5" />

      <path d={archBand} fill="#0d1c22" stroke="url(#gold-metal)" strokeWidth="2" />
      <path d={archBand} fill="url(#arabesque)" opacity="0.75" />
      <path d={archCarved} fill="none" stroke="url(#bronze-band)" strokeWidth="9" opacity="0.55" />
      <path d={archCarved} fill="none" stroke="url(#gold-metal)" strokeWidth="1.6" />

      <path d={archInner} fill="url(#mihrab-panel)" stroke="url(#gold-metal)" strokeWidth="6" />
      <path d={archInner} fill="url(#inner-shadow)" opacity="0.75" />
      <path d={archInner} fill="none" stroke="url(#gold-metal)" strokeWidth="1.2" opacity="0.9" />

      <path
        className="emerald-pulse"
        d="M 396 900 V 458 C 440 368 518 280 600 218 C 642 186 684 158 720 138 C 756 158 798 186 840 218 C 922 280 1000 368 1044 458 V 900"
        fill="none"
        stroke="#16C79A"
        strokeWidth="3"
        opacity="0.55"
        filter="url(#emerald-glow)"
      />
      <path
        className="emerald-pulse"
        d="M 432 900 V 468 C 474 384 548 298 626 238 C 664 208 698 184 720 166 C 742 184 776 208 814 238 C 892 298 966 384 1008 468 V 900"
        fill="none"
        stroke="#16C79A"
        strokeWidth="1.2"
        opacity="0.6"
        filter="url(#soft-glow)"
      />
      <rect width="1440" height="900" fill="url(#vignette)" />
    </svg>
  )
}
