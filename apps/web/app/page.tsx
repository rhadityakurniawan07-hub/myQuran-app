"use client"

import { useState } from "react"
import Link from "next/link"
import { BookOpen, ChevronLeft, ChevronRight } from "lucide-react"
import ThemeToggle from "@/components/layout/theme-toggle"
import { MihrabBackdrop, StarOrnament } from "@/components/home/mihrab-backdrop"
import { MENU_ITEMS } from "@/lib/menu-items"

const P = {
  page: "#07111D",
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
  controlBg: "#0f2b2b",
  controlBorder: "#2a5a4b",
  controlColor: "#d9c7a3",
  headerBg: "rgba(10, 18, 32, 0.85)",
  headerBorder: "#1a2a3a",
  logoBg: "#1b5c4a",
}

export default function HomePage() {
  const [activeIndex, setActiveIndex] = useState(0)

  const cycle = (direction: -1 | 1) => {
    setActiveIndex((index) => (index + direction + MENU_ITEMS.length) % MENU_ITEMS.length)
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden" style={{ background: P.page }}>
      <MihrabBackdrop />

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

      <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-4xl flex-col items-center justify-center px-4 pb-14 pt-24">
        <h1
          className="font-serif text-2xl font-semibold tracking-wide sm:text-3xl md:text-4xl"
          style={{ color: P.title }}
        >
          Pendamping Ibadah
        </h1>

        <div className="nav-area">
          <div className="nav-star-center">
            <StarOrnament />
          </div>

          {MENU_ITEMS.map((item, index) => {
            const isActive = index === activeIndex
            const Icon = item.icon
            const rad = (item.angle * Math.PI) / 180
            const x = 50 + Math.sin(rad) * 42
            const y = 50 - Math.cos(rad) * 42

            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setActiveIndex(index)}
                aria-current={isActive ? "page" : undefined}
                className="nav-item group flex flex-col items-center gap-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
                style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}
              >
                <span
                  className="flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-200 group-hover:scale-105"
                  style={{
                    background: isActive ? P.activeBg : P.iconBg,
                    color: isActive ? P.activeColor : P.iconColor,
                    borderColor: isActive ? P.activeBorder : P.iconBorder,
                    boxShadow: isActive ? `0 0 26px ${P.glow}` : "0 2px 10px rgba(0, 0, 0, 0.35)",
                  }}
                >
                  <Icon className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <span
                  className="text-center text-xs font-medium leading-tight transition-colors duration-200"
                  style={{ color: isActive ? P.activeLabel : P.label }}
                >
                  {item.label}
                </span>
              </Link>
            )
          })}
        </div>

        <div className="mt-8 flex flex-col items-center gap-3">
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
