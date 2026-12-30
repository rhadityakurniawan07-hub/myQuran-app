"use client"

import { useState, useEffect, useCallback } from "react"
import { BookOpen } from "lucide-react"
import ThemeToggle from "@/components/layout/theme-toggle"
import { useTheme } from "@/components/layout/use-theme"
import { MENU_ITEMS } from "@/lib/menu-items"

const VIEWBOX_WIDTH = 1440
const VIEWBOX_HEIGHT = 900

const PATTERN_OPACITY = 0.55

const MIHRAB_PATH =
  "M 360 900 L 360 560 C 360 420 430 340 520 260 C 600 190 675 130 720 55 C 765 130 840 190 920 260 C 1010 340 1080 420 1080 560 L 1080 900 Z"
const SPANDREL_PATH =
  "M 120 900 L 120 620 C 120 400 280 250 430 170 C 560 100 680 50 720 15 C 760 50 880 100 1010 170 C 1160 250 1320 400 1320 620 L 1320 900 Z"

const GOLD = "#d4af6a"
const EMERALD_DEEP = "#061817"
const EMERALD_MID = "#0d2b29"
const JADE_ACTIVE = "#2dd4bf"
const JADE_SUBTLE = "#34d399"
const BRASS_WARM = "#c59b4b"

const PALETTES: Record<"dark" | "light", {
  page: string
  pattern: string
  panelFrom: string
  panelTo: string
  spandrel: string
  stone: string
  gold: string
  gap: string
  neon: string
  title: string
  nodeBg: string
  nodeBorder: string
  nodeIcon: string
  nodeLabel: string
  activeBg: string
  activeBorder: string
  activeIcon: string
  activeLabel: string
  ctrlBg: string
  ctrlBorder: string
  ctrlText: string
}> = {
  dark: {
    page: "#070e15",
    pattern: "#152634",
    panelFrom: "#07131c",
    panelTo: "#0d2a31",
    spandrel: "#162735",
    stone: "#1b3140",
    gold: "#c8a96e",
    gap: "#08141d",
    neon: "#18f0b0",
    title: "#e8ca8e",
    nodeBg: "#12222e",
    nodeBorder: "#2f4759",
    nodeIcon: "#cbd5e1",
    nodeLabel: "#9fb3c4",
    activeBg: "#12d69a",
    activeBorder: "#8cfce0",
    activeIcon: "#06231c",
    activeLabel: "#e6c88a",
    ctrlBg: "#12222e",
    ctrlBorder: "#2f4759",
    ctrlText: "#cbd5e1",
  },
  light: {
    page: "#efe8db",
    pattern: "#e2d8c5",
    panelFrom: "#f6f1e6",
    panelTo: "#dfece5",
    spandrel: "#e5dac6",
    stone: "#dcd1bc",
    gold: "#c8a96e",
    gap: "#f5efe2",
    neon: "#6ee7c8",
    title: "#1b2b27",
    nodeBg: "#faf6ee",
    nodeBorder: "#d6cbb5",
    nodeIcon: "#1f3a34",
    nodeLabel: "#33413d",
    activeBg: "#0f5c4a",
    activeBorder: "#7ee8c8",
    activeIcon: "#ffffff",
    activeLabel: "#1b2b27",
    ctrlBg: "#faf6ee",
    ctrlBorder: "#d6cbb5",
    ctrlText: "#1f3a34",
  },
}

const ICONS = {
  tasbih: () => (
    <>
      <circle cx="8" cy="15" r="1.6" />
      <circle cx="5" cy="12.5" r="1.6" />
      <circle cx="4.3" cy="8.6" r="1.6" />
      <circle cx="6.4" cy="5.3" r="1.6" />
      <circle cx="10" cy="3.5" r="1.6" />
      <circle cx="14" cy="3.5" r="1.6" />
      <circle cx="17.6" cy="5.3" r="1.6" />
      <circle cx="19.7" cy="8.6" r="1.6" />
      <circle cx="19" cy="12.5" r="1.6" />
      <circle cx="15.9" cy="15.1" r="1.6" />
      <circle cx="12" cy="16.5" r="1.6" />
      <path d="M12 18.2c-.4 1.5-2.5 1.5-3.1 3.6M12 18.2c.3 1.6-.2 2.4-.2 4" />
    </>
  ),
  headphones: () => <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />,
  doa: () => (
    <>
      <path d="M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16" />
      <path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9" />
      <path d="m2 15 6 6M19.5 8.5c.7-.7 1.5-1.6 1.5-2.7A2.73 2.73 0 0 0 16 4a2.78 2.78 0 0 0-5 1.8c0 1.2.8 2 1.5 2.8L16 12Z" />
    </>
  ),
  hukum: () => (
    <>
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      <path d="m12 8 1.2 2.4L15.5 11l-2.3.6L12 14l-1.2-2.4L8.5 11l2.3-.6L12 8z" />
    </>
  ),
  asbab: () => (
    <>
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      <path d="M8 12h8M8 8h5M16 16l4 4M18 18l-4-4" />
    </>
  ),
  hadis: () => (
    <>
      <rect x="4" y="15" width="16" height="3" rx="1" />
      <rect x="5" y="11" width="14" height="3" rx="1" />
      <rect x="6" y="7" width="12" height="3" rx="1" />
    </>
  ),
  bookopen: () => (
    <>
      <path d="M12 7v14" />
      <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
    </>
  ),
}

const ICON_MAP: Record<string, () => React.ReactNode> = {
  dzikir: ICONS.tasbih,
  murattal: ICONS.headphones,
  doa: ICONS.doa,
  tajwid: ICONS.hukum,
  asbab: ICONS.asbab,
  hadis: ICONS.hadis,
  quran: ICONS.bookopen,
}

function hasReducedMotion(): boolean {
  if (typeof window === "undefined") return false
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

const reducedMotion = hasReducedMotion()

export default function HomePage() {
  const { theme } = useTheme()
  const t = PALETTES[theme]

  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const handleResize = () => setIsSmallScreen(window.innerWidth < 768)
    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const [isSmallScreen, setIsSmallScreen] = useState(false)

  useEffect(() => {
    setIsSmallScreen(window.innerWidth < 768)
  }, [])

  const rotate = (direction: -1 | 1) => {
    setActiveIndex((index) => (index + direction + MENU_ITEMS.length) % MENU_ITEMS.length)
  }

  const activeLabel = MENU_ITEMS[activeIndex]?.label || "Dzikir"
  const activeIcon = ICON_MAP[activeLabel.toLowerCase().replace(/\s+/g, "")] || ICONS.tasbih

  return (
    <div
      className="relative flex h-screen w-full flex-col overflow-hidden"
      style={{ background: EMERALD_DEEP }}
    >
      <header
        className="relative z-50 flex h-[56px] w-full shrink-0 items-center justify-between border-b px-4 sm:px-6 gap-3"
        style={{
          background: EMERALD_DEEP,
          borderBottom: `1px solid ${t.pattern}`,
          paddingTop: "2px",
        }}
      >
        <div className="flex items-center gap-2">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-md border"
            style={{ background: t.nodeBg, borderColor: t.nodeBorder, color: t.neon }}
          >
            <BookOpen className="h-4.5 w-4.5" />
          </div>
          <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: t.title }}>
            FITUR UTAMA
          </span>
          <span className="ml-2 text-sm font-medium" style={{ color: t.title }}>
            myQuran
          </span>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            onClick={() => setActiveIndex((i) => (i === 0 ? MENU_ITEMS.length - 1 : i - 1))}
            className="h-8 w-8 shrink-0 items-center justify-center rounded-md transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
            aria-label="Menu sebelumnya"
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                setActiveIndex((i) => (i === 0 ? MENU_ITEMS.length - 1 : i - 1))
              }
            }}
            tabIndex={0}
            style={{ color: t.ctrlText, background: "transparent", border: `1px solid ${t.ctrlBorder}` }}
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 18l-6-6l6-6" />
            </svg>
          </button>
          <button
            onClick={() => rotate(1)}
            className="h-8 w-8 shrink-0 items-center justify-center rounded-md transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
            aria-label="Menu berikutnya"
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                rotate(1)
              }
            }}
            tabIndex={0}
            style={{ color: t.ctrlText, background: "transparent", border: `1px solid ${t.ctrlBorder}` }}
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </header>

      <main
        style={{
          position: "relative",
          width: "100vw",
          height: "calc(100vh - 56px)",
          overflow: "hidden",
        }}
      >
        <svg
          viewBox="0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}"
          preserveAspectRatio="xMidYMid slice"
          style={{ width: "100%", height: "100%", display: "block" }}
          role="group"
          aria-label="Menu pendamping ibadah"
        >
          <defs>
            <pattern id="girih" width="96" height="96" patternUnits="userSpaceOnUse">
              <path
                d="M0 24 24 0 48 24 24 48ZM0 72 24 96 48 72 24 48ZM24 0 48 24 24 48 0 24ZM24 48 48 72 24 96 0 72Z"
                fill="none"
                stroke={t.pattern}
                strokeWidth={1}
              />
              <path
                d="M0 0H96M0 96H96M0 48H96M48 0V96M0 0L96 96M96 0L0 96"
                fill="none"
                stroke={t.pattern}
                strokeWidth={0.7}
                opacity={PATTERN_OPACITY}
              />
            </pattern>
            <pattern id="girihBg" width="96" height="96" patternUnits="userSpaceOnUse">
              <rect width="96" height="96" fill="url(#girih)" />
            </pattern>
            <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#8f7342" />
              <stop offset="50%" stopColor="#e6c786" />
              <stop offset="100%" stopColor="#8f7342" />
            </linearGradient>
            <linearGradient id="mihrabFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={t.panelFrom} />
              <stop offset="100%" stopColor={t.panelTo} />
            </linearGradient>
            <filter id="emeraldGlow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <clipPath id="spandrelClip" clipPathUnits="userSpaceOnUse">
              <path d={`${SPANDREL_PATH} ${MIHRAB_PATH}`} clipRule="evenodd" />
            </clipPath>
          </defs>

          <rect width="1440" height="900" fill={EMERALD_DEEP} />
          <rect width="1440" height="900" fill="url(#girihBg)" />

          <path
            d="${SPANDREL_PATH} ${MIHRAB_PATH}"
            fill={t.spandrel}
            fillRule="evenodd"
          />
          <g clipPath="url(#spandrelClip)">
            <path
              d="M120 900V620C120 400 280 250 430 170 560 100 680 50 720 15s160 50 290 155c150 80 310 170 310 350V900"
              fill="none"
              stroke={GOLD}
              strokeOpacity={0.22}
              strokeWidth={1.2}
            />
            <path
              d="M160 900V640c0-200 140-350 290-240 130-70 240-130 270-200 30-70 130-130 160-200"
              fill="none"
              stroke={GOLD}
              strokeOpacity={0.14}
              strokeWidth={1}
            />
            <path
              d="M240 900 120 620M1200 900l120-280M360 900l-120-280M1080 900l120-280"
              fill="none"
              stroke={t.pattern}
              strokeWidth={1}
              opacity={0.7}
            />
          </g>

          <path id="mihrabPath" d={MIHRAB_PATH} fill="url(#mihrabFill)" />

          <path
            d={MIHRAB_PATH}
            fill="none"
            stroke={EMERALD_DEEP}
            strokeWidth={44}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={MIHRAB_PATH}
            fill="none"
            stroke={GOLD}
            strokeWidth={22}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={MIHRAB_PATH}
            fill="none"
            stroke={BRASS_WARM}
            strokeWidth={12}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={MIHRAB_PATH}
            fill="none"
            stroke={JADE_ACTIVE}
            strokeWidth={5}
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#emeraldGlow)"
          />

          <text
            x="720"
            y="215"
            textAnchor="middle"
            fontSize={30}
            fontWeight={700}
            fill={t.title}
            fontFamily="'Playfair Display', 'Cormorant Garamond', serif"
          >
            Pendamping Ibadah
          </text>

          <g transform="translate(720, 450)">
            <circle r="150" fill="none" stroke="#0f3027" strokeOpacity={0.6} strokeWidth={2} />
            <circle r="110" fill="none" stroke={JADE_ACTIVE} strokeOpacity={0.4} strokeWidth={2} />
            <circle r="70" fill="none" stroke={GOLD} strokeOpacity={0.5} strokeWidth={1.5} />
            <circle r="30" fill="none" stroke={BRASS_WARM} strokeOpacity={0.6} strokeWidth={1} />

            {reducedMotion ? null : (
              <path
                d="M0-30L0-15A15 15 0 0 1 0-15A15 15 0 0 1 0-30Z"
                fill="#0f3027"
                opacity={0.4}
              />
            )}

            <g transform="scale(0.65)">
              <rect x="-60" y="-60" width="120" height="120" fill="rgba(45, 212, 159, 0.08)" stroke="#0f3027" strokeWidth={2} />
              <rect x="-60" y="-60" width="120" height="120" fill="rgba(45, 212, 159, 0.08)" stroke="#0f3027" strokeWidth={2} transform="rotate(45)" />
            </g>
            <g fill="none" stroke="#0f3027" strokeOpacity={0.7} strokeWidth={1.2}>
              <rect x="-60" y="-60" width="120" height="120" />
              <rect x="-60" y="-60" width="120" height="120" transform="rotate(45)" />
              <path d="M-150 0H150M0-150V150M-106-106L106 106M-106 106L106-106" />
            </g>

            <circle
              r="24"
              fill={JADE_ACTIVE}
              filter="url(#emeraldGlow)"
              style={{ boxShadow: "0 0 25 rgba(45, 212, 159, 0.5)" }}
            />
            <circle r="12" fill={GOLD} />
            <circle r="5" fill="#fef08a" />

            <g
              transform="translate(0, 80)"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "4px",
              }}
            >
              {activeIcon()}
              <span
                className="text-center text-[10px] tracking-widest capitalize"
                style={{ color: t.activeLabel }}
              >
                {activeLabel}
              </span>
            </g>
          </g>

          {MENU_ITEMS.map((item) => {
            const index = MENU_ITEMS.findIndex((m) => m.label === item.label)
            const isActive = index === activeIndex

            return (
              <g
                key={item.id}
                transform={`translate(${item.x}, ${item.y})`}
                onClick={() => setActiveIndex(index)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault()
                    setActiveIndex(index)
                  }
                }}
                style={{ cursor: "pointer" }}
                className={isActive ? "focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-950" : ""}
              >
                <circle
                  r="28"
                  fill={isActive ? JADE_ACTIVE : t.nodeBg}
                  stroke={isActive ? GOLD : t.nodeBorder}
                  strokeWidth={isActive ? 2.5 : 1.8}
                  style={{ boxShadow: isActive ? `0 0 20 rgba(45, 212, 159, 0.4)` : "none" }}
                />
                <g
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={isActive ? 2.2 : 1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {activeIcon()}
                </g>
                <text
                  y="50"
                  textAnchor="middle"
                  fontSize={12}
                  fontWeight={isActive ? 600 : 500}
                  fill={isActive ? t.activeLabel : t.nodeLabel}
                >
                  {item.label}
                </text>
              </g>
            )
          })}

          <g
            onClick={() => setActiveIndex((i) => (i === 0 ? MENU_ITEMS.length - 1 : i - 1))}
            role="button"
            tabIndex={0}
            aria-label="Menu sebelumnya"
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                setActiveIndex((i) => (i === 0 ? MENU_ITEMS.length - 1 : i - 1))
              }
            }}
            style={{ cursor: "pointer" }}
          >
            <rect x="680" y="720" width="34" height="34" rx="8" fill={t.ctrlBg} stroke={t.ctrlBorder} strokeWidth={1} />
            <path
              d="M703 730 695 737l8 7"
              fill="none"
              stroke={t.ctrlText}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          <g
            onClick={() => rotate(1)}
            role="button"
            tabIndex={0}
            aria-label="Menu berikutnya"
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                rotate(1)
              }
            }}
            style={{ cursor: "pointer" }}
          >
            <rect x="726" y="720" width="34" height="34" rx="8" fill={t.ctrlBg} stroke={t.ctrlBorder} strokeWidth={1} />
            <path
              d="M741 730l8 7-8 7"
              fill="none"
              stroke={t.ctrlText}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {isSmallScreen ? (
            <g
              transform="translate(0, 300)"
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "8px",
                flexWrap: "wrap",
              }}
            >
              {MENU_ITEMS.map((_item, i) => (
                <div
                  key={i}
                  className="relative group inline-flex"
                  style={{
                    width: 28,
                    height: 28,
                    margin: "0 3px",
                  }}
                >
                  <span
                    className="absolute inset-0 flex items-center justify-center text-xs font-medium"
                    style={{ color: t.nodeLabel, width: "100%", height: "100%", textAlign: "center" }}
                    aria-hidden={true}
                  >
                    {i + 1}
                  </span>
                  <circle
                    r="14"
                    fill={t.ctrlBg}
                    stroke={t.ctrlBorder}
                    strokeWidth={1.5}
                    style={{
                      boxShadow: i === activeIndex ? `0 0 0 3px ${JADE_ACTIVE}` : "none",
                    }}
                  />
                </div>
              ))}
            </g>
          ) : (
            <g
              transform="translate(0, 300)"
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "12px",
              }}
            >
              {MENU_ITEMS.map((_item, i) => (
                <div
                  key={i}
                  className="relative group inline-flex"
                  style={{
                    width: 32,
                    height: 32,
                    margin: "0 4px",
                  }}
                >
                  <span
                    className="absolute inset-0 flex items-center justify-center text-xs font-medium"
                    style={{ color: t.nodeLabel, width: "100%", height: "100%", textAlign: "center" }}
                    aria-hidden={true}
                  >
                    {i + 1}
                  </span>
                  <circle
                    r="16"
                    fill={t.ctrlBg}
                    stroke={t.ctrlBorder}
                    strokeWidth={1.5}
                    style={{
                      transition: "stroke-color 0.2s",
                      boxShadow: i === activeIndex ? `0 0 0 3px ${JADE_ACTIVE}` : "none",
                    }}
                  />
                </div>
              ))}
            </g>
          )}
        </svg>
      </main>

      <div
        className="mt-4 flex justify-center pt-2"
        style={{ color: t.title, fontFamily: "'Playfair Display', 'Cormorant Garamond', serif" }}
      >
        <span
          className="text-sm uppercase tracking-wider opacity-60"
          style={{ color: t.title }}
        >
          Your Worship Companion
        </span>
      </div>
    </div>
  )
}