"use client"

import { useState } from "react"
import Link from "next/link"
import { BookOpen, ChevronLeft, ChevronRight } from "lucide-react"
import ThemeToggle from "@/components/layout/theme-toggle"
import { MENU_ITEMS } from "@/lib/menu-items"

const P = {
  page: "#0a1220",
  pattern: "#1a2a3a",
  archOuterFrom: "#1b2a3b",
  archOuterTo: "#0f1a27",
  archInnerFrom: "#1f3d45",
  archInnerTo: "#0f232a",
  archGold: "#c9a86a",
  archStroke: "#1f4d41",
  title: "#d8b56a",
  label: "#cfd8d3",
  activeLabel: "#ffffff",
  iconBg: "#0f2b2b",
  iconBorder: "#2a5a4b",
  iconColor: "#d9c7a3",
  activeBg: "#1b5c4a",
  activeBorder: "#8cfce0",
  activeColor: "#ffffff",
  glow: "rgba(45, 212, 191, 0.45)",
  starGold: "#d8b56a",
  starTeal: "#2dd4bf",
  controlBg: "#0f2b2b",
  controlBorder: "#2a5a4b",
  controlColor: "#d9c7a3",
  headerBg: "rgba(10, 18, 32, 0.85)",
  headerBorder: "#1a2a3a",
  logoBg: "#1b5c4a",
}

function StarOfEight({ gold, teal }: { gold: string; teal: string }) {
  return (
    <svg viewBox="0 0 300 300" className="h-full w-full" aria-hidden="true">
      <defs>
        <filter id="star-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g transform="translate(150 150)" filter="url(#star-glow)">
        <rect x="-92" y="-92" width="184" height="184" fill="none" stroke={gold} strokeWidth="1.6" />
        <rect
          x="-92"
          y="-92"
          width="184"
          height="184"
          fill="none"
          stroke={gold}
          strokeWidth="1.6"
          transform="rotate(45)"
        />
        <rect
          x="-66"
          y="-66"
          width="132"
          height="132"
          fill="none"
          stroke={gold}
          strokeWidth="1"
          opacity="0.75"
          transform="rotate(22.5)"
        />
        <circle r="74" fill="none" stroke={gold} strokeWidth="1" opacity="0.85" />
        <circle r="54" fill="none" stroke={teal} strokeWidth="1" opacity="0.8" />
        <circle r="34" fill={teal} opacity="0.14" />
        <circle r="16" fill={teal} />
        <circle r="7" fill={gold} />
        {[0, 45, 90, 135].map((deg) => (
          <line
            key={deg}
            x1="0"
            y1="-92"
            x2="0"
            y2="92"
            stroke={gold}
            strokeWidth="0.7"
            opacity="0.5"
            transform={`rotate(${deg})`}
          />
        ))}
        {[0, 45, 90, 135].map((deg) => (
          <line
            key={`inner-${deg}`}
            x1="0"
            y1="-16"
            x2="0"
            y2="-54"
            stroke={teal}
            strokeWidth="0.8"
            opacity="0.55"
            transform={`rotate(${deg})`}
          />
        ))}
      </g>
    </svg>
  )
}

export default function HomePage() {
  const [activeIndex, setActiveIndex] = useState(0)

  const cycle = (direction: -1 | 1) => {
    setActiveIndex((index) => (index + direction + MENU_ITEMS.length) % MENU_ITEMS.length)
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden" style={{ background: P.page }}>
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <pattern id="islamic-tile" width="120" height="120" patternUnits="userSpaceOnUse">
            <g stroke={P.pattern} fill="none" strokeWidth="0.8" opacity="0.55">
              <rect x="30" y="30" width="60" height="60" />
              <rect x="30" y="30" width="60" height="60" transform="rotate(45 60 60)" />
              <circle cx="60" cy="60" r="16" />
              <path d="M60 0 L120 60 L60 120 L0 60 Z" />
              <path d="M0 0 L120 120 M120 0 L0 120" />
            </g>
          </pattern>

          <linearGradient id="arch-outer" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={P.archOuterFrom} />
            <stop offset="100%" stopColor={P.archOuterTo} />
          </linearGradient>
          <linearGradient id="arch-inner" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={P.archInnerFrom} />
            <stop offset="100%" stopColor={P.archInnerTo} />
          </linearGradient>

          <filter id="arch-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="10" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <rect width="1000" height="1000" fill="url(#islamic-tile)" />

        <path
          d="M 70 1000 L 70 440 C 70 240 230 90 500 0 C 770 90 930 240 930 440 L 930 1000 Z"
          fill="rgba(0, 0, 0, 0.35)"
        />
        <path
          d="M 100 1000 L 100 430 C 100 260 260 110 500 30 C 740 110 900 260 900 430 L 900 1000 Z"
          fill="url(#arch-outer)"
          stroke={P.archGold}
          strokeWidth="3"
        />
        <path
          d="M 150 1000 L 150 450 C 150 300 280 170 500 100 C 720 170 850 300 850 450 L 850 1000 Z"
          fill="none"
          stroke={P.archGold}
          strokeWidth="1.5"
          opacity="0.8"
        />
        <path
          d="M 180 1000 L 180 460 C 180 320 300 200 500 120 C 700 200 820 320 820 460 L 820 1000 Z"
          fill="url(#arch-inner)"
          stroke={P.archStroke}
          strokeWidth="2"
        />
        <path
          d="M 180 1000 L 180 460 C 180 320 300 200 500 120 C 700 200 820 320 820 460 L 820 1000 Z"
          fill="none"
          stroke={P.starTeal}
          strokeWidth="4"
          opacity="0.75"
          filter="url(#arch-glow)"
        />
      </svg>

      <header
        className="absolute left-0 right-0 top-0 z-20 flex h-16 items-center justify-between px-4 backdrop-blur-sm sm:px-6"
        style={{ background: P.headerBg, borderBottom: `1px solid ${P.headerBorder}` }}
      >
        <div className="flex items-center gap-3">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-lg"
            style={{ background: P.logoBg }}
          >
            <BookOpen className="h-5 w-5 text-white" strokeWidth={1.5} />
          </div>
          <span className="text-base font-bold tracking-tight" style={{ color: "#ffffff" }}>
            myQuran
          </span>
        </div>
        <ThemeToggle />
      </header>

      <main className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 pb-10 pt-20">
        <h1
          className="font-serif text-3xl font-semibold tracking-wide sm:text-4xl md:text-5xl"
          style={{ color: P.title }}
        >
          Pendamping Ibadah
        </h1>

        <div className="relative mt-6 aspect-square w-[min(86vw,460px)]">
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="h-[68%] w-[68%] rounded-full"
              style={{ boxShadow: `0 0 80px ${P.glow}` }}
            >
              <StarOfEight gold={P.starGold} teal={P.starTeal} />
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
                    background: isActive ? P.activeBg : P.iconBg,
                    color: isActive ? P.activeColor : P.iconColor,
                    borderColor: isActive ? P.activeBorder : P.iconBorder,
                    boxShadow: isActive ? `0 0 26px ${P.glow}` : "0 2px 10px rgba(0, 0, 0, 0.35)",
                  }}
                >
                  <Icon className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.8} />
                </span>
                <span
                  className="whitespace-nowrap text-[11px] font-medium sm:text-xs"
                  style={{ color: isActive ? P.activeLabel : P.label }}
                >
                  {item.label}
                </span>
              </Link>
            )
          })}
        </div>

        <div className="mt-2 flex flex-col items-center gap-2">
          <span className="text-sm font-medium" style={{ color: "#ffffff" }}>
            {MENU_ITEMS[activeIndex]?.label}
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => cycle(-1)}
              aria-label="Menu sebelumnya"
              className="flex h-9 w-9 items-center justify-center rounded-lg border transition-colors hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                background: P.controlBg,
                borderColor: P.controlBorder,
                color: P.controlColor,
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
                background: P.controlBg,
                borderColor: P.controlBorder,
                color: P.controlColor,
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
