"use client"

import { useEffect, useState } from "react"
import { Sun, Moon, BookOpen } from "lucide-react"
import { usePathname } from "next/navigation"

export default function GlobalHeader() {
  const [isDark, setIsDark] = useState(true)
  const pathname = usePathname()
  const centerLabel =
    pathname === "/quran" ? "Baca Al-Quran" : pathname === "/zikir" ? "Dzikir Pagi & Petang" : null

  useEffect(() => {
    const saved = localStorage.getItem("myquran-theme")
    const dark = saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches
    setIsDark(dark)
    if (dark) {
      document.documentElement.classList.add("theme-dark")
      document.documentElement.classList.remove("theme-light")
    } else {
      document.documentElement.classList.add("theme-light")
      document.documentElement.classList.remove("theme-dark")
    }
  }, [])

  const toggleTheme = () => {
    const next = !isDark
    setIsDark(next)
    localStorage.setItem("myquran-theme", next ? "dark" : "light")
    if (next) {
      document.documentElement.classList.add("theme-dark")
      document.documentElement.classList.remove("theme-light")
    } else {
      document.documentElement.classList.add("theme-light")
      document.documentElement.classList.remove("theme-dark")
    }
    window.dispatchEvent(new CustomEvent("themechange"))
  }

  return (
    <header className="z-40 bg-[#efe8db] dark:bg-[#060c12] border-b border-[#d9cfb8] dark:border-[#1f3a4a] px-4 sm:px-6 py-3 sticky top-0">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: isDark ? "#162633" : "#1b3d28" }}>
            <BookOpen className="w-5 h-5 text-white" strokeWidth={1.5} />
          </div>
          <span className="font-bold text-base tracking-tight" style={{ color: isDark ? "#ffffff" : "#1b2b27" }}>myQuran</span>
        </div>

        {centerLabel && (
          <span className="hidden sm:inline-flex px-4 py-1.5 rounded-full bg-[#e8e7e1] dark:bg-gray-800 text-sm font-medium text-[#1e2a22] dark:text-gray-200">
            {centerLabel}
          </span>
        )}

        <button
          onClick={toggleTheme}
          className="w-9 h-9 rounded-full flex items-center justify-center"
          style={{
            background: isDark ? "#15222d" : "#f3efe0",
            border: `1px solid ${isDark ? "#1f3a4a" : "#d9cfb8"}`,
            color: isDark ? "#fde68a" : "#1b3d28",
          }}
          aria-label="Toggle tema"
        >
          {isDark ? <Sun className="w-4 h-4 text-yellow-400" /> : <Moon className="w-4 h-4 text-[#1b3d28]" />}
        </button>
      </div>
    </header>
  )
}
