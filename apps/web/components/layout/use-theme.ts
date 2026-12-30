"use client"

import { useCallback, useEffect, useState } from "react"

export type Theme = "dark" | "light"

const STORAGE_KEY = "myquran-theme"

function getTheme(): Theme {
  if (typeof document === "undefined") return "dark"
  const saved = window.localStorage.getItem(STORAGE_KEY)
  if (saved === "light" || saved === "dark") return saved
  return document.documentElement.dataset.theme === "light" ? "light" : "dark"
}

export function applyTheme(theme: Theme) {
  const root = document.documentElement
  root.dataset.theme = theme
  root.classList.toggle("dark", theme === "dark")
  root.classList.toggle("light", theme === "light")
  root.classList.toggle("theme-dark", theme === "dark")
  root.classList.toggle("theme-light", theme === "light")
  window.localStorage.setItem(STORAGE_KEY, theme)
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>("dark")

  useEffect(() => {
    const sync = () => setTheme(getTheme())
    sync()
    window.addEventListener("themechange", sync)
    return () => window.removeEventListener("themechange", sync)
  }, [])

  const toggleTheme = useCallback(() => {
    const next = getTheme() === "dark" ? "light" : "dark"
    applyTheme(next)
    setTheme(next)
    window.dispatchEvent(new CustomEvent("themechange"))
  }, [])

  return { theme, toggleTheme }
}