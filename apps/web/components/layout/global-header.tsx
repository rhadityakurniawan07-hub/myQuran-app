"use client"

import { BookOpen } from "lucide-react"
import { usePathname } from "next/navigation"
import ThemeToggle from "./theme-toggle"
import { useTheme } from "./use-theme"

export default function GlobalHeader() {
  const { theme } = useTheme()
  const isDark = theme === "dark"
  const pathname = usePathname()

  if (pathname === "/") return null

  const centerLabel =
    pathname === "/quran" ? "Baca Al-Quran" : pathname === "/zikir" ? "Dzikir Pagi & Petang" : null

  return (
    <header className="z-40 bg-[#efe8db] dark:bg-[#060c12] border-b border-[#d9cfb8] dark:border-[#1f3a4a] px-4 sm:px-6 py-3 sticky top-0">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center"
            style={{ background: isDark ? "#162633" : "#1b3d28" }}
          >
            <BookOpen className="w-5 h-5 text-white" strokeWidth={1.5} />
          </div>
          <span className="font-bold text-base tracking-tight" style={{ color: isDark ? "#ffffff" : "#1b2b27" }}>
            myQuran
          </span>
        </div>

        {centerLabel && (
          <span className="hidden sm:inline-flex px-4 py-1.5 rounded-full bg-[#e8e7e1] dark:bg-gray-800 text-sm font-medium text-[#1e2a22] dark:text-gray-200">
            {centerLabel}
          </span>
        )}

        <ThemeToggle />
      </div>
    </header>
  )
}
