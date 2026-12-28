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
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M32 22c-6-4-13.5-4.5-20-1.5v25c6.5-3 14-2.5 20 1.5" />
      <path d="M32 22c6-4 13.5-4.5 20-1.5v25c-6.5-3-14-2.5-20 1.5" />
      <path d="M32 22v25" />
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
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M32 37c-5.5-3.5-11.5-4-17-1.8v15c5.5-2.2 11.5-1.7 17 1.8" />
      <path d="M32 37c5.5-3.5 11.5-4 17-1.8v15c-5.5-2.2-11.5-1.7-17 1.8" />
      <path d="M32 37v15" />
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
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 5v16" />
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    </svg>
  )
}
function AsbabunNuzulIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M15 12h-5" />
      <path d="M19 17V5a2 2 0 0 0-2-2H4" />
    </svg>
  )
}
function HadithIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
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
