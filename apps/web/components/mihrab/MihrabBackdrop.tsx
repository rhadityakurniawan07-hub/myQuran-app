import type { Theme } from "@/components/layout/use-theme"
import { THEMES } from "./theme-tokens"

const MIHRAB_PATH = "M 40 900 L 40 560 C 40 420 140 300 300 180 L 350 90 L 400 180 C 560 300 660 420 660 560 L 660 900 Z"

export function MihrabPattern({ theme }: { theme: Theme }) {
  const t = THEMES[theme]

  return (
    <svg
      className="h-full w-full"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <pattern id="home-girih" width="88" height="88" patternUnits="userSpaceOnUse">
          <path
            d="M0 44H88M44 0V88M18 18L70 70M70 18L18 70M18 44Q44 18 70 44M44 18Q44 44 70 44"
            stroke={t.pattern}
            strokeWidth={1}
            fill="none"
            opacity={0.85}
          />
        </pattern>
        <pattern id="home-arabesque" width="72" height="72" patternUnits="userSpaceOnUse">
          <path
            d="M12 36Q36 12 60 36T12 36M36 12Q60 36 36 60T12 36T36 12"
            stroke={t.pattern}
            strokeWidth={1}
            fill="none"
            opacity={0.6}
          />
          <circle cx="36" cy="36" r="2" fill={t.pattern} opacity={0.7} />
        </pattern>
        <radialGradient id="home-vignette" cx="50%" cy="42%" r="75%">
          <stop offset="0%" stopColor={t.page} stopOpacity={0} />
          <stop offset="65%" stopColor={t.page} stopOpacity={0.12} />
          <stop offset="100%" stopColor={t.vignette} stopOpacity={0.72} />
        </radialGradient>
      </defs>

      <rect width="1440" height="900" fill={t.page} />
      <rect width="1440" height="900" fill="url(#home-girih)" opacity={0.55} />
      <rect width="1440" height="900" fill="url(#home-arabesque)" opacity={0.35} />
      <rect width="1440" height="900" fill="url(#home-vignette)" />
    </svg>
  )
}

export function MihrabFrame({ theme }: { theme: Theme }) {
  const t = THEMES[theme]

  return (
    <svg
      viewBox="0 0 700 900"
      className="h-auto w-[min(92vw,760px)] max-h-[92vh]"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="mihrab-panel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={t.panelFrom} />
          <stop offset="100%" stopColor={t.panelTo} />
        </linearGradient>
        <linearGradient id="mihrab-gold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={t.goldDeep} />
          <stop offset="50%" stopColor={t.gold} />
          <stop offset="100%" stopColor={t.goldDeep} />
        </linearGradient>
        <filter id="mihrab-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="7" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <path d={MIHRAB_PATH} fill="url(#mihrab-panel)" fillOpacity={0.96} />
      <path
        d={MIHRAB_PATH}
        fill="none"
        stroke={t.frameOuter}
        strokeWidth={38}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={MIHRAB_PATH}
        fill="none"
        stroke="url(#mihrab-gold)"
        strokeWidth={20}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={MIHRAB_PATH}
        fill="none"
        stroke={t.frameInner}
        strokeWidth={9}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={MIHRAB_PATH}
        fill="none"
        stroke={t.emerald}
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#mihrab-glow)"
      />

      <g fill="none" stroke={t.gold} strokeWidth={1.4} opacity={0.8}>
        <path d="M250 252 l9 -14 l9 14 l-9 14 Z" />
        <path d="M450 252 l9 -14 l9 14 l-9 14 Z" />
        <circle cx="350" cy="862" r="12" />
        <path d="M350 846 l7 16 l-7 16 l-7 -16 Z" />
      </g>
      <g fill={t.gold} fillOpacity={0.18} stroke={t.gold} strokeWidth={1}>
        <path d="M250 252 l9 -14 l9 14 l-9 14 Z" />
        <path d="M450 252 l9 -14 l9 14 l-9 14 Z" />
      </g>
    </svg>
  )
}

export function Rosette({
  size = "38%",
  className,
  theme,
}: {
  size?: string | number
  className?: string
  theme: Theme
}) {
  const t = THEMES[theme]
  const petals = Array.from({ length: 12 }, (_, index) => index * 30)
  const innerPoints = Array.from({ length: 8 }, (_, index) => index * 45)

  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} aria-hidden="true">
      <g fill="none">
        <circle cx="100" cy="100" r="92" stroke={t.gold} strokeOpacity={0.5} strokeWidth={1.2} />
        <circle cx="100" cy="100" r="78" stroke={t.gold} strokeOpacity={0.35} strokeWidth={1} strokeDasharray="2 7" />
        {petals.map((angle) => (
          <rect
            key={angle}
            x="97"
            y="16"
            width="6"
            height="38"
            rx="3"
            transform={`rotate(${angle} 100 100)`}
            fill={t.emerald}
            fillOpacity={0.16}
            stroke={t.gold}
            strokeOpacity={0.7}
            strokeWidth={1}
          />
        ))}
        {innerPoints.map((angle) => (
          <rect
            key={angle}
            x="98"
            y="42"
            width="4"
            height="24"
            rx="2"
            transform={`rotate(${angle} 100 100)`}
            fill={t.emerald}
            fillOpacity={0.24}
            stroke={t.emerald}
            strokeOpacity={0.8}
            strokeWidth={1}
          />
        ))}
      </g>
      <circle cx="100" cy="100" r="38" fill={t.activeBg} fillOpacity={0.16} stroke={t.emerald} strokeOpacity={0.8} strokeWidth={1.4} />
      <circle cx="100" cy="100" r="22" fill={t.gold} fillOpacity={0.28} stroke={t.gold} strokeWidth={1.2} />
      <circle cx="100" cy="100" r="8" fill={t.gold} />
    </svg>
  )
}