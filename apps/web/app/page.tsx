"use client"
import { useState, useEffect } from "react"

const ITEMS = [
  { label: "Dzikir", href: "/zikir" },
  { label: "Al-Qur'an", href: "/quran" },
  { label: "Hadis", href: "/hadith" },
  { label: "Asbabun Nuzul", href: "/asbabun-nuzul" },
  { label: "Murattal", href: "/murottal" },
  { label: "Doa", href: "/doa" },
  { label: "Hukum Tajwid", href: "/tajwid" },
]

const CX = 720
const CY = 440
const ORBIT_R = 118
const NODE = 44

const NODE_POS = [
  { label: "Dzikir", x: 0, y: -118, active: true },    // -90°
  { label: "Al-Qur'an", x: -92, y: -74 },              // -141°
  { label: "Hadis", x: -118, y: 0 },                   // -180°
  { label: "Asbabun Nuzul", x: -92, y: 74 },           // -219°
  { label: "Murattal", x: 92, y: -74 },                // -39°
  { label: "Doa", x: 118, y: 0 },                      // 0°
  { label: "Hukum Tajwid", x: 92, y: 74 },             // 39°
]

const ICONS = [
  TasbihIcon,
  QuranIcon,
  HadithIcon,
  AsbabunNuzulIcon,
  MuratalIcon,
  DoaIcon,
  TajwidIcon,
] as const

type Theme = "dark" | "light"

const COLORS = {
  dark: {
    wrapper: "#060c12",
    text: "#cbd5e1",
    latticeBg: "#070e14",
    latticeLine: "#132431",
    mihrabFrom: "#08151e",
    mihrabTo: "#0d222e",
    outerFrame: "#162633",
    gold: "#d4b475",
    emerald: "#10e5a0",
    title: "#e6c88a",
    activeBg: "#10b981",
    activeShadow: "0 0 22px #10b981",
    iconActive: "#ffffff",
    inactiveBg: "#12212c",
    inactiveBorder: "#2c4254",
    iconInactive: "#cbd5e1",
    ctrlLabel: "#cbd5e1",
    ctrlBtnBg: "#15222d",
    ctrlBtnBorder: "#2c4354",
    ctrlBtnText: "#9fb3c8",
  },
  light: {
    wrapper: "#efe8db",
    text: "#1f3a34",
    latticeBg: "#efe8db",
    latticeLine: "#e2d8c5",
    mihrabFrom: "#f5efe4",
    mihrabTo: "#e6dccb",
    outerFrame: "#e5dbc8",
    gold: "#d4b475",
    emerald: "#10e5a0",
    title: "#1b2b27",
    activeBg: "#0f5c4a",
    activeShadow: "0 0 20px #8fe3c8",
    iconActive: "#ffffff",
    inactiveBg: "#faf6ed",
    inactiveBorder: "#d8ceb8",
    iconInactive: "#1f3a34",
    ctrlLabel: "#1f3a34",
    ctrlBtnBg: "#f3efe0",
    ctrlBtnBorder: "#d9cfb8",
    ctrlBtnText: "#1f3a34",
  },
} as const

function archPath() {
  return "M 360 900 L 360 520 C 360 420 500 380 720 48 L 720 48 C 940 380 1080 420 1080 520 L 1080 900 Z"
}

function archLine() {
  return "M 500 520 C 500 420 600 380 720 48 C 840 380 940 420 940 520"
}

function archLineInner() {
  return "M 510 510 C 510 430 620 390 720 68 C 820 390 930 430 930 510"
}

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
      className="absolute inset-0 w-full h-full z-0"
      style={{ display: "block" }}
    >
      <defs>
        <pattern
          id="lattice"
          x="0"
          y="0"
          width="80"
          height="80"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 40 L80 40 M40 0 L40 80 M10 10 L70 70 M70 10 L10 70"
            stroke={t.latticeLine}
            strokeWidth="1.5"
            fill="none"
            opacity={0.55}
          />
        </pattern>
        <filter id="glowGreen" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="10" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8a6d3b" />
          <stop offset="50%" stopColor={t.gold} />
          <stop offset="100%" stopColor="#8a6d3b" />
        </linearGradient>
        <linearGradient id="cerukGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={t.mihrabFrom} />
          <stop offset="100%" stopColor={t.mihrabTo} />
        </linearGradient>
        <linearGradient id="innerGlow" x1="0%" x2="100%">
          <stop offset="0%" stopColor={t.emerald} stopOpacity="0.25" />
          <stop offset="22%" stopOpacity="0" />
          <stop offset="78%" stopOpacity="0" />
          <stop offset="100%" stopColor={t.emerald} stopOpacity="0.25" />
        </linearGradient>
      </defs>

      {/* Lattice full-screen */}
      <rect x="0" y="0" width="1440" height="900" fill={t.latticeBg} />
      <rect x="0" y="0" width="1440" height="900" fill="url(#lattice)" opacity={0.8} />

      {/* Isi ceruk mihrab */}
      <path
        d="M 500 520 L 940 520 L 940 900 L 500 900 Z"
        fill="url(#cerukGrad)"
      />
      <rect x="500" y="520" width="440" height="380" fill="url(#innerGlow)" />

      {/* Bingkai luar ukiran arabesque (~80px, sayap melebar ke 360/1080) */}
      <path d={archPath()} fill="none" stroke={t.outerFrame} strokeWidth="80" strokeLinejoin="round" />

      {/* Pita emas/champagne (~18px) */}
      <path d={archLine()} fill="none" stroke="url(#goldGrad)" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />

      {/* Pita dalam glow emerald (~6px) */}
      <path
        d={archLineInner()}
        fill="none"
        stroke={t.emerald}
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#glowGreen)"
      />
    </svg>
  )
}

function octagonPath(r: number) {
  let d = ""
  for (let i = 0; i <= 8; i++) {
    const a = (i * 45) * (Math.PI / 180)
    d += (i === 0 ? "M" : "L") + (r * Math.cos(a)).toFixed(2) + " " + (r * Math.sin(a)).toFixed(2) + " "
  }
  d += "Z"
  return d
}

function octagramPath(side: number) {
  const r = side / Math.sqrt(2)
  const pts = [
    [r, 0],
    [side / 2, side / 2],
    [0, r],
    [-side / 2, side / 2],
    [-r, 0],
    [-side / 2, -side / 2],
    [0, -r],
    [side / 2, -side / 2],
  ]
  let d = ""
  const sq1 = [0, 2, 4, 6]
  const sq2 = [1, 3, 5, 7]
  ;[sq1, sq2].forEach((sq) => {
    sq.forEach((idx, i) => {
      const [x, y] = pts[idx] as [number, number]
      d += (i === 0 ? "M" : "L") + x.toFixed(2) + " " + y.toFixed(2) + " "
    })
    d += "Z "
  })
  return d
}

function Mandala({ t, isDark }: { t: (typeof COLORS)[keyof typeof COLORS]; isDark: Theme }) {
  return (
    <svg
      viewBox="-220 -220 440 440"
      className="w-[195px] h-[195px] drop-shadow-[0_0_28px_rgba(216,183,116,0.35)]"
      style={isDark === "light" ? { filter: "drop-shadow(0 0 24px rgba(143,227,200,0.35))" } : {}}
    >
      <defs>
        <filter id="rosetteGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <circle r={155} fill="none" stroke={t.gold} strokeWidth="1" opacity={0.3} />
      <circle r={122} fill="none" stroke={t.gold} strokeWidth="1" opacity={0.35} />

      <path d={octagramPath(110)} fill="#10b981" fillOpacity="0.12" stroke={t.gold} strokeWidth="2.5" strokeLinejoin="round" />
      <path d={octagramPath(110)} fill="none" stroke={t.gold} strokeWidth="1" opacity="0.5" />
      <path d={octagonPath(55)} fill="none" stroke={t.gold} strokeWidth="1.5" opacity="0.6" />

      <circle r={12} fill="#10b981" filter="url(#rosetteGlow)" />
      <circle r={4} fill={t.gold} />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
        const a = (deg * Math.PI) / 180
        const x = 8 * Math.cos(a)
        const y = 8 * Math.sin(a)
        return (
          <path
            key={deg}
            d="M 0 -3 Q 2 -1 0 2 Q -2 -1 0 -3"
            stroke={t.gold}
            strokeWidth="1.2"
            fill="none"
            transform={`translate(${x.toFixed(2)},${y.toFixed(2)}) rotate(${deg})`}
          />
        )
      })}
    </svg>
  )
}

export default function Page() {
  const [isDark, setIsDark] = useState<Theme>(() => {
    if (typeof window === "undefined") return "dark"
    const saved = localStorage.getItem("myquran-theme")
    if (saved !== null) return (saved === "dark" ? "dark" : "light")
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
  })
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark === "dark")
    const sync = () => {
      const next: Theme = isDark === "dark" ? "light" : "dark"
      localStorage.setItem("myquran-theme", next)
      setIsDark(next)
    }
    window.addEventListener("themechange", sync)
    return () => window.removeEventListener("themechange", sync)
  }, [isDark])

  const t = COLORS[isDark]
  const active = ITEMS[activeIndex]!
  const rotate = (dir: number) => setActiveIndex((i) => (i + dir + ITEMS.length) % ITEMS.length)

  return (
    <main
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        background: t.wrapper,
        color: t.text,
        zIndex: 0,
      }}
    >
      {/* Kanvas SVG 1440x900 penuh layar */}
      <MihrabCanvas t={t} />

      {/* Mandala di pusat (720, 440) */}
      <div style={{ position: "absolute", left: "50%", top: "48.8%", transform: "translate(-50%, -50%)", width: 0, height: 0, zIndex: 5 }}>
        <Mandala t={t} isDark={isDark} />
      </div>

      {/* Judul utama di (720, 210) */}
      <h1
        className="font-serif font-bold"
        style={{
          position: "absolute",
          left: "50%",
          top: "23.3%",
          transform: "translate(-50%, -50%)",
          fontSize: "28px",
          lineHeight: "1.2",
          textAlign: "center",
          color: t.title,
          zIndex: 10,
          userSelect: "none",
        }}
      >
        Pendamping Ibadah
      </h1>

      {/* Container menu berpusat di (720, 440) */}
      <div style={{ position: "absolute", left: "50%", top: "48.8%", transform: "translate(-50%, -50%)", width: 0, height: 0, zIndex: 10 }}>
        {ITEMS.map((it, i) => {
          const Icon = ICONS[i] as (props: { className?: string }) => JSX.Element
          const isActive = i === activeIndex
          const pos = NODE_POS[i]!
          return (
            <button
              key={it.label}
              onClick={() => setActiveIndex(i)}
              style={{
                position: "absolute",
                left: `${pos.x - NODE / 2}px`,
                top: `${pos.y - NODE / 2}px`,
                width: `${NODE}px`,
                height: `${NODE}px`,
              }}
            >
              <span
                style={{
                  width: `${NODE}px`,
                  height: `${NODE}px`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: "50%",
                  background: isActive ? t.activeBg : t.inactiveBg,
                  border: isActive
                    ? `2px solid ${isDark === "dark" ? "#5eead4" : "#8fe3c8"}`
                    : `1.5px solid ${t.inactiveBorder}`,
                  color: isActive ? t.iconActive : t.iconInactive,
                  boxShadow: isActive ? t.activeShadow : "0 2px 8px rgba(0,0,0,0.35)",
                }}
              >
                <Icon className="w-6 h-6" />
              </span>
              <span
                style={{
                  marginTop: 4,
                  fontSize: "10px",
                  fontWeight: 600,
                  lineHeight: 1,
                  textAlign: "center",
                  whiteSpace: "nowrap",
                  color: isActive ? (isDark === "dark" ? "#e2d1a8" : "#1b2b27") : t.text,
                }}
              >
                {it.label}
              </span>
            </button>
          )
        })}
      </div>

      {/* Kontrol bawah: label aktif di (720, 650), tombol di (720, 685) */}
      <div style={{ position: "absolute", left: "50%", top: "72.2%", transform: "translate(-50%, -50%)", display: "flex", flexDirection: "column", alignItems: "center", zIndex: 10 }}>
        <span style={{ fontSize: "16px", fontWeight: 600, color: t.ctrlLabel, marginBottom: "8px" }}>{active.label}</span>
        <div style={{ display: "flex", gap: 8 }}>
          <button
            onClick={() => rotate(-1)}
            style={{
              width: 36, height: 36, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center",
              background: t.ctrlBtnBg, border: `1px solid ${t.ctrlBtnBorder}`, color: t.ctrlBtnText, cursor: "pointer",
            }}
          >
            &lt;
          </button>
          <button
            onClick={() => rotate(1)}
            style={{
              width: 36, height: 36, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center",
              background: t.ctrlBtnBg, border: `1px solid ${t.ctrlBtnBorder}`, color: t.ctrlBtnText, cursor: "pointer",
            }}
          >
            &gt;
          </button>
        </div>
      </div>
    </main>
  )
}
