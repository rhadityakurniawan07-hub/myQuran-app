"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { BookOpen, ChevronLeft, ChevronRight } from "lucide-react"
import ThemeToggle from "@/components/layout/theme-toggle"
import { useTheme } from "@/components/layout/use-theme"
import { MENU_ITEMS, type MenuItem } from "@/lib/menu-items"

const PALETTE = {
  dark: {
    page: "#07111D",
    title: "#d8b56a",
    brand: "#e2d3b6",
    label: "#dbe3df",
    activeLabel: "#ffffff",
    labelBg: "rgba(7, 17, 29, 0.75)",
    iconBg: "rgba(15, 43, 43, 0.92)",
    iconBorder: "#2a5a4b",
    iconColor: "#d9c7a3",
    activeBg: "#1b5c4a",
    activeBorder: "#8cfce0",
    activeColor: "#ffffff",
    glow: "rgba(45, 212, 191, 0.45)",
    ring: "rgba(120, 200, 170, 0.22)",
    controlBg: "#0f2b2b",
    controlBorder: "#2a5a4b",
    controlColor: "#d9c7a3",
    headerBg: "rgba(10, 18, 32, 0.88)",
    headerBorder: "#1a2a3a",
    logoBg: "#1b5c4a",
    bgFilter: "none",
    bgOverlay: "transparent",
  },
  light: {
    page: "#f4eee0",
    title: "#a8813f",
    brand: "#5a4a2c",
    label: "#33413b",
    activeLabel: "#1c2b26",
    labelBg: "rgba(255, 252, 244, 0.8)",
    iconBg: "rgba(255, 252, 244, 0.95)",
    iconBorder: "#c9b78f",
    iconColor: "#6b5a34",
    activeBg: "#1b5c4a",
    activeBorder: "#9adcc5",
    activeColor: "#ffffff",
    glow: "rgba(27, 92, 74, 0.25)",
    ring: "rgba(90, 120, 100, 0.3)",
    controlBg: "#efe6d2",
    controlBorder: "#c9b78f",
    controlColor: "#6b5a34",
    headerBg: "rgba(244, 238, 224, 0.9)",
    headerBorder: "#d8cbb0",
    logoBg: "#1b5c4a",
    bgFilter: "brightness(1.08) saturate(0.85) sepia(0.12)",
    bgOverlay: "rgba(255, 248, 232, 0.12)",
  },
} as const

const CENTER_X = 50
const CENTER_Y = 54.6
const RADIUS_X = 10.4
const RADIUS_Y = 19.3

function MenuIcon({
  item,
  isActive,
  palette,
  className,
}: {
  item: MenuItem
  isActive: boolean
  palette: (typeof PALETTE)["dark"] | (typeof PALETTE)["light"]
  className: string
}) {
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-full border transition-all duration-200 group-hover:scale-105 ${className}`}
      style={{
        background: isActive ? palette.activeBg : palette.iconBg,
        color: isActive ? palette.activeColor : palette.iconColor,
        borderColor: isActive ? palette.activeBorder : palette.iconBorder,
        boxShadow: isActive ? `0 0 26px ${palette.glow}` : "0 2px 10px rgba(0, 0, 0, 0.35)",
      }}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-[55%] w-[55%]"
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: item.iconPath }}
      />
    </span>
  )
}

export default function HomePage() {
  const [activeIndex, setActiveIndex] = useState(0)
  const { theme } = useTheme()
  const c = PALETTE[theme === "light" ? "light" : "dark"]

  const cycle = (direction: -1 | 1) => {
    setActiveIndex((index) => (index + direction + MENU_ITEMS.length) % MENU_ITEMS.length)
  }

  const activeLabel = MENU_ITEMS[activeIndex]?.label

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden" style={{ background: c.page }}>
      <div className="absolute inset-0 md:hidden">
        <Image
          src="/mihrab-bg.jpeg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
          style={{ filter: c.bgFilter }}
        />
        <div className="absolute inset-0" style={{ background: c.bgOverlay }} />
      </div>

      <header
        className="relative z-20 flex h-12 w-full shrink-0 items-center justify-between border-b px-4 sm:px-6"
        style={{ background: c.headerBg, borderColor: c.headerBorder }}
      >
        <div className="flex items-center gap-3">
          <div
            className="flex h-8 w-8 items-center justify-center rounded-md"
            style={{ background: c.logoBg }}
          >
            <BookOpen className="h-5 w-5 text-white" strokeWidth={1.5} />
          </div>
          <span className="text-base font-bold tracking-tight" style={{ color: c.brand }}>
            myQuran
          </span>
        </div>
        <ThemeToggle />
      </header>

      <main className="relative z-10 flex flex-1 items-center justify-center">
        <section
          aria-label="Menu Utama Pendamping Ibadah"
          className="relative hidden aspect-[1316/742] w-full max-w-[1400px] md:block"
        >
          <Image
            src="/mihrab-bg.jpeg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
            style={{ filter: c.bgFilter }}
          />
          <div className="absolute inset-0" style={{ background: c.bgOverlay }} />

          <h1
            className="font-title absolute inset-x-0 top-[21.5%] text-center text-[clamp(1.25rem,2.5vw,2.1rem)] font-bold tracking-wide"
            style={{ color: c.title }}
          >
            Pendamping Ibadah
          </h1>

          <div
            className="absolute left-1/2 top-[54.6%] aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border"
            style={{ width: "20.8%", borderColor: c.ring }}
          />

          {MENU_ITEMS.map((item, index) => {
            const isActive = index === activeIndex
            const rad = (item.angle * Math.PI) / 180
            const x = CENTER_X + Math.sin(rad) * RADIUS_X
            const y = CENTER_Y - Math.cos(rad) * RADIUS_Y

            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setActiveIndex(index)}
                aria-current={isActive ? "page" : undefined}
                className="group absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
                style={{ left: `${x}%`, top: `${y}%` }}
              >
                <MenuIcon
                  item={item}
                  isActive={isActive}
                  palette={c}
                  className="h-[clamp(2.1rem,3.5vw,3rem)] w-[clamp(2.1rem,3.5vw,3rem)]"
                />
                <span
                  className="whitespace-nowrap rounded-full px-2 py-0.5 text-center text-[clamp(9px,0.9vw,12px)] font-medium leading-tight transition-colors duration-200"
                  style={{
                    background: c.labelBg,
                    color: isActive ? c.activeLabel : c.label,
                  }}
                >
                  {item.label}
                </span>
              </Link>
            )
          })}

          <div className="absolute inset-x-0 top-[83%] flex flex-col items-center gap-2">
            <span
              className="text-[clamp(0.8rem,1.2vw,1rem)] font-medium"
              style={{ color: c.activeLabel }}
            >
              {activeLabel}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => cycle(-1)}
                aria-label="Menu sebelumnya"
                className="flex h-8 w-8 items-center justify-center rounded-md border transition-colors hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  background: c.controlBg,
                  borderColor: c.controlBorder,
                  color: c.controlColor,
                }}
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => cycle(1)}
                aria-label="Menu berikutnya"
                className="flex h-8 w-8 items-center justify-center rounded-md border transition-colors hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  background: c.controlBg,
                  borderColor: c.controlBorder,
                  color: c.controlColor,
                }}
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>

        <div className="flex w-full flex-col items-center gap-6 px-4 py-8 md:hidden">
          <h1
            className="font-title text-center text-2xl font-bold tracking-wide"
            style={{ color: c.title }}
          >
            Pendamping Ibadah
          </h1>

          <div className="grid w-full max-w-sm grid-cols-2 justify-items-center gap-5">
            {MENU_ITEMS.map((item, index) => {
              const isActive = index === activeIndex

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setActiveIndex(index)}
                  aria-current={isActive ? "page" : undefined}
                  className="group flex flex-col items-center gap-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
                >
                  <MenuIcon item={item} isActive={isActive} palette={c} className="h-12 w-12" />
                  <span
                    className="whitespace-nowrap rounded-full px-2 py-0.5 text-center text-xs font-medium leading-tight"
                    style={{ background: c.labelBg, color: isActive ? c.activeLabel : c.label }}
                  >
                    {item.label}
                  </span>
                </Link>
              )
            })}
          </div>

          <div className="flex flex-col items-center gap-2">
            <span className="text-base font-medium" style={{ color: c.activeLabel }}>
              {activeLabel}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => cycle(-1)}
                aria-label="Menu sebelumnya"
                className="flex h-8 w-8 items-center justify-center rounded-md border transition-colors hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  background: c.controlBg,
                  borderColor: c.controlBorder,
                  color: c.controlColor,
                }}
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => cycle(1)}
                aria-label="Menu berikutnya"
                className="flex h-8 w-8 items-center justify-center rounded-md border transition-colors hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  background: c.controlBg,
                  borderColor: c.controlBorder,
                  color: c.controlColor,
                }}
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
