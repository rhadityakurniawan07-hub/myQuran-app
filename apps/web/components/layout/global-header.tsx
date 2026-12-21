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
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [])

  const toggleTheme = () => {
    const next = !isDark
    setIsDark(next)
    localStorage.setItem("myquran-theme", next ? "dark" : "light")
    if (next) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }

  return (
    <header className="bg-[#f7f6f1] dark:bg-gray-900 border-b border-[#e5e3dc] dark:border-gray-800 px-4 sm:px-6 py-3 sticky top-0 z-10">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#1b3d28] flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-white" strokeWidth={1.5} />
          </div>
          <div className="leading-tight">
            <span className="block text-base font-bold tracking-tight text-[#1b3d28] dark:text-white">myQuran</span>
            <span className="block text-[11px] text-[#667068] dark:text-gray-400">Al-Qur&#39;an &amp; Dzikir</span>
          </div>
        </div>

        {centerLabel && (
          <span className="hidden sm:inline-flex px-4 py-1.5 rounded-full bg-[#e8e7e1] dark:bg-gray-800 text-sm font-medium text-[#1e2a22] dark:text-gray-200">
            {centerLabel}
          </span>
        )}

        <button
          onClick={toggleTheme}
          className="w-9 h-9 rounded-full border border-[#d5d3ca] dark:border-gray-700 flex items-center justify-center hover:bg-[#e8e7e1] dark:hover:bg-gray-800 transition-colors"
          aria-label="Toggle tema"
        >
          {isDark ? <Sun className="w-4 h-4 text-yellow-400" /> : <Moon className="w-4 h-4 text-[#1b3d28]" />}
        </button>
      </div>
    </header>
  )
}
