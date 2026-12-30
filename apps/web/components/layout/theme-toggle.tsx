"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "./use-theme"

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === "dark"

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
      style={{
        background: isDark ? "#15222d" : "#f3efe0",
        border: `1px solid ${isDark ? "#1f3a4a" : "#d9cfb8"}`,
        color: isDark ? "#fde68a" : "#1b3d28",
      }}
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  )
}