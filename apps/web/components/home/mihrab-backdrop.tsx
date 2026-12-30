export function StarOrnament() {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="star-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7a6640" />
          <stop offset="35%" stopColor="#d8bc82" />
          <stop offset="65%" stopColor="#B89A62" />
          <stop offset="100%" stopColor="#e8d3a0" />
        </linearGradient>
        <radialGradient id="star-core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#16C79A" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#16C79A" stopOpacity="0" />
        </radialGradient>
        <filter id="star-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g transform="translate(100 100)" filter="url(#star-glow)">
        <circle r="86" fill="url(#star-core)" />
        <rect x="-62" y="-62" width="124" height="124" fill="none" stroke="url(#star-gold)" strokeWidth="1.6" />
        <rect
          x="-62"
          y="-62"
          width="124"
          height="124"
          fill="none"
          stroke="url(#star-gold)"
          strokeWidth="1.6"
          transform="rotate(45)"
        />
        <rect
          x="-44"
          y="-44"
          width="88"
          height="88"
          fill="none"
          stroke="url(#star-gold)"
          strokeWidth="1"
          opacity="0.8"
          transform="rotate(22.5)"
        />
        <circle r="52" fill="none" stroke="#B89A62" strokeWidth="0.9" opacity="0.8" />
        <circle r="38" fill="none" stroke="#16C79A" strokeWidth="0.9" opacity="0.75" />
        <circle className="star-core" r="22" fill="rgba(22, 199, 154, 0.12)" stroke="#16C79A" strokeWidth="0.8" />
        <circle className="star-core" r="9" fill="#16C79A" opacity="0.85" />
        <circle r="4" fill="#B89A62" />
        {[0, 45, 90, 135].map((deg) => (
          <line
            key={deg}
            x1="0"
            y1="-62"
            x2="0"
            y2="62"
            stroke="url(#star-gold)"
            strokeWidth="0.7"
            opacity="0.5"
            transform={`rotate(${deg})`}
          />
        ))}
        {Array.from({ length: 8 }).map((_, i) => (
          <line
            key={`ray-${i}`}
            x1="0"
            y1="-22"
            x2="0"
            y2="-38"
            stroke="#16C79A"
            strokeWidth="0.8"
            opacity="0.6"
            transform={`rotate(${i * 45})`}
          />
        ))}
      </g>
    </svg>
  )
}

export function MihrabBackdrop() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="mihrab-base" cx="50%" cy="42%" r="75%">
          <stop offset="0%" stopColor="#0B201F" />
          <stop offset="55%" stopColor="#081824" />
          <stop offset="100%" stopColor="#07111D" />
        </radialGradient>
        <radialGradient id="mihrab-panel" cx="50%" cy="38%" r="60%">
          <stop offset="0%" stopColor="#0d2a26" />
          <stop offset="70%" stopColor="#0B201F" />
          <stop offset="100%" stopColor="#07111D" />
        </radialGradient>
        <linearGradient id="gold-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7a6640" />
          <stop offset="25%" stopColor="#d8bc82" />
          <stop offset="50%" stopColor="#B89A62" />
          <stop offset="75%" stopColor="#e8d3a0" />
          <stop offset="100%" stopColor="#8a7346" />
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
        <pattern id="girih" width="96" height="96" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="#1c3b3c" strokeWidth="1" opacity="0.85">
            <rect x="24" y="24" width="48" height="48" />
            <rect x="24" y="24" width="48" height="48" transform="rotate(45 48 48)" />
            <path d="M0 48 L48 0 L96 48 L48 96 Z" />
            <circle cx="48" cy="48" r="8" />
            <path d="M0 0 L96 96 M96 0 L0 96" />
          </g>
        </pattern>
        <pattern id="arabesque" width="56" height="56" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="#B89A62" strokeWidth="0.8" opacity="0.5">
            <path d="M28 6 C40 12 44 24 34 34 C24 44 12 40 6 28" />
            <path d="M28 50 C16 44 12 32 22 22 C32 12 44 16 50 28" />
            <circle cx="28" cy="28" r="4" />
          </g>
        </pattern>
        <pattern id="carving" width="36" height="36" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="#132a2c" strokeWidth="2">
            <path d="M4 18 C10 6 26 6 32 18" />
            <path d="M4 18 C10 30 26 30 32 18" />
            <circle cx="18" cy="18" r="3" />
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
          <stop offset="100%" stopColor="#07111D" stopOpacity="0.4" />
        </linearGradient>
      </defs>

      <rect width="1440" height="900" fill="url(#mihrab-base)" />

      <g mask="url(#mask-left)">
        <rect x="0" y="0" width="1440" height="900" fill="url(#girih)" />
        <rect x="0" y="0" width="1440" height="900" fill="url(#arabesque)" opacity="0.35" />
        <path
          d="M 230 900 V 480 C 230 320 340 200 500 130 C 600 85 680 50 720 18 C 760 50 840 85 940 130 C 1100 200 1210 320 1210 480 V 900 Z"
          fill="#07111D"
        />
      </g>
      <g mask="url(#mask-right)">
        <rect x="0" y="0" width="1440" height="900" fill="url(#girih)" />
        <rect x="0" y="0" width="1440" height="900" fill="url(#arabesque)" opacity="0.35" />
        <path
          d="M 230 900 V 480 C 230 320 340 200 500 130 C 600 85 680 50 720 18 C 760 50 840 85 940 130 C 1100 200 1210 320 1210 480 V 900 Z"
          fill="#07111D"
        />
      </g>

      <path
        d="M 206 900 V 480 C 206 302 326 172 492 100 C 596 54 676 20 720 -14 C 764 20 844 54 948 100 C 1114 172 1234 302 1234 480 V 900 Z"
        fill="#07111D"
        opacity="0.7"
        stroke="#806747"
        strokeWidth="2"
      />

      <path
        d="M 230 900 V 480 C 230 320 340 200 500 130 C 600 85 680 50 720 18 C 760 50 840 85 940 130 C 1100 200 1210 320 1210 480 V 900 Z"
        fill="#0b191f"
        stroke="url(#gold-metal)"
        strokeWidth="3"
      />
      <path
        d="M 230 900 V 480 C 230 320 340 200 500 130 C 600 85 680 50 720 18 C 760 50 840 85 940 130 C 1100 200 1210 320 1210 480 V 900 Z"
        fill="url(#carving)"
        opacity="0.55"
      />
      <path
        d="M 256 900 V 480 C 256 338 356 224 512 152 C 606 108 686 72 720 42 C 754 72 834 108 928 152 C 1084 224 1184 338 1184 480 V 900 Z"
        fill="#0d1c22"
        stroke="url(#gold-metal)"
        strokeWidth="2"
      />
      <path
        d="M 256 900 V 480 C 256 338 356 224 512 152 C 606 108 686 72 720 42 C 754 72 834 108 928 152 C 1084 224 1184 338 1184 480 V 900 Z"
        fill="url(#arabesque)"
        opacity="0.7"
      />
      <path
        d="M 288 900 V 480 C 288 356 380 248 528 176 C 618 132 694 98 720 68 C 746 98 822 132 912 176 C 1060 248 1152 356 1152 480 V 900 Z"
        fill="url(#mihrab-panel)"
        opacity="0.96"
        stroke="url(#gold-metal)"
        strokeWidth="6"
      />
      <path
        d="M 288 900 V 480 C 288 356 380 248 528 176 C 618 132 694 98 720 68 C 746 98 822 132 912 176 C 1060 248 1152 356 1152 480 V 900 Z"
        fill="url(#inner-shadow)"
        opacity="0.7"
      />
      <path
        d="M 308 900 V 480 C 308 368 394 264 540 192 C 626 148 700 114 720 88 C 740 114 814 148 900 192 C 1046 264 1132 368 1132 480 V 900 Z"
        fill="none"
        stroke="url(#gold-metal)"
        strokeWidth="1.5"
        opacity="0.85"
      />
      <path
        className="emerald-pulse"
        d="M 308 900 V 480 C 308 368 394 264 540 192 C 626 148 700 114 720 88 C 740 114 814 148 900 192 C 1046 264 1132 368 1132 480 V 900 Z"
        fill="none"
        stroke="#16C79A"
        strokeWidth="3"
        opacity="0.55"
        filter="url(#emerald-glow)"
      />
      <path
        className="emerald-pulse"
        d="M 342 900 V 490 C 342 388 420 292 560 220 C 640 178 704 146 720 118 C 736 146 800 178 880 220 C 1020 292 1098 388 1098 490 V 900 Z"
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
