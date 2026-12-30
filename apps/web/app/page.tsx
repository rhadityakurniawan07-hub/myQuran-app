"use client"

import { useState, useEffect, useCallback } from "react"
import { BookOpen, Moon, Sun } from "lucide-react"
import ThemeToggle from "@/components/layout/theme-toggle"
import { useTheme } from "@/components/layout/use-theme"
import { MENU_ITEMS } from "@/lib/menu-items"

// ============================================================
// COLORS & SPACING
// ============================================================
const TEAL_DARK = "#082622"
const TEAL_DEEP = "#0f3a33"
const GOLD = "#d8b56a"
const GOLD_GLOW = "rgba(216, 181, 106, 0.35)"
const GOLD_STROKE = "rgba(216, 181, 106, 0.5)"
const TEXT_PRIMARY = "#ffffff"
const TEXT_SECONDARY = "rgba(255, 255, 255, 0.7)"
const BORDER_GOLD = "rgba(216, 181, 106, 0.3)"

// Orbit radius in percentage of viewport for responsiveness
const ORBIT_RADIUS = 42 //%

const PALETTES: Record<"dark" | "light", {
  page: string
  pattern: string
  panelFrom: string
  panelTo: string
  spandrel: string
  stone: string
  gold: string
  gap: string
  neon: string
  title: string
  nodeBg: string
  nodeBorder: string
  nodeIcon: string
  nodeLabel: string
  activeBg: string
  activeBorder: string
  activeIcon: string
  activeLabel: string
  ctrlBg: string
  ctrlBorder: string
  ctrlText: string
}> = {
  dark: {
    page: "#082622",
    pattern: "#0f3a33",
    panelFrom: "#0d2c2f",
    panelTo: "#1a2f3a",
    spandrel: "#102830",
    stone: "#153545",
    gold: "#d8b56a",
    gap: "#0f3038",
    neon: "#2dd4bf",
    title: "#e8c68d",
    nodeBg: "#0f3038",
    nodeBorder: "#2a4a5c",
    nodeIcon: "#c5b396",
    nodeLabel: "#9fa8b8",
    activeBg: "#2dd4bf",
    activeBorder: "#8cfce0",
    activeIcon: "#063025",
    activeLabel: "#1b2a28",
    ctrlBg: "#102830",
    ctrlBorder: "#2a4a5c",
    ctrlText: "#c5b396",
  },
  light: {
    page: "#f0f4f5",
    pattern: "#e2e8f0",
    panelFrom: "#f8fafc",
    panelTo: "#edf2f7",
    spandrel: "#f1f5f8",
    stone: "#d6dce4",
    gold: "#d8b56a",
    gap: "#f5f0e8",
    neon: "#2dd4bf",
    title: "#1e293b",
    nodeBg: "#faf8ff",
    nodeBorder: "#cbd5e0",
    nodeIcon: "#334155",
    nodeLabel: "#475467",
    activeBg: "#0f5c4a",
    activeBorder: "#7ee8c8",
    activeIcon: "#ffffff",
    activeLabel: "#1e293b",
    ctrlBg: "#faf8ff",
    ctrlBorder: "#cbd5e0",
    ctrlText: "#334155",
  },
}

// ============================================================
// ORBIT POSITIONS (6 items at 60° intervals)
// Angles: 90° (top/12), 150° (top-left/10), 210° (bottom-left/8),
//         270° (bottom/7), 330° (bottom-right/4), 30° (top-right/2)
// ============================================================
const ORBIT_POSITIONS = [
  { left: "50%", top: "20%", deg: 90 },     // 12 o'clock - Dzikir
  { left: "42%", top: "32%", deg: 150 },    // 10 o'clock - Al-Qur'an
  { left: "58%", top: "32%", deg: 30 },     // 2 o'clock - Murattal
  { left: "42%", top: "68%", deg: 210 },    // 8 o'clock - Hadis
  { left: "50%", top: "80%", deg: 270 },    // 7 o'clock - Asbabun Nuzul
  { left: "58%", top: "68%", deg: 330 },    // 4 o'clock - Doa
  { left: "42%", top: "68%", deg: 300 },    // 5 o'clock - Hukum Tajwid
]

// ============================================================
// MENU ITEMS WITH ICON DESCRIPTIONS
// ============================================================
const menuDescriptions = {
  Dzikir: "tasbih",
  "Al-Qur'an": "book-open",
  Murattal: "headphones",
  Hadis: "hadis",
  Doa: "doa",
  "Asbabun Nuzul": "asbab",
}

// ============================================================
// DEFAULT EXPORT
// ============================================================

export default function HomePage() {
  const { theme } = useTheme()
  const t = PALETTES[theme]

  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const handleResize = () =>
      setIsSmallScreen(window.innerWidth < 768)
    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const [isSmallScreen, setIsSmallScreen] = useState(false)

  const rotate = (direction: -1 | 1) => {
    setActiveIndex((index) => (index + direction + MENU_ITEMS.length) % MENU_ITEMS.length)
  }

  const active = MENU_ITEMS[activeIndex]

  return (
    <div
      className="relative min-h-screen w-full overflow-hidden"
      style={{ background: TEAL_DARK }}
    >
      {/* ==========================================================
         TOP BAR
         ========================================================== */}
      <header
        className="absolute top-0 left-0 right-0 h-16 border-b border-white/5 backdrop-blur-sm"
        style={{ background: "rgba(8, 38, 34, 0.8)" }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 h-full">
          <div className="flex items-center gap-2">
            <BookOpen className="h-8 w-8 text-[var(--gold)]" />
            <span className="text-sm font-medium tracking-wide" style={{ color: GOLD }}>
              myQuran
            </span>
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setActiveIndex((i) => (i === 0 ? MENU_ITEMS.length - 1 : i - 1))}
              className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
              aria-label="Menu sebelumnya"
              style={{ color: GOLD, background: "transparent", border: "1px solid " + GOLD }}
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 18l-6-6l6-6" />
              </svg>
            </button>
            <button
              onClick={() => rotate(1)}
              className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
              aria-label="Menu berikutnya"
              style={{ color: GOLD, background: "transparent", border: "1px solid " + GOLD }}
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* ==========================================================
         MAIN CONTENT
         ========================================================== */}
      <main className="relative pt-20 md:pt-32 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

          {/* ==========================================================
             KOLOM KIRI: JUDUL & SUBJUDUL & MASJID SILHOUTTE
             ========================================================== */}
          <div className="col-span-1 md:col-span-1">
            <div className="space-y-6">

              {/* Judul utama dengan ornamen emas */}
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-medium tracking-[0.9em] uppercase text-[var(--gold)] leading-none">
                PENDAMPING IBADAH
              </h1>

              {/* Ornamen garis emas di bawah judul */}
              <div className="mt-2 flex items-baseline">
                <div className="w-24 border-t border-gold/40" />
                <div className="w-24 border-t border-gold/40 opacity-80" />
              </div>

              {/* Subtitle */}
              <p className="text-lg md:text-xl text-white/70 tracking-wider">
                Your Worship Companion
              </p>

              {/* Ornamen kaligrafi sederhana di bawah subtitle */}
              <div className="mt-4 flex items-end gap-2">
                <div className="w-16 h-1 border-gold/30" />
                <div className="w-16 h-1 border-gold/30 opacity-80 rotate-[30deg]" />
                <div className="w-16 h-1 border-gold/30 rotate-[60deg]" />
              </div>

              {/* Siluet Masjid di kiri bawah */}
              <div className="mt-8 flex items-end justify-center">
                <svg
                  className="w-48 h-48 text-[var(--gold)] opacity-80"
                  viewBox="0 0 200 200"
                  fill="none"
                >
                  <path
                    d="M40 80 C 40 50 70 30 100 30 C 130 30 160 50 160 80 C 160 130 130 150 100 150 C 70 150 40 130 40 80 Z"
                    stroke="currentColor"
                    strokeWidth={2}
                    fill={GOLD_GLOW}
                  />
                  <path
                    d="M60 60 L 60 40 M80 60 L 80 40 M100 60 L 100 40 M120 60 L 120 40 M140 60 L 140 40"
                    stroke="currentColor"
                    strokeWidth={1}
                    opacity={0.7}
                  />
                  <circle cx="100" cy="100" r="2" fill={GOLD} />
                  <circle cx="100" cy="80" r="1.5" fill={GOLD} />
                  <circle cx="100" cy="120" r="1.5" fill={GOLD} />
                </svg>
              </div>
            </div>
          </div>

          {/* ==========================================================
             KOLOM KANAN: RADIAL ORBIT NAVIGASI
             ========================================================== */}
          <div className="col-span-1 md:col-span-1">
            <div className="relative min-h-[400]">
              {/* Central Golden Star / Orb */}
              <div
                className="absolute inset-0 flex items-center justify-center"
              >
                <svg
                  width="360"
                  height="360"
                  viewBox="0 0 360 360"
                  preserveAspectRatio="xMidYMid"
                >
                  {/* 8-pointed star geometry - girih pattern */}
                  <g stroke={GOLD} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    {/* Primary 8-pointed star */}
                    <line x1="180" y1="30" x2="180" y2="110" />
                    <line x1="30" y1="180" x2="110" y2="180" />
                    <line x1="330" y1="180" x2="250" y2="180" />
                    <line x1="180" y1="330" x2="180" y2="250" />
                    {/* Secondary cross lines */}
                    <line x1="180" y1="90" x2="180" y2="270" />
                    <line x1="90" y1="180" x2="270" y2="180" />
                    <line x1="180" y1="180" x2="90" y2="270" />
                    <line x1="180" y1="180" x2="270" y2="90" />
                    {/* Inner circle */}
                    <circle cx="180" cy="180" r="80" fill={TEAL_DARK} stroke={GOLD} strokeWidth={4} />
                    {/* Inner glow */}
                    <circle cx="180" cy="180" r="110" fill="none" stroke={GOLD} strokeWidth="1" opacity={0.3} />
                  </g>
                </svg>
              </div>

              {/* Menu Items in Orbit */}
              {MENU_ITEMS.map((item, index) => {
                const pos = ORBIT_POSITIONS[index]!
                const isActive = index === activeIndex

                // Calculate transform based on position
                const rotation = pos.deg - 90 // adjust for CSS transform origin

                return (
                  <div
                    key={item.id}
                    className="absolute pointer-events-none"
                    style={{
                      left: pos.left,
                      top: pos.top,
                      transform: `translate(-50%, -50%) rotate(${rotation}deg)`,
                      opacity: isActive ? 1 : 0.5,
                      transition: "opacity 0.2s, left 0.2s, top 0.2s",
                    }}
                  >
                    <div
                      className="relative w-20 h-20 rounded-2xl border border-[var(--border-gold)] bg-white/10 backdrop-blur-sm group hover:border-opacity-100"
                      style={{
                        boxShadow: isActive
                          ? `0 0 35 ${GOLD_GLOW}`
                          : "0 4 16 rgba(0,0,0,0.3)",
                        transition: "box-shadow 0.2s",
                      }}
                    >
                      <div
                        className="absolute inset-0 flex items-center justify-center"
                        style={{
                          padding: "4px",
                        }}
                      >
                        <svg
                          className="h-8 w-8 group-hover:text-[var(--gold)] transition-colors"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={1.5}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path
                            d="M12 7v14M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"
                          />
                        </svg>
                      </div>
                      <div className="absolute bottom-1 left-1/2 -translate-x-1/2 text-xs text-white/60">
                        {item.label}
                      </div>
                    </div>
                  </div>
                )
              })}

              {/* Navigation Arrows */}
              <div className="absolute -inset-2 flex items-center justify-center pointer-events-auto">
                <button
                  onClick={() => rotate(-1)}
                  className="absolute -top-4 left-1/2 -translate-x-1/2 h-12 w-12 rounded-full bg-[var(--gold)] text-[TEAL_DARK] flex items-center justify-center text-lg font-medium hover:bg-opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
                  aria-label="Menu sebelumnya"
                >
                  ←
                </button>
                <button
                  onClick={() => rotate(1)}
                  className="absolute -bottom-4 left-1/2 -translate-x-1/2 h-12 w-12 rounded-full bg-[var(--gold)] text-[TEAL_DARK] flex items-center justify-center text-lg font-medium hover:bg-opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
                  aria-label="Menu berikutnya"
                >
                  →
                </button>
              </div>

              {/* Pagination Dots */}
              <div className="absolute bottom-6 right-6 flex gap-2">
                {MENU_ITEMS.map((_item, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className={`rounded-full w-3.5 h-3.5 ${
                      i === activeIndex
                        ? "bg-gold text-[TEAL_DARK]"
                        : "border-2 border-[var(--border-gold)] text-white"
                    }`}
                    aria-current={i === activeIndex ? "page" : undefined}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}