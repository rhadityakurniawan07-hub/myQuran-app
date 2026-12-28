"use client"

import { useEffect, useState } from "react"
import { Sun, Moon, BookOpen } from "lucide-react"

export default function GlobalHeader() {
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    const saved = localStorage.getItem("myquran-theme")
    const dark = saved ? saved === "dark" : true
    setIsDark(dark)
    document.documentElement.classList.toggle("dark", dark)
  }, [])

  const toggleTheme = () => {
    const next = !isDark
    setIsDark(next)
    localStorage.setItem("myquran-theme", next ? "dark" : "light")
    document.documentElement.classList.toggle("dark", next)
  }

  return (
    <header className="sticky top-0 z-20 h-14 bg-[#0b131c]/95 backdrop-blur border-b border-[#1e293b] px-4 sm:px-6">
      <div className="h-full flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-md bg-[#14532d] border border-[#2f855a]/60 flex items-center justify-center shadow-[0_0_0_1px_rgba(16,185,129,0.15)]">
            <BookOpen className="w-[18px] h-[18px] text-emerald-100" strokeWidth={1.6} />
          </div>
          <span className="text-[16px] font-semibold tracking-tight text-white">myQuran</span>
        </div>

        <button
          onClick={toggleTheme}
          className="w-9 h-9 rounded-full bg-[#111c26] border border-[#263442] flex items-center justify-center hover:bg-[#162430] transition-colors"
          aria-label="Toggle tema"
        >
          {isDark ? <Sun className="w-[18px] h-[18px] text-[#eab308]" /> : <Moon className="w-[18px] h-[18px] text-[#94a3b8]" />}
        </button>
      </div>
    </header>
  )
}
