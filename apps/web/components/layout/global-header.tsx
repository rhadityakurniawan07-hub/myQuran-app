"use client"

import { useEffect, useState } from "react"
import { Sun, Moon, BookOpen } from "lucide-react"

export default function GlobalHeader() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof document === "undefined") return true
    return document.documentElement.getAttribute("data-theme") !== "light"
  })

  useEffect(() => {
    const saved = localStorage.getItem("myquran-theme")
    const dark = saved ? saved === "dark" : true
    setIsDark(dark)
    document.documentElement.classList.toggle("dark", dark)
    document.documentElement.classList.toggle("light-mode", !dark)
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light")
  }, [])

  const toggleTheme = () => {
    const next = !isDark
    setIsDark(next)
    localStorage.setItem("myquran-theme", next ? "dark" : "light")
    document.documentElement.classList.toggle("dark", next)
    document.documentElement.classList.toggle("light-mode", !next)
    document.documentElement.setAttribute("data-theme", next ? "dark" : "light")
  }

  return (
    <header className="sticky top-0 z-20 h-14 backdrop-blur border-b px-4 sm:px-6 transition-colors duration-300"
      style={{ background: isDark ? "rgba(11,19,28,0.95)" : "rgba(255,255,255,0.95)", borderColor: isDark ? "#1e293b" : "#cbd5e1" }}>
      <div className="h-full flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-md flex items-center justify-center transition-colors duration-300"
            style={{ background: isDark ? "#14532d" : "#16a34a", border: `1px solid ${isDark ? "rgba(47,133,90,0.6)" : "#15803d"}`, boxShadow: "0 0 0 1px rgba(16,185,129,0.15)" }}>
            <BookOpen className="w-[18px] h-[18px] text-white" strokeWidth={1.6} />
          </div>
          <span className="text-[16px] font-semibold tracking-tight transition-colors duration-300" style={{ color: isDark ? "#ffffff" : "#0f172a" }}>myQuran</span>
        </div>

        <button
          id="theme-toggle"
          onClick={toggleTheme}
          className="w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-300 cursor-pointer"
          style={{ background: isDark ? "#111c26" : "#f1f5f9", borderColor: isDark ? "#263442" : "#cbd5e1" }}
          onMouseEnter={e => { e.currentTarget.style.background = isDark ? "#162430" : "#e2e8f0" }}
          onMouseLeave={e => { e.currentTarget.style.background = isDark ? "#111c26" : "#f1f5f9" }}
          aria-label="Toggle Light/Dark Mode"
          title={isDark ? "Beralih ke mode terang" : "Beralih ke mode gelap"}
        >
          {isDark ? <Sun className="w-[18px] h-[18px] text-[#eab308]" /> : <Moon className="w-[18px] h-[18px] text-[#0d9488]" />}
        </button>
      </div>
    </header>
  )
}
