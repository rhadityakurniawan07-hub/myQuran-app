"use client"
import { useState, useRef } from "react"
import Link from "next/link"

const ITEMS = [
  { label: "Al-Qur'an", href: "/quran" },
  { label: "Dzikir", href: "/zikir" },
  { label: "Muratal", href: "/murottal" },
  { label: "Doa", href: "/doa" },
  { label: "Hukum Tajwid", href: "/tajwid" },
  { label: "Asbabun Nuzul", href: "/asbabun-nuzul" },
  { label: "Hadis", href: "/hadith" },
]

const STEP = 360 / ITEMS.length

function QuranIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      <path d="M8 7h8" />
      <path d="M8 11h8" />
      <path d="M8 15h5" />
    </svg>
  )
}
function TasbihIcon({ className }: { className?: string }) {
  const beads: [number, number][] = [[45, 26], [43, 32.5], [38.5, 37], [32, 39], [25.5, 37], [20.7, 32.5], [19, 26], [20.7, 19.5], [25.5, 15], [32, 13], [38.5, 15], [43, 19.5]]
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" className={className} aria-hidden="true">
      {beads.map(([cx, cy], i) => (<circle key={i} cx={cx} cy={cy} r={2} />))}
      <circle cx="32" cy="43" r="2.5" />
    </svg>
  )
}
function MuratalIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M11 5L6 9H2v6h4l5 4V5z" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7" />
      <path d="M18 6a8 8 0 0 1 0 12" />
    </svg>
  )
}
function DoaIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 6v12" />
    </svg>
  )
}
function TajwidIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 6h16" />
      <path d="M4 12h16" />
      <path d="M4 18h10" />
      <path d="M18 16l2 2 2-2" />
    </svg>
  )
}
function AsbabunNuzulIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <path d="M12 11v6" />
      <path d="M9 14h6" />
    </svg>
  )
}
function HadithIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 4h16v16H4z" />
      <path d="M8 8h8" />
      <path d="M8 12h8" />
      <path d="M8 16h5" />
    </svg>
  )
}
const ICONS = [QuranIcon, TasbihIcon, MuratalIcon, DoaIcon, TajwidIcon, AsbabunNuzulIcon, HadithIcon] as const

export default function Page() {
  const [activeIndex, setActiveIndex] = useState(0)
  const wheelRef = useRef<HTMLDivElement>(null)

  const rotate = (dir: number) => setActiveIndex(i => (i + dir + ITEMS.length) % ITEMS.length)

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") rotate(-1)
    if (e.key === "ArrowRight") rotate(1)
  }

  return (
    <main className="min-h-screen bg-[#fdfbf7] text-gray-900 dark:bg-slate-950 dark:text-slate-100 flex flex-col items-center justify-center px-6">
      <h1 className="mb-10 font-serif text-xl font-bold">Pendamping Ibadah</h1>
      <div ref={wheelRef} tabIndex={0} onKeyDown={handleKey} className="relative w-72 h-72 sm:w-96 sm:h-96 outline-none mx-auto">
        <div
          className="absolute inset-0 transition-transform duration-300 ease-out"
          style={{ transform: `rotate(${-activeIndex * STEP}deg)` }}
        >
          {ITEMS.map((item, i) => {
            const Icon = ICONS[i] as any
            const angle = i * STEP
            const isActive = i === activeIndex
            return (
              <div
                key={item.href}
                className="absolute left-1/2 top-1/2"
                style={{ transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-140px) rotate(${-angle + activeIndex * STEP}deg)` }}
              >
                <Link
                  href={isActive ? item.href : "#"}
                  onClick={e => { if (!isActive) { e.preventDefault(); setActiveIndex(i) } }}
                  className={`flex flex-col items-center gap-1 transition-all ${isActive ? "scale-125 text-emerald-600 dark:text-emerald-300" : "scale-90 opacity-60"}`}
                >
                  <span className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full border flex items-center justify-center ${isActive ? "border-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 shadow-[0_0_20px_rgba(16,185,129,0.5)]" : "border-emerald-300/40 bg-white/60 dark:bg-slate-900/40"}`}>
                    <Icon className="w-7 h-7 sm:w-8 sm:h-8" />
                  </span>
                  <span className={`text-xs sm:text-sm mt-1 whitespace-nowrap ${isActive ? "font-semibold opacity-100" : "opacity-70"}`}>
                    {item.label}
                  </span>
                </Link>
              </div>
            )
          })}
        </div>
      </div>
      <p className="mt-6 font-semibold text-lg">{ITEMS[activeIndex]!.label}</p>
      <div className="flex gap-4 mt-4">
        <button onClick={() => rotate(-1)} className="px-4 py-2 rounded-lg border">‹</button>
        <button onClick={() => rotate(1)} className="px-4 py-2 rounded-lg border">›</button>
      </div>
    </main>
  )
}
