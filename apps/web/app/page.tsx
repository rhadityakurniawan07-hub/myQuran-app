"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"

const ITEMS = [
  { label: "Al-Qur'an", href: "/quran", icon: "quran" },
  { label: "Dzikir", href: "/zikir", icon: "tasbih" },
  { label: "Murattal", href: "/murottal", icon: "murattal" },
  { label: "Doa", href: "/doa", icon: "doa" },
  { label: "Hukum Tajwid", href: "/tajwid", icon: "tajwid" },
  { label: "Asbabun Nuzul", href: "/asbabun-nuzul", icon: "asbab" },
  { label: "Hadis", href: "/hadith", icon: "hadis" },
] as const

const STEP = 360 / ITEMS.length
const ORDER = [1, 2, 3, 4, 5, 6, 0]
const SLOT_OF: number[] = Array(7).fill(0)
ORDER.forEach((itemIdx, slot) => { SLOT_OF[itemIdx] = slot })

const ICON_COMMON = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const

function TasbihIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9.2 15.8C7.1 14.3 6 12.1 6 9.8C6 6.4 8.7 3.5 12 3.5C15.3 3.5 18 6.4 18 9.8C18 12.1 16.9 14.3 14.8 15.8" strokeDasharray="0.1 2.2" strokeWidth="2.1" />
      <path d="M9.2 15.8C7.1 14.3 6 12.1 6 9.8C6 6.4 8.7 3.5 12 3.5C15.3 3.5 18 6.4 18 9.8C18 12.1 16.9 14.3 14.8 15.8" strokeWidth="0.7" opacity="0.35" />
      <circle cx="12" cy="16.8" r="1.1" fill="currentColor" />
      <path d="M12 18v3.2" />
      <path d="M10.8 21.2L12 19.8l1.2 1.4" />
    </svg>
  )
}

function MurattalIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.5 14v-2a7.5 7.5 0 0 1 15 0v2" />
      <rect x="3" y="13.5" width="3" height="5" rx="1.2" />
      <rect x="18" y="13.5" width="3" height="5" rx="1.2" />
      <path d="M9 13.5v3" />
      <path d="M11 11.5v7" />
      <path d="M13 12.5v5" />
      <path d="M15 13.5v3" />
    </svg>
  )
}

function DoaIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11.6 19.5v-6.2c0-1-.8-1.8-1.8-1.5l-2 .6c-.8.2-1.3.9-1.3 1.7v4.4c0 .6.4 1 1 1h4.1Z" />
      <path d="M7.5 12V6.5a.85.85 0 0 1 1.7 0V10.5" />
      <path d="M9.2 10.5V5.5a.85.85 0 0 1 1.7 0v5.3" />
      <path d="M10.9 10.8V6a.85.85 0 0 1 1.7 0v6.8" />
      <path d="M12.4 19.5v-6.2c0-1 .8-1.8 1.8-1.5l2 .6c.8.2 1.3.9 1.3 1.7v4.4c0 .6-.4 1-1 1h-4.1Z" />
      <path d="M16.5 12V6.5a.85.85 0 0 0-1.7 0V10.5" />
      <path d="M14.8 10.5V5.5a.85.85 0 0 0-1.7 0v5.3" />
      <path d="M13.1 10.8V6a.85.85 0 0 0-1.7 0v6.8" />
    </svg>
  )
}

function TajwidIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 8.5c1.5-2 4-2 5.2 0 .8 1.3-.5 2.5-2 1.8" />
      <path d="M4.5 12.5c2.2 1.8 5.2 2 7.5.5" />
      <circle cx="6.5" cy="5.2" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="9.2" cy="5.2" r="0.8" fill="currentColor" stroke="none" />
      <path d="M14 10v4" />
      <path d="M16.5 8.5v7" />
      <path d="M19 10.5v3" />
      <path d="M21 11.5v1" />
    </svg>
  )
}

function AsbabIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3.5 14c2.5-1 6-.8 8.5 1 2.5-1.8 6-2 8.5-1v5c-2.5-1-6-.8-8.5 1-2.5-1.8-6-2-8.5-1v-5Z" />
      <path d="M12 15v5" />
      <path d="M12 3.5v3.5" />
      <path d="M8.2 5l1.6 2.8" />
      <path d="M15.8 5l-1.6 2.8" />
      <path d="M5.2 8l2.3 1.8" />
      <path d="M18.8 8l-2.3 1.8" />
    </svg>
  )
}

function HadisIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 4.5h10.5A1.5 1.5 0 0 1 18 6v13a1.5 1.5 0 0 1-1.5 1.5H6V4.5Z" />
      <path d="M8.5 4.5v16" />
      <path d="M8.5 19.5c0-.8.7-1.5 1.5-1.5H18" />
      <path d="M11 14.5v-4a2 2 0 0 1 4 0v4" />
      <path d="M10.5 14.5h5" />
    </svg>
  )
}

function QuranIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 7 Q6 14 8 20 Q12 20 12 14 Q8 7 8 7" />
      <path d="M16 7 Q18 14 16 20 Q12 20 12 14 Q16 7 16 7" />
      <path d="M12 7 V14" />
      <path d="M8 20 L12 23 L16 20" />
      <path d="M12 23 L16 20" />
      <path d="M12 19 Q12 22 8 20 Q12 18 12 19 Q12 18 16 20 Q12 22 12 19" />
    </svg>
  )
}

function NodeIcon({ name, active }: { name: string; active: boolean }) {
  const map: Record<string, JSX.Element> = {
    dzikir: <TasbihIcon />,
    tasbih: <TasbihIcon />,
    quran: <QuranIcon />,
    murattal: <MurattalIcon />,
    doa: <DoaIcon />,
    tajwid: <TajwidIcon />,
    asbab: <AsbabIcon />,
    hadis: <HadisIcon />,
  }
  return map[name] ?? null
}

function Mandala() {
  const c = 200
  const poly = (pts: [number, number][]) => pts.map((p) => p.join(",")).join(" ")
  const square = (r: number, rot = 0) =>
    Array.from({ length: 4 }, (_, i) => {
      const a = (Math.PI / 4) * i + rot - Math.PI / 2
      return [c + r * Math.cos(a), c + r * Math.sin(a)] as [number, number]
    })
  const orbit = 168
  return (
    <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full z-0" aria-hidden="true">
      <defs>
        <radialGradient id="mandalaGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--home-mandala-center)" stopOpacity="0.7" />
          <stop offset="34%" stopColor="var(--home-mandala-glow-1)" stopOpacity="0.55" />
          <stop offset="68%" stopColor="var(--home-mandala-glow-2)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--home-mandala-glow-2)" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="mandalaCore" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--home-mandala-center)" stopOpacity="0.8" />
          <stop offset="100%" stopColor="var(--home-mandala-center)" stopOpacity="0" />
        </radialGradient>
        <filter id="mandalaGlowFilter" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3.2" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <circle cx={c} cy={c} r="196" fill="url(#mandalaGlow)" />
      <g fill="none" stroke="var(--home-mandala-ring)">
        <circle cx={c} cy={c} r={orbit} strokeWidth="0.8" opacity="0.55" />
        <circle cx={c} cy={c} r="150" strokeWidth="0.55" opacity="0.35" strokeDasharray="1 5" />
        <circle cx={c} cy={c} r="112" strokeWidth="0.6" opacity="0.4" />
        <circle cx={c} cy={c} r="84" strokeWidth="0.75" opacity="0.5" />
      </g>
      <g filter="url(#mandalaGlowFilter)">
        <path d={`M ${c} 32 A ${orbit} ${orbit} 0 0 0 84 315`} fill="none" stroke="var(--home-glow-left)" strokeWidth="1.1" strokeOpacity="0.7" />
        <path d={`M ${c} 32 A ${orbit} ${orbit} 0 0 1 316 315`} fill="none" stroke="var(--home-glow-right)" strokeWidth="1.1" strokeOpacity="0.7" />
      </g>
      <g stroke="var(--home-mandala-spoke)" strokeWidth="0.6" opacity="0.4">
        {Array.from({ length: 8 }, (_, i) => {
          const a = (Math.PI / 4) * i
          return <line key={i} x1={c + 62 * Math.cos(a)} y1={c + 62 * Math.sin(a)} x2={c + 150 * Math.cos(a)} y2={c + 150 * Math.sin(a)} />
        })}
      </g>
      <g filter="url(#mandalaGlowFilter)">
        <polygon points={poly(square(58, 0))} fill="none" stroke="var(--home-mandala-accent)" strokeWidth="1" opacity="0.85" />
        <polygon points={poly(square(58, Math.PI / 4))} fill="none" stroke="var(--home-mandala-shape)" strokeWidth="1" opacity="0.9" />
        <polygon points={poly(square(44, 0))} fill="none" stroke="var(--home-mandala-accent)" strokeWidth="0.75" opacity="0.65" />
        <polygon points={poly(square(44, Math.PI / 4))} fill="var(--home-mandala-center)" fillOpacity="0.08" stroke="var(--home-mandala-shape)" strokeWidth="0.75" opacity="0.85" />
      </g>
      <circle cx={c} cy={c} r="26" fill="url(#mandalaCore)" />
      <circle cx={c} cy={c} r="10" fill="none" stroke="var(--home-mandala-accent)" strokeWidth="0.8" opacity="0.9" />
      <circle cx={c} cy={c} r="3" fill="var(--home-mandala-center)" opacity="0.9" />
    </svg>
  )
}

export default function Page() {
  const [active, setActive] = useState(1)
  const router = useRouter()
  const rotate = (dir: number) => setActive((i) => (i + dir + ITEMS.length) % ITEMS.length)
  const onNodeClick = (idx: number) => {
    const item = ITEMS[idx]
    if (!item) return
    if (idx === active) router.push(item.href)
    else setActive(idx)
  }

  const radius = 42
  return (
    <main className="relative min-h-[calc(100vh-56px)] overflow-hidden flex items-center justify-center px-4 py-6 transition-colors duration-300" style={{ background: "var(--home-bg-to)", color: "var(--home-fg)" }}>
      <div className="pointer-events-none absolute inset-0 transition-all duration-300" style={{ background: "radial-gradient(ellipse 70% 55% at 50% 35%, var(--home-bg-from) 0%, var(--home-bg-mid) 35%, var(--home-bg-to) 75%)" }} />
      <svg className="pointer-events-none absolute inset-0 z-0 w-full h-full transition-opacity duration-300" style={{ opacity: "var(--home-pattern-opacity)" }} aria-hidden="true">
        <defs>
          <pattern id="arab" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
            <g fill="none" stroke="var(--home-pattern)" strokeWidth="0.8">
              <rect x="48" y="48" width="64" height="64" />
              <rect x="48" y="48" width="64" height="64" transform="rotate(45 80 80)" />
              <circle cx="80" cy="80" r="43" />
              <circle cx="80" cy="80" r="9" />
              <path d="M80 0 L88 8 L80 16 L72 8 Z M160 80 L152 88 L144 80 L152 72 Z M80 160 L72 152 L80 144 L88 152 Z M0 80 L8 72 L16 80 L8 88 Z" />
            </g>
          </pattern>
          <radialGradient id="patFade" cx="50%" cy="35%" r="60%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="patMask"><rect width="100%" height="100%" fill="url(#patFade)" /></mask>
        </defs>
        <rect width="100%" height="100%" fill="url(#arab)" mask="url(#patMask)" />
      </svg>
      <svg className="pointer-events-none absolute left-0 bottom-0 w-56 h-56 sm:w-72 sm:h-72 opacity-40" viewBox="0 0 200 200" fill="none" style={{ color: "var(--home-ornament)" }} stroke="currentColor" strokeWidth="0.8" aria-hidden="true">
        <path d="M-10 200 L60 130 L60 80 L100 40 L140 80 L140 130 L200 200" />
        <path d="M-10 170 L50 110 L50 80 L100 30 L150 80 L150 110 L210 170" />
        <path d="M20 200 L60 160 L100 200 L140 160 L180 200" />
        <path d="M60 130 L100 90 L140 130 L100 170 Z" />
        <circle cx="100" cy="130" r="18" />
        <path d="M100 40 L100 10 M60 80 L30 80 M140 80 L170 80" />
      </svg>
      <svg className="pointer-events-none absolute right-0 bottom-0 w-56 h-56 sm:w-72 sm:h-72 opacity-40 scale-x-[-1]" viewBox="0 0 200 200" fill="none" style={{ color: "var(--home-ornament)" }} stroke="currentColor" strokeWidth="0.8" aria-hidden="true">
        <path d="M-10 200 L60 130 L60 80 L100 40 L140 80 L140 130 L200 200" />
        <path d="M-10 170 L50 110 L50 80 L100 30 L150 80 L150 110 L210 170" />
        <path d="M20 200 L60 160 L100 200 L140 160 L180 200" />
        <path d="M60 130 L100 90 L140 130 L100 170 Z" />
        <circle cx="100" cy="130" r="18" />
        <path d="M100 40 L100 10 M60 80 L30 80 M140 80 L170 80" />
      </svg>

      <div className="relative w-full max-w-[760px] mx-auto">
        <div className="relative mx-auto w-full max-w-[620px] min-h-[660px] sm:min-h-[740px] pt-10 sm:pt-12 pb-10 px-6">
          <svg className="absolute inset-0 w-full h-full z-0" viewBox="0 0 620 760" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="archFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--home-arch-fill-top)" />
                <stop offset="45%" stopColor="var(--home-arch-fill-mid)" />
                <stop offset="100%" stopColor="var(--home-arch-fill-bot)" />
              </linearGradient>
              <linearGradient id="archFill2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--home-arch-fill2-top)" />
                <stop offset="100%" stopColor="var(--home-arch-fill2-bot)" />
              </linearGradient>
              <linearGradient id="archRim" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="var(--home-arch-rim-teal)" />
                <stop offset="48%" stopColor="var(--home-arch-edge)" />
                <stop offset="100%" stopColor="var(--home-arch-rim-gold)" />
              </linearGradient>
              <filter id="archGlow" x="-5%" y="-2%" width="110%" height="106%">
                <feGaussianBlur stdDeviation="6" result="b" />
                <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
              </filter>
              <filter id="innerGlow" x="-10%" y="-5%" width="120%" height="110%">
                <feGaussianBlur stdDeviation="10" result="b" />
                <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
              </filter>
              <filter id="archShadow" x="-10%" y="-5%" width="120%" height="110%">
                <feGaussianBlur stdDeviation="8" />
              </filter>
            </defs>
            <path d="M68 764 L68 299 Q68 172 168 120 Q230 92 274 64 L310 26" fill="var(--home-arch-shadow)" filter="url(#archShadow)" />
            <path d="M70 760 L70 300 Q70 170 170 120 Q230 95 270 70 L310 30 L350 70 Q390 95 450 120 Q550 170 550 300 L550 760 Z" fill="none" stroke="url(#archRim)" strokeWidth="2.4" opacity="0.8" filter="url(#archGlow)" />
            <path d="M52 760 L52 295 Q52 155 160 102 Q225 76 272 48 L310 12 L348 48 Q395 76 460 102 Q568 155 568 295 L568 760 Z" fill="var(--home-arch-fill-top)" stroke="var(--home-arch-outer-stroke)" strokeWidth="2.5" />
            <path d="M72 760 L72 302 Q72 175 172 124 Q232 100 274 74 L310 38 L346 74 Q388 95 448 124 Q548 175 548 302 L548 760 Z" fill="url(#archFill2)" stroke="var(--home-arch-mid-stroke)" strokeWidth="1.5" />
            <path d="M92 760 L92 310 Q92 195 185 145 Q242 122 280 96 L310 64 L340 96 Q378 122 435 145 Q528 195 528 310 L528 760 Z" fill="url(#archFill)" stroke="var(--home-arch-inner-stroke)" strokeWidth="1" opacity="0.95" />
            <path d="M104 760 L104 316 Q104 208 192 160 Q246 138 284 112 L310 84 L336 112 Q374 138 428 160 Q516 208 516 316 L516 760 Z" fill="none" stroke="var(--home-arch-edge)" strokeWidth="0.8" opacity="0.45" />
            <path d="M60 760 L60 297 Q60 159 164 105 Q228 80 274 52 L310 18" fill="none" stroke="var(--home-arch-rim-teal)" strokeWidth="1.2" opacity="0.5" />
            <path d="M560 760 L560 297 Q560 159 456 105 Q392 80 346 52 L310 18" fill="none" stroke="var(--home-arch-rim-gold)" strokeWidth="1.2" opacity="0.55" />
            <ellipse cx="310" cy="360" rx="170" ry="200" fill="var(--home-arch-ambient)" style={{ opacity: "var(--home-arch-ambient-opacity)" }} filter="url(#innerGlow)" />
            <g transform="translate(310,58)" fill="none" stroke="var(--home-arch-top)" strokeWidth="0.9" opacity="0.8">
              <path d="M0-28 L8-14 L24-14 L11-4 L16 12 L0 2 L-16 12 L-11-4 L-24-14 L-8-14 Z" />
              <circle cx="0" cy="-4" r="4" />
            </g>
            <g stroke="var(--home-arch-edge)" strokeWidth="0.8" fill="none" opacity="0.45">
              <path d="M120 300 L120 260 L150 230" /><path d="M500 300 L500 260 L470 230" />
              <path d="M135 290 L135 262 L160 240" /><path d="M485 290 L485 262 L460 240" />
            </g>
          </svg>

          <div className="relative z-10 flex flex-col items-center">
            <h1 className="font-serif text-[22px] sm:text-[28px] font-bold tracking-wide mt-6 sm:mt-10 mb-2 text-center font-display-serif transition-colors duration-300" style={{ color: "var(--home-title)" }}>
              Pendamping Ibadah
            </h1>

            <div className="relative w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] mt-4 sm:mt-6">
              <Mandala />
              {ITEMS.map((item, i) => {
                const slot = SLOT_OF[i] ?? 0
                const angle = (slot * STEP - 90) * (Math.PI / 180)
                const left = 50 + radius * Math.cos(angle)
                const top = 50 + radius * Math.sin(angle)
                const isActive = i === active
                return (
                  <button
                    key={item.label}
                    onClick={() => onNodeClick(i)}
                    className="absolute flex flex-col items-center gap-2 outline-none"
                    style={{ left: `${left}%`, top: `${top}%`, transform: "translate(-50%, -50%)" }}
                    aria-label={item.label}
                    aria-current={isActive ? "true" : undefined}
                  >
<span
                      className="flex items-center justify-center rounded-full border w-14 h-14 transition-all duration-300"
                      style={isActive ? {
                        borderColor: "emerald-400/70", background: "emerald-950/70",
                        color: "emerald-400", boxShadow: "0 0 20px rgba(52,211,153,0.35)"
                      } : {
                        borderColor: "white/10", background: "#0b1a16/80",
                        color: "slate-200/85"
                      }}
                    >
                      <NodeIcon name={item.icon} active={isActive} />
                    </span>
                    <span className="text-[11px] sm:text-[13px] whitespace-nowrap tracking-wide transition-colors duration-300" style={{ color: isActive ? "var(--home-node-active-label)" : "var(--home-node-label)", fontWeight: isActive ? 600 : 500 }}>
                      {item.label}
                    </span>
                  </button>
                )
              })}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full blur-2xl pointer-events-none transition-colors duration-300" style={{ background: "var(--home-center-glow)" }} />
            </div>

            <div className="mt-6 sm:mt-8 flex flex-col items-center gap-4">
              <p className="text-[15px] sm:text-base font-semibold tracking-wide transition-colors duration-300" style={{ color: "var(--home-title)" }}>{ITEMS[active]?.label}</p>
              <div className="flex items-center gap-2">
                <button onClick={() => rotate(-1)} aria-label="Sebelumnya" className="w-8 h-8 rounded-[6px] border flex items-center justify-center transition-all duration-300 cursor-pointer" style={{ background: "var(--home-nav-bg)", borderColor: "var(--home-nav-border)", color: "var(--home-nav-icon)" }}
                  onMouseEnter={e => { e.currentTarget.style.background = "var(--home-nav-hover)"; e.currentTarget.style.borderColor = "var(--home-nav-hover-border)" }}
                  onMouseLeave={e => { e.currentTarget.style.background = "var(--home-nav-bg)"; e.currentTarget.style.borderColor = "var(--home-nav-border)" }}>
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
                </button>
                <button onClick={() => rotate(1)} aria-label="Berikutnya" className="w-8 h-8 rounded-[6px] border flex items-center justify-center transition-all duration-300 cursor-pointer" style={{ background: "var(--home-nav-bg)", borderColor: "var(--home-nav-border)", color: "var(--home-nav-icon)" }}
                  onMouseEnter={e => { e.currentTarget.style.background = "var(--home-nav-hover)"; e.currentTarget.style.borderColor = "var(--home-nav-hover-border)" }}
                  onMouseLeave={e => { e.currentTarget.style.background = "var(--home-nav-bg)"; e.currentTarget.style.borderColor = "var(--home-nav-border)" }}>
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
