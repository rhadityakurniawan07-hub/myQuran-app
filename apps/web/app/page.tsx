"use client"
import { useState, useRef } from "react"
import Link from "next/link"

const ITEMS = [
  { label: "Dzikir", href: "/zikir" },
  { label: "Al-Qur'an", href: "/quran" },
  { label: "Hadis", href: "/hadith" },
  { label: "Asbabun Nuzul", href: "/asbabun-nuzul" },
  { label: "Murattal", href: "/murottal" },
  { label: "Doa", href: "/doa" },
  { label: "Hukum Tajwid", href: "/tajwid" },
]
const ICONS = [TasbihIcon, QuranIcon, HadithIcon, AsbabunNuzulIcon, MuratalIcon, DoaIcon, TajwidIcon] as const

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




export default function Page() {
  const [activeIndex, setActiveIndex] = useState(0)
  const rotate = (dir: number) => setActiveIndex(i => (i + dir + ITEMS.length) % ITEMS.length)
  const active = ITEMS[activeIndex]
  const positions = [
    { top: "6%", left: "50%" },
    { top: "20%", left: "16%" },
    { top: "50%", left: "4%" },
    { top: "80%", left: "16%" },
    { top: "20%", left: "84%" },
    { top: "50%", left: "96%" },
    { top: "80%", left: "84%" },
  ]
  return (
    <main className="relative h-screen w-screen overflow-hidden flex flex-col bg-[#070d13] text-slate-100 dark:bg-[#070d13]">
      <div className="mihrab-backdrop absolute inset-0 z-0 pointer-events-none overflow-hidden" />
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4">
        <h1 className="mb-6 font-serif text-2xl sm:text-3xl font-bold text-[#e5c88d]">Pendamping Ibadah</h1>
        <div className="relative w-[min(420px,80vw)] aspect-square">
          <div className="absolute inset-0 rounded-full border border-[#d4b475]/30" />
          <div className="absolute inset-[18%] rounded-full border border-[#d4b475]/20" />
          {ITEMS.map((it, i) => {
            const Icon = ICONS[i] as any
            const isActive = i === activeIndex
            const pos = positions[i]
            return (
              <button
                key={it.label}
                onClick={() => setActiveIndex(i)}
                className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1"
                style={{ top: pos!.top, left: pos!.left }}
              >
                <span className={`flex items-center justify-center rounded-full w-12 h-12 border transition-all ${isActive ? "bg-[#10b981] border-[#34d399] shadow-[0_0_18px_#10b981]" : "bg-white/10 border-white/20"}`}>
                  <Icon className="w-6 h-6" />
                </span>
                <span className={`text-[10px] sm:text-xs ${isActive ? "text-[#e2d1a8] font-semibold" : "text-slate-400"}`}>{it.label}</span>
              </button>
            )
          })}
        </div>
        <div className="mt-6 flex flex-col items-center gap-3">
          <span className="text-base text-[#cbd5e1]">{active!.label}</span>
          <div className="flex gap-2">
            <button onClick={() => rotate(-1)} className="w-9 h-9 rounded-lg bg-[#15222d] border border-[#2c4354] text-[#9fb3c8]">&lt;</button>
            <button onClick={() => rotate(1)} className="w-9 h-9 rounded-lg bg-[#15222d] border border-[#2c4354] text-[#9fb3c8]">&gt;</button>
          </div>
        </div>
      </div>
    </main>
  )
}

