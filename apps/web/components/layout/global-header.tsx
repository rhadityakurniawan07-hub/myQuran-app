"use client"

import { useEffect, useState } from "react"
import { Sun, Moon, BookOpen } from "lucide-react"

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
          <div className="w-9 h-9 rounded-xl bg-green-600 flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-bold tracking-tight text-gray-900 dark:text-white">myQuran</span>
        </div>

        <div className="flex items-center gap-2">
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
