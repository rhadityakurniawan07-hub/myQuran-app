"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Sun, Moon } from "lucide-react"

export default function GlobalHeader() {
  const [isDark, setIsDark] = useState(true)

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
    <header className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-10 dark:bg-gray-900 dark:border-gray-800">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <svg className="w-8 h-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v8m-6-2h6" />
          </svg>
          <span className="text-lg font-bold tracking-tight text-gray-900 dark:text-white">myQuran</span>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/dashboard"
            className="px-5 py-2 rounded-lg bg-green-600 hover:bg-green-500 text-white font-medium shadow-md transition-transform active:scale-95"
          >
            Pilih Surah
          </Link>
          <button className="px-5 py-2 rounded-lg bg-red-500 hover:bg-red-500 text-white font-medium shadow-md transition-transform active:scale-95">
            Niyyah
          </button>
          <button
            onClick={toggleTheme}
            className="px-4 py-2 rounded-lg hover:bg-gray-700 dark:hover:bg-gray-700/50 transition-colors"
            aria-label="Toggle tema"
          >
            {isDark ? (
              <Sun className="w-6 h-6 text-yellow-400" />
            ) : (
              <Moon className="w-6 h-6 text-gray-400" />
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
