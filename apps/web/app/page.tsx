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
      <path d="M5.0812 1.75H18.9188a2.5625 2.5625 0 0 1 2.5625 2.5625V19.9438a2.3063 2.3063 0 0 1 -2.3063 2.3063H5.0812a2.5625 2.5625 0 0 1 -2.5625 -2.5625V4.3125a2.5625 2.5625 0 0 1 2.5625 -2.5625Z"/>
  <path d="M2.5187 17.6375H19.175a2.3063 2.3063 0 0 1 2.3063 2.3063"/>
  <path d="M12 5.0812c1.845 1.23 3.075 2.665 3.075 4.6125V14.3063H8.925V9.6938c0 -1.9475 1.23 -3.3825 3.075 -4.6125Z"/>

    </svg>
  )
}
function TasbihIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="8.064" cy="15.1468" r="1.558"/>
  <circle cx="5.0402" cy="12.5228" r="1.558"/>
  <circle cx="4.292" cy="8.638" r="1.558"/>
  <circle cx="6.3727" cy="5.2555" r="1.558"/>
  <circle cx="10.0013" cy="3.5232" r="1.558"/>
  <circle cx="14.009" cy="3.5232" r="1.558"/>
  <circle cx="17.6273" cy="5.2657" r="1.558"/>
  <circle cx="19.708" cy="8.6483" r="1.558"/>
  <circle cx="18.9598" cy="12.533" r="1.558"/>
  <circle cx="15.9258" cy="15.1468" r="1.558"/>
  <circle cx="12" cy="16.4895" r="1.558"/>
  <path d="M12 18.2422c-0.3895 1.4658 -2.542 1.4658 -3.1263 3.608"/>
  <path d="M12 18.2422c0.2973 1.558 -0.1948 2.3473 -0.1948 3.9975"/>

    </svg>
  )
}
function MuratalIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4.3125 9.95V9.4375a7.6873 7.6873 0 0 1 15.375 0V9.95"/>
  <rect x="2.775" y="7.3875" width="3.075" height="4.1" rx="1.5375" fill="currentColor"/>
  <rect x="18.15" y="7.3875" width="3.075" height="4.1" rx="1.5375" fill="currentColor"/>
  <path d="M1.75 17.0225C6.055 17.33 9.4375 19.175 12 22.25c2.5625 -3.075 5.945 -4.92 10.25 -5.2275"/>
  <path d="M3.595 17.1763L3.8512 14.5625C7.49 14.9725 10.0525 16.715 12 19.0725c1.9475 -2.3575 4.51 -4.1 8.1488 -4.51l0.2563 2.6138"/>

    </svg>
  )
}
function DoaIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M3.8 7.5156V5.3375A1.1529 1.1529 0 0 1 6.1062 5.3375V3.8A1.1529 1.1529 0 0 1 8.4125 3.8V4.825A1.1529 1.1529 0 0 1 10.7188 4.825V16.8688A4.4841 4.4841 0 0 1 1.75 16.8688V10.8469A1.0248 1.0248 0 0 1 3.8 10.8469V13.6656C5.153 13.6656 6.26 15.4983 6.26 16.9969"/>
  <path d="M6.1062 5.3375V9.5656"/>
  <path d="M8.4125 4.825V9.5656"/>
  <path d="M20.2 7.5156V5.3375A1.1529 1.1529 0 0 0 17.8938 5.3375V3.8A1.1529 1.1529 0 0 0 15.5875 3.8V4.825A1.1529 1.1529 0 0 0 13.2813 4.825V16.8688A4.4841 4.4841 0 0 0 22.25 16.8688V10.8469A1.0248 1.0248 0 0 0 20.2 10.8469V13.6656C18.847 13.6656 17.74 15.4983 17.74 16.9969"/>
  <path d="M17.8938 5.3375V9.5656"/>
  <path d="M15.5875 4.825V9.5656"/>

    </svg>
  )
}
function TajwidIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M7.3875 5.7475L9.13 2.8775C10.8725 4.1075 13.845 5.03 16.6125 2.0062"/>
  <path d="M2.8775 9.1812v0.9225a1.076 1.076 0 0 0 2.1525 0v-0.9225v0.9225a1.076 1.076 0 0 0 2.1525 0v-0.9225"/>
  <path d="M10.155 7.9V7.1313L14.9725 7.5413C12.3075 8.4125 9.54 9.95 9.54 12.1025C9.54 13.7425 10.975 14.255 12.615 14.2038C13.7425 14.1525 14.7675 13.845 15.5875 13.2813"/>
  <path d="M12.615 11.59h0.0103"/>
  <path d="M21.5325 9.2325c-1.1787 -0.5638 -2.6137 -0.615 -3.895 -0.205c1.23 0.41 2.3575 1.2813 2.9213 2.665"/>
  <path d="M1.75 17.0225C6.055 17.33 9.4375 19.175 12 22.25c2.5625 -3.075 5.945 -4.92 10.25 -5.2275"/>
  <path d="M3.595 17.1763L3.8512 14.5625C7.49 14.9725 10.0525 16.715 12 19.0725c1.9475 -2.3575 4.51 -4.1 8.1488 -4.51l0.2563 2.6138"/>

    </svg>
  )
}
function AsbabunNuzulIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M14.7675 4.7225A2.87 2.87 0 1 0 10.8725 7.49C11.59 7.9 12 8.515 12 9.335V13.025"/>
  <path d="M9.4375 10.4625L12 13.025l2.5625 -2.5625"/>
  <path d="M1.75 17.0225C6.055 17.33 9.4375 19.175 12 22.25c2.5625 -3.075 5.945 -4.92 10.25 -5.2275"/>
  <path d="M3.595 17.1763L3.8512 14.5625C7.49 14.9725 10.0525 16.715 12 19.0725c1.9475 -2.3575 4.51 -4.1 8.1488 -4.51l0.2563 2.6138"/>

    </svg>
  )
}
function HadithIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M1.75 16.6125a2.05 2.05 0 0 0 2.05 2.05h13.8375l3.5875 3.5875V3.8a2.05 2.05 0 0 0 -2.05 -2.05H3.8a2.05 2.05 0 0 0 -2.05 2.05Z"/>
  <path d="M8.4125 4.62v7.175"/>
  <path d="M11.5285 11.795V9.95"/>
  <path d="M14.4703 11.795V9.54a1.8345 1.8345 0 0 1 3.6695 0v2.255H6.383C5.3785 11.795 4.825 12.615 4.825 13.64C4.825 14.665 5.3785 15.485 6.383 15.485H17.9655"/>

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

