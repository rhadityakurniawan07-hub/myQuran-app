"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"
import ThemeToggle from "@/components/layout/theme-toggle"
import { MihrabBackdrop } from "@/components/home/mihrab-backdrop"
import { MENU_ITEMS } from "@/lib/menu-items"

const CENTER_X = 50
const CENTER_Y = 53
const RADIUS_X = 14
const RADIUS_Y = 17.5

export default function HomePage() {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = MENU_ITEMS[activeIndex] ?? MENU_ITEMS[0]!

  const cycle = (direction: -1 | 1) =>
    setActiveIndex((index) => (index + direction + MENU_ITEMS.length) % MENU_ITEMS.length)

  return (
    <div className="flex min-h-screen flex-col bg-[#070F19] font-[Lato] text-[#DBE3F3] antialiased">
      <header className="flex w-full items-center justify-between border-b border-[#3C4A42] bg-[#070F19] px-6 py-2">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4EDEA3]"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-sm bg-[#10B981] text-[#003824]">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <path d="M2 5.5C2 4.67 2.67 4 3.5 4H9c1.66 0 3 1.34 3 3v12c-1-.67-2.34-1-4-1H3.5A1.5 1.5 0 0 1 2 16.5v-11Z" />
              <path d="M22 5.5C22 4.67 21.33 4 20.5 4H15c-1.66 0-3 1.34-3 3v12c1-.67 2.34-1 4-1h4.5a1.5 1.5 0 0 0 1.5-1.5v-11Z" />
            </svg>
          </span>
          <span className="font-[Gelasio] text-base font-semibold text-[#DBE3F3]">myQuran</span>
        </Link>
        <ThemeToggle />
      </header>

      <main className="flex flex-1 items-center justify-center overflow-hidden bg-[#070F19]">
        <section
          aria-label="Menu Utama Pendamping Ibadah"
          className="relative mx-auto aspect-[4/3] w-full max-w-7xl overflow-hidden"
        >
          <div className="absolute inset-0">
            <MihrabBackdrop />
          </div>

          <div className="pointer-events-none absolute inset-x-0 top-[22.5%] flex flex-col items-center px-4 text-center">
            <h1 className="rounded-full bg-[#070F19]/80 px-6 py-1 font-[Gelasio] text-2xl font-semibold text-[#E9C349]">
              Pendamping Ibadah
            </h1>
          </div>

          <div
            id="radial-menu"
            role="tablist"
            aria-label="Daftar fitur ibadah"
            className="pointer-events-none absolute inset-0"
          >
            {MENU_ITEMS.map((item, index) => {
              const isActive = index === activeIndex
              const rad = (item.angle * Math.PI) / 180
              const x = CENTER_X + RADIUS_X * Math.cos(rad)
              const y = CENTER_Y + RADIUS_Y * Math.sin(rad)

              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={item.label}
                  onClick={() => setActiveIndex(index)}
                  className="pointer-events-auto group absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 focus-visible:outline-none"
                  style={{ left: `${x.toFixed(2)}%`, top: `${y.toFixed(2)}%` }}
                >
                  <span
                    className={
                      isActive
                        ? "inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#4EDEA3] bg-[#232A36] text-[#4EDEA3] shadow-[0_0_24px_rgba(16,185,129,0.55),inset_0_0_12px_rgba(78,222,163,0.25)] transition-colors duration-200"
                        : "inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#3C4A42] bg-[#18202B]/95 text-[#DBE3F3] transition-colors duration-200 group-hover:border-[#4EDEA3] group-hover:text-[#4EDEA3] group-focus-visible:ring-2 group-focus-visible:ring-[#4EDEA3]"
                    }
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-6 w-6"
                      dangerouslySetInnerHTML={{ __html: item.svg }}
                    />
                  </span>
                  <span
                    className={
                      isActive
                        ? "whitespace-nowrap rounded-full bg-[#070F19]/90 px-2 py-0.5 text-[13px] font-medium text-[#4EDEA3]"
                        : "whitespace-nowrap rounded-full bg-[#070F19]/80 px-2 py-0.5 text-[13px] font-medium text-[#DBE3F3] group-hover:text-[#4EDEA3]"
                    }
                  >
                    {item.label}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="absolute inset-x-0 bottom-[4.5%] flex flex-col items-center gap-2 px-4">
            <div className="flex flex-col items-center rounded-lg border border-[#3C4A42] bg-[#18202B]/95 px-6 py-1 text-center">
              <h2 className="font-[Gelasio] text-base font-semibold text-[#DBE3F3]">{active.label}</h2>
              <p className="text-[13px] font-medium text-[#BBCABF]">{active.desc}</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => cycle(-1)}
                aria-label="Fitur sebelumnya"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#3C4A42] bg-[#18202B] text-[#DBE3F3] transition-colors hover:border-[#4EDEA3] hover:bg-[#232A36] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4EDEA3]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <Link
                href={active.href}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-[#4EDEA3] px-6 text-sm font-semibold text-[#003824] transition-colors hover:bg-[#10B981] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4EDEA3]"
              >
                Buka {active.label}
              </Link>

              <button
                type="button"
                onClick={() => cycle(1)}
                aria-label="Fitur berikutnya"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#3C4A42] bg-[#18202B] text-[#DBE3F3] transition-colors hover:border-[#4EDEA3] hover:bg-[#232A36] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4EDEA3]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
