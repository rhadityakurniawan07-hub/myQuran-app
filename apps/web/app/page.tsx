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

function TasbihIcon() {
  return (
    <svg viewBox="0 0 48 48" className="w-[22px] h-[22px] sm:w-6 sm:h-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="24" cy="24" r="14" />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2 - Math.PI / 2
        const x = 24 + 14 * Math.cos(a)
        const y = 24 + 14 * Math.sin(a)
        return <circle key={i} cx={x} cy={y} r="1.6" />
      })}
      <path d="M24 38v6" />
      <circle cx="24" cy="44" r="1.6" />
    </svg>
  )
}

function QuranIcon() {
  return (
    <svg viewBox="0 0 48 48" className="w-[22px] h-[22px] sm:w-6 sm:h-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 14c0-2 1.5-3 3.5-3H22c1.5 0 2 .8 2 2v18c0-1.2-.5-2-2-2H9.5C7.5 29 6 30 6 32V14z" />
      <path d="M42 14c0-2-1.5-3-3.5-3H26c-1.5 0-2 .8-2 2v18c0-1.2.5-2 2-2h12.5c2 0 3.5 1 3.5 3V14z" />
      <path d="M24 13v18" />
      <path d="M14 22h6M14 25h4M30 22h6M30 25h4" />
      <path d="M10 33l-6 6h14l-4-6M38 33l6 6H30l4-6" />
    </svg>
  )
}

function MurattalIcon() {
  return (
    <svg viewBox="0 0 48 48" className="w-[22px] h-[22px] sm:w-6 sm:h-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10 20a14 14 0 0 1 28 0" />
      <rect x="6" y="20" width="6" height="12" rx="2" />
      <rect x="36" y="20" width="6" height="12" rx="2" />
      <path d="M20 24v8M24 20v16M28 24v8M16 26v4M32 26v4" />
    </svg>
  )
}

function HadisIcon() {
  return (
    <svg viewBox="0 0 48 48" className="w-[22px] h-[22px] sm:w-6 sm:h-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="10" y="8" width="22" height="28" rx="2" />
      <path d="M10 8v28" />
      <path d="M16 16c2-2 6-2 8 0" />
      <circle cx="20" cy="20" r="1.2" />
      <path d="M14 30h12M14 33h8" />
      <rect x="14" y="36" width="22" height="4" rx="1" />
      <path d="M20 32v4" />
    </svg>
  )
}

function DoaIcon() {
  return (
    <svg viewBox="0 0 48 48" className="w-[22px] h-[22px] sm:w-6 sm:h-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 40V30c0-2-1-3-2.5-4L10 24c-1-.8-1.2-2-.4-2.8.8-.8 2-.6 2.8.3l3 3.2c.4-3 1.4-6 2.6-8 .4-.7 1.2-1 1.9-.6.7.4.9 1.2.6 1.9l-1.2 2.6" />
      <path d="M32 40V30c0-2 1-3 2.5-4L38 24c1-.8 1.2-2 .4-2.8-.8-.8-2-.6-2.8.3l-3 3.2c-.4-3-1.4-6-2.6-8-.4-.7-1.2-1-1.9-.6-.7.4-.9 1.2-.6 1.9l1.2 2.6" />
      <path d="M24 30v-6" />
    </svg>
  )
}

function AsbabIcon() {
  return (
    <svg viewBox="0 0 48 48" className="w-[22px] h-[22px] sm:w-6 sm:h-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 34c3-2 7-2 10 0l6 3 6-3c3-2 7-2 10 0" />
      <path d="M8 16c3-2 7-2 10 0l6 3 6-3c3-2 7-2 10 0v18" />
      <path d="M8 16v18" />
      <path d="M24 8v6" />
      <path d="M21 11l3-3 3 3" />
      <path d="M18 12h12" opacity="0.6" />
    </svg>
  )
}

function TajwidIcon() {
  return (
    <svg viewBox="0 0 48 48" className="w-[22px] h-[22px] sm:w-6 sm:h-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 26c2-6 6-10 10-10 2 0 3 1 3 2.5 0 1.2-.8 2-2 2.2" />
      <path d="M14 12c1.5-2 3.5-3 5.5-3 3 0 4.5 2 4.5 4.5 0 1.8-1 3-2.8 3.5" />
      <circle cx="13" cy="9" r="0.8" fill="currentColor" stroke="none" />
      <path d="M30 34v-14M34 36v-18M38 32v-10M42 30v-6" />
    </svg>
  )
}

function NodeIcon({ name }: { name: string; active: boolean }) {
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
  const r1 = 118
  const r2 = 86
  const pts = (r: number) => Array.from({ length: 8 }, (_, i) => { const a = (Math.PI / 4) * i - Math.PI / 2; return [200 + r * Math.cos(a), 200 + r * Math.sin(a)] as [number, number] })
  const outer = pts(r1)
  const inner = pts(r2)
  const poly = (p: [number, number][]) => p.map(x => x.join(",")).join(" ")
  const ring = "var(--home-mandala-ring)"
  const shape = "var(--home-mandala-shape)"
  const spoke = "var(--home-mandala-spoke)"
  const accent = "var(--home-mandala-accent)"
  return (
    <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full" aria-hidden="true">
      <defs>
        <filter id="glowG" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        <filter id="glowA" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        <radialGradient id="centerGlow" cx="50%" cy="45%" r="50%">
          <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
          <stop offset="60%" stopColor="#059669" stopOpacity="0.10" />
          <stop offset="100%" stopColor="#059669" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="200" r="155" fill="url(#centerGlow)" />
      <circle cx="200" cy="200" r="150" fill="none" stroke={ring} strokeWidth="0.8" />
      <circle cx="200" cy="200" r="86" fill="none" stroke={ring} strokeWidth="0.8" />
      <polygon points={poly(outer)} fill="none" stroke={shape} strokeWidth="0.8" />
      <polygon points={poly(pts(r1).map(([x,y],i)=>{ const a=(Math.PI/4)*i - Math.PI/2 + Math.PI/8; return [200+r1*Math.cos(a),200+r1*Math.sin(a)] as [number,number] }))} fill="none" stroke={shape} strokeWidth="0.8" />
      <polygon points={poly(inner)} fill="none" stroke={shape} strokeWidth="0.7" />
      {outer.map(([x,y],i)=> <line key={i} x1={200} y1={200} x2={x} y2={y} stroke={spoke} strokeWidth="0.6" />)}
      <g filter="url(#glowG)">
        <path d="M 200 50 A 150 150 0 0 0 70 290" fill="none" stroke="var(--home-glow-left)" strokeWidth="1.2" strokeOpacity="0.75" />
        <path d="M 200 82 A 118 118 0 0 0 98 272" fill="none" stroke="var(--home-glow-left)" strokeWidth="0.8" strokeOpacity="0.5" />
      </g>
      <g filter="url(#glowA)">
        <path d="M 200 50 A 150 150 0 0 1 330 290" fill="none" stroke="var(--home-glow-right)" strokeWidth="1.2" strokeOpacity="0.75" />
        <path d="M 200 82 A 118 118 0 0 1 302 272" fill="none" stroke="var(--home-glow-right-soft)" strokeWidth="0.8" strokeOpacity="0.5" />
      </g>
      {Array.from({length:8},(_,i)=>{ const a=(Math.PI/4)*i - Math.PI/2; const x=200+150*Math.cos(a); const y=200+150*Math.sin(a); const gold = i===1||i===2||i===3; const col = gold?"var(--home-glow-right)":"var(--home-glow-left)"; return <g key={i} transform={`translate(${x},${y}) rotate(${i*45})`}><rect x={-3} y={-3} width={6} height={6} fill="none" stroke={col} strokeWidth="0.8" opacity="0.9"/><rect x={-1.2} y={-1.2} width={2.4} height={2.4} fill={col} opacity="0.8"/></g> })}
      <polygon points={poly(pts(52).map(([x,y],i)=>{ const a=(Math.PI/4)*i - Math.PI/2 + Math.PI/8; return [200+28*Math.cos(a),200+28*Math.sin(a)] as [number,number]}))} fill="none" stroke={accent} strokeWidth="0.6" opacity="0.8" />
      <polygon points={poly(Array.from({length:8},(_,i)=>{const a=(Math.PI/4)*i-Math.PI/2; return [200+52*Math.cos(a),200+52*Math.sin(a)] as [number,number]}))} fill="none" stroke={accent} strokeWidth="0.6" opacity="0.8" />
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
      <svg className="pointer-events-none absolute inset-0 w-full h-full transition-opacity duration-300" style={{ opacity: "var(--home-pattern-opacity)" }} aria-hidden="true">
        <defs>
          <pattern id="arab" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
            <g fill="none" stroke="var(--home-pattern)" strokeWidth="0.8">
              <circle cx="60" cy="60" r="28" />
              <circle cx="60" cy="60" r="12" />
              <path d="M60 32 L88 60 L60 88 L32 60 Z" />
              <path d="M60 0 L72 12 L60 24 L48 12 Z M120 60 L108 72 L96 60 L108 48 Z M60 120 L48 108 L60 96 L72 108 Z M0 60 L12 48 L24 60 L12 72 Z" />
              <path d="M32 32 Q60 48 88 32 Q72 60 88 88 Q60 72 32 88 Q48 60 32 32 Z" />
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
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 620 760" preserveAspectRatio="none" aria-hidden="true">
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
              <filter id="archGlow" x="-5%" y="-2%" width="110%" height="106%">
                <feGaussianBlur stdDeviation="6" result="b" />
                <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
              </filter>
              <filter id="innerGlow" x="-10%" y="-5%" width="120%" height="110%">
                <feGaussianBlur stdDeviation="10" result="b" />
                <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
              </filter>
            </defs>
            <path d="M70 760 L70 300 Q70 170 170 120 Q230 95 270 70 L310 30 L350 70 Q390 95 450 120 Q550 170 550 300 L550 760 Z" fill="none" stroke="var(--home-arch-glow)" strokeWidth="2" opacity="0.45" filter="url(#archGlow)" />
            <path d="M52 760 L52 295 Q52 155 160 102 Q225 76 272 48 L310 12 L348 48 Q395 76 460 102 Q568 155 568 295 L568 760 Z" fill="var(--home-arch-outer)" stroke="var(--home-arch-outer-stroke)" strokeWidth="2.5" />
            <path d="M72 760 L72 302 Q72 175 172 124 Q232 100 274 74 L310 38 L346 74 Q388 100 448 124 Q548 175 548 302 L548 760 Z" fill="url(#archFill2)" stroke="var(--home-arch-mid-stroke)" strokeWidth="1.5" />
            <path d="M92 760 L92 310 Q92 195 185 145 Q242 122 280 96 L310 64 L340 96 Q378 122 435 145 Q528 195 528 310 L528 760 Z" fill="url(#archFill)" stroke="var(--home-arch-inner-stroke)" strokeWidth="1" opacity="0.95" />
            <path d="M104 760 L104 316 Q104 208 192 160 Q246 138 284 112 L310 84 L336 112 Q374 138 428 160 Q516 208 516 316 L516 760 Z" fill="none" stroke="var(--home-arch-edge)" strokeWidth="0.8" opacity="0.45" />
            <ellipse cx="310" cy="360" rx="170" ry="200" fill="var(--home-arch-ambient)" opacity="0.05" filter="url(#innerGlow)" />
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
                      className="flex items-center justify-center rounded-full border transition-all duration-300"
                      style={isActive ? {
                        width: "clamp(64px, 9vw, 76px)", height: "clamp(64px, 9vw, 76px)",
                        borderColor: "var(--home-node-active-border)", background: "var(--home-node-active-bg)",
                        boxShadow: "var(--home-node-active-shadow)", color: "var(--home-node-active-icon)"
                      } : {
                        width: "clamp(54px, 8vw, 64px)", height: "clamp(54px, 8vw, 64px)",
                        borderColor: "var(--home-node-border)", background: "var(--home-node-bg)", color: "var(--home-node-icon)"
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
