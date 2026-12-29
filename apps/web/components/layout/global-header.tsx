"use client"

import { useEffect, useState } from "react"

function LogoIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] text-white" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 7.8 9.3 5.8H3.8v9.6h5.5l2.7 2 2.7-2h5.5V5.8h-5.5z" />
      <path d="M12 7.8v9.6" />
      <path d="M7 9.1h2.2M7 11.2h1.8" />
    </svg>
  )
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] text-[#eab308]" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 2.5v2.2M12 19.3v2.2M4.2 4.2l1.6 1.6M18.2 18.2l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.2 19.8l1.6-1.6M18.2 5.8l1.6-1.6" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] text-[#0d9488]" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.5 3.5a7.5 7.5 0 1 0 6 11.2 6.2 6.2 0 0 1-6-11.2z" />
    </svg>
  )
}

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
            <LogoIcon />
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
          {isDark ? <SunIcon /> : <MoonIcon />}
        </button>
      </div>
    </header>
  )
}
