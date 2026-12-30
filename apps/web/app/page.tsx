"use client"
import { useState, useEffect } from "react"

const ITEMS = [
  { label: "Dzikir", Icon: TasbihIcon },
  { label: "Murattal", Icon: MuratalIcon },
  { label: "Doa", Icon: DoaIcon },
  { label: "Hukum Tajwid", Icon: TajwidIcon },
  { label: "Asbabun Nuzul", Icon: AsbabunNuzulIcon },
  { label: "Hadis", Icon: HadithIcon },
  { label: "Al-Qur'an", Icon: QuranIcon },
]

const CX = 720
const CY = 450
const ORBIT_R = 125
const ANGLES = [0, 51.4, 102.8, 154.3, 205.7, 257.2, 308.6]

const MIHRAB_PATH =
  "M 430 900 L 430 540 C 430 350 560 270 640 165 C 680 112 705 80 720 60 C 735 80 760 112 800 165 C 880 270 1010 350 1010 540 L 1010 900 Z"

type Theme = "dark" | "light"

const COLORS = {
  dark: {
    wrapper: "#060d13",
    pola: "#132430",
    mihrabFrom: "#07141d",
    mihrabTo: "#0d2730",
    title: "#e6c88a",
    outerFrame: "#1b2f3c",
    innerFrame: "#0b1820",
    emerald: "#18f0b0",
    activeBg: "#12d69a",
    activeStroke: "#7dfad4",
    activeLabel: "#051018",
    inactiveBg: "#12222e",
    inactiveStroke: "#2e4759",
    inactiveIcon: "#cbd5e1",
    inactiveLabel: "#94a3b8",
    ctrlBg: "#12222e",
    ctrlStroke: "#2e4759",
    ctrlText: "#cbd5e1",
    bottomText: "#e6c88a",
  },
  light: {
    wrapper: "#efe9dc",
    pola: "#e2d8c5",
    mihrabFrom: "#f6f1e6",
    mihrabTo: "#dfe9e2",
    title: "#1b2b27",
    outerFrame: "#e2d7c3",
    innerFrame: "#f3ede0",
    emerald: "#6ee7c8",
    activeBg: "#0f5c4a",
    activeStroke: "#7dfad4",
    activeLabel: "#f5f2e8",
    inactiveBg: "#faf6ee",
    inactiveStroke: "#d5cab4",
    inactiveIcon: "#1e3832",
    inactiveLabel: "#6b5b3e",
    ctrlBg: "#faf6ee",
    ctrlStroke: "#d5cab4",
    ctrlText: "#1e3832",
    bottomText: "#1b2b27",
  },
} as const

function QuranIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5.0812 1.75H18.9188a2.5625 2.5625 0 0 1 2.5625 2.5625V19.9438a2.3063 2.3063 0 0 1 -2.3063 2.3063H5.0812a2.5625 2.5625 0 0 1 -2.5625 -2.5625V4.3125a2.5625 2.5625 0 0 1 2.5625 -2.5625Z"/>
      <path d="M2.5187 17.6375H19.175a2.3063 2.3063 0 0 1 2.3063 2.3063"/>
      <path d="M12 5.0812c1.845 1.23 3.075 2.665 3.075 4.6125V14.3063H8.925V9.6938c0 -1.9475 1.23 -3.3825 3.075 -4.6125Z"/>
    </svg>
  )
}
function TasbihIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="8.064" cy="15.1468" r="1.558"/>
      <circle cx="5.0402" cy="12.5228" r="1.558"/>
      <circle cx="4.292" cy="8.638" r="1.558"/>
      <circle cx="6.3727" cy="5.2555" r="1.558"/>
      <circle cx="10.0013" cy="3.5232" r="1.558"/>
      <circle cx="14.009" cy="3.5232" r="1.558"/>
      <circle cx="17.6273" cy="5.2657" r="1.558"/>
      <circle cx="19.708" cy="8.6483" r="1.558"/>
      <circle cx="18.9598" cy="12.533" r="1.558"/>
      <circle cx="15.9258" cy="15.1468" r="1.558"/>
      <circle cx="12" cy="16.4895" r="1.558"/>
      <path d="M12 18.2422c-0.3895 1.4658 -2.542 1.4658 -3.1263 3.608"/>
      <path d="M12 18.2422c0.2973 1.558 -0.1948 2.3473 -0.1948 3.9975"/>
    </svg>
  )
}
function MuratalIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4.3125 9.95V9.4375a7.6873 7.6873 0 0 1 15.375 0V9.95"/>
      <rect x="2.775" y="7.3875" width="3.075" height="4.1" rx="1.5375" fill="currentColor"/>
      <rect x="18.15" y="7.3875" width="3.075" height="4.1" rx="1.5375" fill="currentColor"/>
      <path d="M1.75 17.0225C6.055 17.33 9.4375 19.175 12 22.25c2.5625 -3.075 5.945 -4.92 10.25 -5.2275"/>
      <path d="M3.595 17.1763L3.8512 14.5625C7.49 14.9725 10.0525 16.715 12 19.0725c1.9475 -2.3575 4.51 -4.1 8.1488 -4.51l0.2563 2.6138"/>
    </svg>
  )
}
function DoaIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M3.8 7.5156V5.3375A1.1529 1.1529 0 0 1 6.1062 5.3375V3.8A1.1529 1.1529 0 0 1 8.4125 3.8V4.825A1.1529 1.1529 0 0 1 10.7188 4.825V16.8688A4.4841 4.4841 0 0 1 1.75 16.8688V10.8469A1.0248 1.0248 0 0 1 3.8 10.8469V13.6656C5.153 13.6656 6.26 15.4983 6.26 16.9969"/>
      <path d="M6.1062 5.3375V9.5656"/>
      <path d="M8.4125 4.825V9.5656"/>
      <path d="M20.2 7.5156V5.3375A1.1529 1.1529 0 0 0 17.8938 5.3375V3.8A1.1529 1.1529 0 0 0 15.5875 3.8V4.825A1.1529 1.1529 0 0 0 13.2813 4.825V16.8688A4.4841 4.4841 0 0 0 22.25 16.8688V10.8469A1.0248 1.0248 0 0 0 20.2 10.8469V13.6656C18.847 13.6656 17.74 15.4983 17.74 16.9969"/>
      <path d="M17.8938 5.3375V9.5656"/>
      <path d="M15.5875 4.825V9.5656"/>
    </svg>
  )
}
function TajwidIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M7.3875 5.7475L9.13 2.8775C10.8725 4.1075 13.845 5.03 16.6125 2.0062"/>
      <path d="M2.8775 9.1812v0.9225a1.076 1.076 0 0 0 2.1525 0v-0.9225v0.9225a1.076 1.076 0 0 0 2.1525 0v-0.9225"/>
      <path d="M10.155 7.9V7.1313L14.9725 7.5413C12.3075 8.4125 9.54 9.95 9.54 12.1025C9.54 13.7425 10.975 14.255 12.615 14.2038C13.7425 14.1525 14.7675 13.845 15.5875 13.2813"/>
      <path d="M12.615 11.59h0.0103"/>
      <path d="M21.5325 9.2325c-1.1787 -0.5638 -2.6137 -0.615 -3.895 -0.205c1.23 0.41 2.3575 1.2813 2.9213 2.665"/>
      <path d="M1.75 17.0225C6.055 17.33 9.4375 19.175 12 22.25c2.5625 -3.075 5.945 -4.92 10.25 -5.2275"/>
      <path d="M3.595 17.1763L3.8512 14.5625C7.49 14.9725 10.0525 16.715 12 19.0725c1.9475 -2.3575 4.51 -4.1 8.1488 -4.51l0.2563 2.6138"/>
    </svg>
  )
}
function AsbabunNuzulIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M14.7675 4.7225A2.87 2.87 0 1 0 10.8725 7.49C11.59 7.9 12 8.515 12 9.335V13.025"/>
      <path d="M9.4375 10.4625L12 13.025l2.5625 -2.5625"/>
      <path d="M1.75 17.0225C6.055 17.33 9.4375 19.175 12 22.25c2.5625 -3.075 5.945 -4.92 10.25 -5.2275"/>
      <path d="M3.595 17.1763L3.8512 14.5625C7.49 14.9725 10.0525 16.715 12 19.0725c1.9475 -2.3575 4.51 -4.1 8.1488 -4.51l0.2563 2.6138"/>
    </svg>
  )
}
function HadithIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M1.75 16.6125a2.05 2.05 0 0 0 2.05 2.05h13.8375l3.5875 3.5875V3.8a2.05 2.05 0 0 0 -2.05 -2.05H3.8a2.05 2.05 0 0 0 -2.05 2.05Z"/>
      <path d="M8.4125 4.62v7.175"/>
      <path d="M11.5285 11.795V9.95"/>
      <path d="M14.4703 11.795V9.54a1.8345 1.8345 0 0 1 3.6695 0v2.255H6.383C5.3785 11.795 4.825 12.615 4.825 13.64C4.825 14.665 5.3785 15.485 6.383 15.485H17.9655"/>
    </svg>
  )
}

function MihrabCanvas({ t }: { t: (typeof COLORS)[keyof typeof COLORS] }) {
  return (
    <svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      style={{ width: "100%", height: "calc(100vh - 52px)", display: "block" }}
    >
      <defs>
        <pattern
          id="girih"
          width="90"
          height="90"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 45 L90 45 M45 0 L45 90 M15 15 L75 75 M75 15 L15 75 M15 45 Q 45 15 75 45 M 45 15 Q 45 75 75 45"
            stroke={t.pola}
            strokeWidth="1"
            fill="none"
            opacity={0.6}
          />
        </pattern>
        <pattern
          id="arabesque"
          width="70"
          height="70"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M10 35 Q 30 10 50 35 T 10 35 M 35 10 Q 60 30 35 50 T 10 30 T 35 10"
            stroke={t.pola}
            strokeWidth="1"
            fill="none"
            opacity={0.5}
          />
          <circle cx="35" cy="35" r="2" fill={t.pola} opacity="0.6"/>
        </pattern>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8a6d3b" />
          <stop offset="50%" stopColor="#c8a96e" />
          <stop offset="100%" stopColor="#8a6d3b" />
        </linearGradient>
        <linearGradient id="sanctuaryGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={t.mihrabFrom} />
          <stop offset="100%" stopColor={t.mihrabTo} />
        </linearGradient>
      </defs>

      {/* Latar + pola girih */}
      <rect width="1440" height="900" fill={t.wrapper} />
      <rect width="1440" height="900" fill="url(#girih)" opacity={0.9} />

      {/* Bingkai luar sayap mihrab (spandrel) dengan lubang ceruk */}
      <path
        d={`M 240 900 L 240 460 L 430 540 ${MIHRAB_PATH.slice(1)} L 1200 460 L 1200 900 Z`}
        fill="url(#arabesque)"
        fillRule="evenodd"
      />

      {/* Isi ceruk mihrab */}
      <path d={MIHRAB_PATH} fill="url(#sanctuaryGrad)" />

      {/* Lapisan garis lengkung di SATU path tengah, menumpuk */}
      <path id="mihrabLine" d={MIHRAB_PATH.slice(0, -1)} fill="none" />

      <use href="#mihrabLine" stroke={t.outerFrame} strokeWidth="46" strokeLinecap="round" strokeLinejoin="round" />
      <use href="#mihrabLine" stroke="url(#goldGrad)" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
      <use href="#mihrabLine" stroke={t.innerFrame} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
      <use
        href="#mihrabLine"
        stroke={t.emerald}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#glow)"
      />
    </svg>
  )
}

function Mandala({ t }: { t: (typeof COLORS)[keyof typeof COLORS] }) {
  return (
    <g transform="translate(720, 450)">
      <circle r={125} fill="none" stroke="#c8a96e" strokeOpacity="0.45" strokeWidth="1.5" />

      <g>
        <rect x="-42" y="-42" width="84" height="84" fill="rgba(16,185,129,0.12)" stroke="url(#goldGrad)" strokeWidth="3.5" />
        <rect x="-42" y="-42" width="84" height="84" fill="rgba(16,185,129,0.12)" stroke="url(#goldGrad)" strokeWidth="3.5" transform="rotate(45)" />
      </g>

      <g transform="scale(0.68)">
        <rect x="-42" y="-42" width="84" height="84" fill="none" stroke="#c8a96e" strokeWidth="2" strokeOpacity="0.9" />
        <rect x="-42" y="-42" width="84" height="84" fill="none" stroke="#c8a96e" strokeWidth="2" strokeOpacity="0.9" transform="rotate(45)" />
        <path d="M -52 -52 L 52 52 M 52 -52 L -52 52" stroke="#c8a96e" strokeWidth="1" opacity="0.5" fill="none" />
      </g>

      <circle r={20} fill="#10b981" filter="url(#glow)" />
      <circle r={10} fill="#c8a96e" />
      <circle r={3.5} fill="#fef08a" />
    </g>
  )
}

function NodeItem({ t, item, angle, isActive, onClick }: { t: (typeof COLORS)[keyof typeof COLORS]; item: (typeof ITEMS)[number]; angle: number; isActive: boolean; onClick: () => void }) {
  const Icon = item.Icon
  return (
    <g className="node" data-id={item.label} transform={`translate(${CX},${CY}) rotate(${angle}) translate(0,${-ORBIT_R})`}>
      <g transform={`rotate(${-angle})`}>
          <circle
            r="24"
            fill={isActive ? t.activeBg : t.inactiveBg}
            stroke={isActive ? t.activeStroke : t.inactiveStroke}
            strokeWidth={isActive ? 3 : 1.5}
            filter={isActive ? "url(#glow)" : undefined}
            style={{ cursor: "pointer" }}
            onClick={onClick}
          />
        <svg viewBox="0 0 24 24" width="16" height="16" x="-8" y="-8" stroke={isActive ? "#ffffff" : t.inactiveIcon} strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <Icon />
        </svg>
        <text
          x="0"
          y="42"
          textAnchor="middle"
          fontSize="13"
          fontWeight={isActive ? "700" : "400"}
          fill={isActive ? t.activeLabel : t.inactiveLabel}
          pointerEvents="none"
        >
          {item.label}
        </text>
      </g>
    </g>
  )
}

export default function Page() {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof document === "undefined") return "dark"
    return document.documentElement.classList.contains("theme-light") ? "light" : "dark"
  })
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const root = document.documentElement
    root.classList.remove("theme-dark", "theme-light")
    root.classList.add(`theme-${theme}`)
    localStorage.setItem("myquran-theme", theme)
    const onChange = () => {
      setTheme(root.classList.contains("theme-light") ? "light" : "dark")
    }
    window.addEventListener("themechange", onChange)
    return () => window.removeEventListener("themechange", onChange)
  }, [theme])

  const t = COLORS[theme]
  const active = ITEMS[activeIndex]!
  const rotate = (dir: number) => setActiveIndex((i) => (i + dir + ITEMS.length) % ITEMS.length)

  return (
    <div
      className={theme === "dark" ? "theme-dark" : "theme-light"}
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        background: t.wrapper,
        color: t.inactiveLabel,
      }}
      suppressHydrationWarning
    >
      <MihrabCanvas t={t} />
      <Mandala t={t} />

      {/* Judul */}
      <text
        x="720"
        y="225"
        textAnchor="middle"
        fontFamily="Georgia, serif"
        fontWeight="700"
        fontSize="32"
        fill={t.title}
        pointerEvents="none"
      >
        Pendamping Ibadah
      </text>

      {/* 7 node menu orbital */}
      {ITEMS.map((item, i) => (
        <NodeItem key={item.label} t={t} item={item} angle={ANGLES[i]!} isActive={i === activeIndex} onClick={() => setActiveIndex(i)} />
      ))}

      {/* Kontrol bawah */}
      <text
        x="720"
        y="645"
        textAnchor="middle"
        fontSize="18"
        fontWeight="600"
        fill={t.bottomText}
        pointerEvents="none"
      >
        {active.label}
      </text>
      <g
        style={{ cursor: "pointer" }}
        onClick={() => rotate(-1)}
      >
        <rect x="680" y="668" width="30" height="34" rx="6" fill={t.ctrlBg} stroke={t.ctrlStroke} strokeWidth="1.5" />
        <text x="695" y="691" textAnchor="middle" fontSize="20" fontWeight="700" fill={t.ctrlText} pointerEvents="none">&lt;</text>
      </g>
      <g
        style={{ cursor: "pointer" }}
        onClick={() => rotate(1)}
      >
        <rect x="730" y="668" width="30" height="34" rx="6" fill={t.ctrlBg} stroke={t.ctrlStroke} strokeWidth="1.5" />
        <text x="745" y="691" textAnchor="middle" fontSize="20" fontWeight="700" fill={t.ctrlText} pointerEvents="none">&gt;</text>
      </g>
    </div>
  )
}
