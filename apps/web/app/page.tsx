"use client"

import { useState } from "react"
import { BookOpen } from "lucide-react"
import ThemeToggle from "@/components/layout/theme-toggle"
import { useTheme } from "@/components/layout/use-theme"
import { MihrabFrame, MihrabPattern } from "@/components/mihrab/MihrabBackdrop"
import RadialMenu from "@/components/mihrab/RadialMenu"
import { MENU_ITEMS } from "@/components/mihrab/menu-items"
import { THEMES } from "@/components/mihrab/theme-tokens"

export default function HomePage() {
  const { theme } = useTheme()
  const [activeIndex, setActiveIndex] = useState(0)
  const t = THEMES[theme]
  const active = MENU_ITEMS[activeIndex]!

  const rotate = (direction: -1 | 1) => {
    setActiveIndex((index) => (index + direction + MENU_ITEMS.length) % MENU_ITEMS.length)
  }

  return (
    <div
      className="relative flex min-h-dvh w-full flex-col overflow-x-clip"
      style={{ background: t.page, color: t.body }}
    >
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
        <MihrabPattern theme={theme} />
      </div>

      <header
        className="sticky top-0 z-50 flex h-14 w-full items-center justify-between px-4 sm:px-6"
        style={{
          background: t.navBg,
          borderBottom: `1px solid ${t.navBorder}`,
          backdropFilter: "blur(16px)",
        }}
      >
        <div className="flex items-center gap-2.5">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-md border"
            style={{ background: t.nodeBg, borderColor: t.nodeBorder, color: t.emerald }}
          >
            <BookOpen className="h-4 w-4" />
          </div>
          <span className="text-sm font-semibold tracking-tight sm:text-[15px]" style={{ color: t.title }}>
            myQuran
          </span>
        </div>
        <ThemeToggle />
      </header>

      <main className="relative flex flex-1 flex-col items-center px-4 pb-6 pt-4 sm:px-6 sm:pt-8 sm:pb-8">
        <section className="relative flex w-full max-w-[760px] flex-1 flex-col items-center">
          <div aria-hidden className="pointer-events-none absolute inset-0 z-0 -translate-y-8">
            <div className="flex h-full w-full items-center justify-center">
              <MihrabFrame theme={theme} />
            </div>
          </div>

          <div className="mihrab-content relative z-10 my-auto w-full px-3 pt-8 pb-6 sm:px-6 sm:pt-12 sm:pb-4">
            <h1
              className="text-center font-serif text-2xl font-semibold leading-tight tracking-wide sm:text-3xl"
              style={{ color: t.title }}
            >
              Pendamping Ibadah
            </h1>

            <div className="mihrab-orbit-wrap mt-4 pb-8 sm:mt-6">
              <RadialMenu theme={theme} activeIndex={activeIndex} onSelect={setActiveIndex} />
            </div>

            <div className="mihrab-details mt-1 text-center">
              <h2 aria-live="polite" className="text-base font-semibold leading-snug sm:text-lg" style={{ color: t.title }}>
                {active.label}
              </h2>
              <div className="mt-3 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => rotate(-1)}
                  aria-label="Menu sebelumnya"
                  className="flex h-9 w-9 items-center justify-center rounded-xl text-sm font-bold transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2"
                  style={{ background: t.ctrlBg, border: `1px solid ${t.ctrlBorder}`, color: t.ctrlText }}
                >
                  {"<"}
                </button>
                <button
                  type="button"
                  onClick={() => rotate(1)}
                  aria-label="Menu berikutnya"
                  className="flex h-9 w-9 items-center justify-center rounded-xl text-sm font-bold transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2"
                  style={{ background: t.ctrlBg, border: `1px solid ${t.ctrlBorder}`, color: t.ctrlText }}
                >
                  {">"}
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}