"use client"

import { useState } from "react"
import Link from "next/link"
import { BookOpen, ChevronLeft, ChevronRight } from "lucide-react"
import ThemeToggle from "@/components/layout/theme-toggle"
import { useTheme } from "@/components/layout/use-theme"
import { MENU_ITEMS } from "@/lib/menu-items"

type Palette = {
  page: string
  pattern: string
  archOuterFrom: string
  archOuterTo: string
  archInnerFrom: string
  archInnerTo: string
  archStroke: string
  title: string
  label: string
  activeLabel: string
  iconBg: string
  iconBorder: string
  iconColor: string
  activeBg: string
  activeBorder: string
  activeColor: string
  glow: string
  starGold: string
  starTeal: string
  controlBg: string
  controlBorder: string
  controlColor: string
  headerBg: string
  headerBorder: string
  logoBg: string
}

const PALETTES: Record<"dark" | "light", Palette> = {
  light: {
    page: "#f3eee3",
    pattern: "#e3d9c6",
    archOuterFrom: "#fbf7ef",
    archOuterTo: "#e9dfcf",
    archInnerFrom: "#f9f5ed",
    archInnerTo: "#f0e8da",
    archStroke: "#d6c9b3",
    title: "#2b2b2b",
    label: "#3d3d3d",
    activeLabel: "#1b3d28",
    iconBg: "#fbf9f4",
    iconBorder: "#ddd2bf",
    iconColor: "#2f3e37",
    activeBg: "#1f4d3a",
    activeBorder: "#2c6a52",
    activeColor: "#ffffff",
    glow: "rgba(31, 77, 58, 0.35)",
    starGold: "#c9a86a",
    starTeal: "#2a6a5a",
    controlBg: "#ffffff",
    controlBorder: "#e0d7c6",
    controlColor: "#3b3b3b",
    headerBg: "rgba(246, 241, 231, 0.85)",
    headerBorder: "#e0d7c6",
    logoBg: "#1b3d28",
  },
  dark: {
    page: "#0b1f1b",
    pattern: "#12332c",
    archOuterFrom: "#12332c",
    archOuterTo: "#0c2520",
    archInnerFrom: "#0f2a25",
    archInnerTo: "#0a1f1b",
    archStroke: "#1f4d41",
    title: "#eadfc8",
    label: "#a9b8b0",
    activeLabel: "#eadfc8",
    iconBg: "#12332c",
    iconBorder: "#2a5a4b",
    iconColor: "#d4be98",
    activeBg: "#2dd4bf",
    activeBorder: "#8cfce0",
    activeColor: "#052e26",
    glow: "rgba(45, 212, 191, 0.35)",
    starGold: "#d8b56a",
    starTeal: "#2dd4bf",
    controlBg: "#12332c",
    controlBorder: "#2a5a4b",
    controlColor: "#d4be98",
    headerBg: "rgba(11, 31, 27, 0.85)",
    headerBorder: "#1f4d41",
    logoBg: "#1b3d28",
  },
}

function StarOfEight({ gold, teal }: { gold: string; teal: string }) {
  return (
    <svg viewBox="0 0 300 300" className="h-full w-full" aria-hidden="true">
      <g transform="translate(150 150)">
        <rect x="-88" y="-88" width="176" height="176" fill="none" stroke={gold} strokeWidth="1.5" />
        <rect
          x="-88"
          y="-88"
          width="176"
          height="176"
          fill="none"
          stroke={gold}
          strokeWidth="1.5"
          transform="rotate(45)"
        />
        <circle r="72" fill="none" stroke={gold} strokeWidth="1" />
        <circle r="52" fill="none" stroke={teal} strokeWidth="1" opacity="0.8" />
        <circle r="32" fill={teal} opacity="0.12" />
        <circle r="14" fill={teal} />
        {[0, 45, 90, 135].map((deg) => (
          <line
            key={deg}
            x1="0"
            y1="-88"
            x2="0"
            y2="88"
            stroke={gold}
            strokeWidth="0.8"
            opacity="0.55"
            transform={`rotate(${deg})`}
          />
        ))}
        {[0, 45, 90, 135].map((deg) => (
          <line
            key={`inner-${deg}`}
            x1="0"
            y1="-14"
            x2="0"
            y2="-52"
            stroke={teal}
            strokeWidth="0.8"
            opacity="0.5"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle r="6" fill={gold} />
      </g>
    </svg>
  )
}

export default function HomePage() {
  const { theme } = useTheme()
  const p = PALETTES[theme]
  const [activeIndex, setActiveIndex] = useState(0)

  const cycle = (direction: -1 | 1) => {
    setActiveIndex((index) => (index + direction + MENU_ITEMS.length) % MENU_ITEMS.length)
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden" style={{ background: p.page }}>
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <pattern id="islamic-tile" width="80" height="80" patternUnits="userSpaceOnUse">
            <path
              d="M40 0 L80 40 L40 80 L0 40 Z"
              fill="none"
              stroke={p.pattern}
              strokeWidth="0.6"
              opacity="0.55"
            />
            <path
              d="M40 12 L68 40 L40 68 L12 40 Z"
              fill="none"
              stroke={p.pattern}
              strokeWidth="0.5"
              opacity="0.35"
            />
            <path
              d="M0 0 L80 80 M80 0 L0 80"
              stroke={p.pattern}
              strokeWidth="0.4"
              opacity="0.25"
            />
            <circle cx="40" cy="40" r="4" fill={p.pattern} opacity="0.35" />
          </pattern>

          <linearGradient id="arch-outer" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={p.archOuterFrom} />
            <stop offset="100%" stopColor={p.archOuterTo} />
          </linearGradient>
          <linearGradient id="arch-inner" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={p.archInnerFrom} />
            <stop offset="100%" stopColor={p.archInnerTo} />
          </linearGradient>
        </defs>

        <rect width="1000" height="1000" fill="url(#islamic-tile)" />

        <path
          d="M 80 1000 L 80 440 C 80 250 240 100 500 10 C 760 100 920 250 920 440 L 920 1000 Z"
          fill="rgba(0, 0, 0, 0.05)"
        />
        <path
          d="M 100 1000 L 100 430 C 100 260 260 110 500 30 C 740 110 900 260 900 430 L 900 1000 Z"
          fill="url(#arch-outer)"
          stroke={p.archStroke}
          strokeWidth="2"
        />
        <path
          d="M 120 1000 L 120 435 C 120 280 270 140 500 55 C 730 140 880 280 880 435 L 880 1000 Z"
          fill="none"
          stroke={p.archStroke}
          strokeWidth="1"
          strokeDasharray="4 6"
          opacity="0.7"
        />
        <path
          d="M 160 1000 L 160 450 C 160 300 290 170 500 100 C 710 170 840 300 840 450 L 840 1000 Z"
          fill="none"
          stroke={p.archStroke}
          strokeWidth="1.5"
          opacity="0.6"
        />
        <path
          d="M 180 1000 L 180 460 C 180 320 300 200 500 120 C 700 200 820 320 820 460 L 820 1000 Z"
          fill="url(#arch-inner)"
          stroke={p.archStroke}
          strokeWidth="1"
        />
      </svg>

      <header
        className="absolute left-0 right-0 top-0 z-20 flex h-16 items-center justify-between px-4 backdrop-blur-sm sm:px-6"
        style={{ background: p.headerBg, borderBottom: `1px solid ${p.headerBorder}` }}
      >
        <div className="flex items-center gap-3">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-lg"
            style={{ background: p.logoBg }}
          >
            <BookOpen className="h-5 w-5 text-white" strokeWidth={1.5} />
          </div>
          <span className="text-base font-bold tracking-tight" style={{ color: p.title }}>
            myQuran
          </span>
        </div>
        <ThemeToggle />
      </header>

      <main className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 pb-10 pt-20">
        <h1
          className="font-serif text-3xl font-semibold tracking-wide sm:text-4xl md:text-5xl"
          style={{ color: p.title }}
        >
          Pendamping Ibadah
        </h1>

        <div className="relative mt-6 aspect-square w-[min(86vw,460px)]">
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="h-[68%] w-[68%] rounded-full"
              style={{ boxShadow: `0 0 70px ${p.glow}` }}
            >
              <StarOfEight gold={p.starGold} teal={p.starTeal} />
            </div>
          </div>

          {MENU_ITEMS.map((item, index) => {
            const rad = (item.angle * Math.PI) / 180
            const x = 50 + Math.sin(rad) * 37
            const y = 50 - Math.cos(rad) * 37
            const isActive = index === activeIndex
            const Icon = item.icon

            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setActiveIndex(index)}
                className="group absolute flex flex-col items-center gap-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
                style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}
              >
                <span
                  className="flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-200 group-hover:scale-105 sm:h-14 sm:w-14"
                  style={{
                    background: isActive ? p.activeBg : p.iconBg,
                    color: isActive ? p.activeColor : p.iconColor,
                    borderColor: isActive ? p.activeBorder : p.iconBorder,
                    boxShadow: isActive ? `0 0 24px ${p.glow}` : "0 2px 8px rgba(0, 0, 0, 0.08)",
                  }}
                >
                  <Icon className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.8} />
                </span>
                <span
                  className="whitespace-nowrap text-[11px] font-medium sm:text-xs"
                  style={{ color: isActive ? p.activeLabel : p.label }}
                >
                  {item.label}
                </span>
              </Link>
            )
          })}
        </div>

        <div className="mt-2 flex flex-col items-center gap-2">
          <span className="text-sm font-medium" style={{ color: p.title }}>
            {MENU_ITEMS[activeIndex]?.label}
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => cycle(-1)}
              aria-label="Menu sebelumnya"
              className="flex h-9 w-9 items-center justify-center rounded-lg border transition-colors hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                background: p.controlBg,
                borderColor: p.controlBorder,
                color: p.controlColor,
              }}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => cycle(1)}
              aria-label="Menu berikutnya"
              className="flex h-9 w-9 items-center justify-center rounded-lg border transition-colors hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                background: p.controlBg,
                borderColor: p.controlBorder,
                color: p.controlColor,
              }}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
