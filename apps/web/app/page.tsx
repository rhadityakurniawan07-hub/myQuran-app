"use client"
import { useState, useEffect } from "react"
import Link from "next/link"

const ITEMS = [
  { label: "Dzikir", href: "/zikir" },
  { label: "Al-Qur'an", href: "/quran" },
  { label: "Hadis", href: "/hadith" },
  { label: "Asbabun Nuzul", href: "/asbabun-nuzul" },
  { label: "Murattal", href: "/murottal" },
  { label: "Doa", href: "/doa" },
  { label: "Hukum Tajwid", href: "/tajwid" },
]

// Layar sudut (0° = kanan, searah jarum jam): atas, kiri atas, kiri, kiri bawah, kanan atas, kanan, kanan bawah
const ANGLES = [-90, -140, -180, -220, -40, 0, 40]
const ORBIT_R = 250
const NODE = 48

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

const ICONS = [TasbihIcon, QuranIcon, HadithIcon, AsbabunNuzulIcon, MuratalIcon, DoaIcon, TajwidIcon]

type Theme = {
  bg: string
  mihrabOuter: string
  mihrabInner: string
  goldFrom: string
  goldMid: string
  goldTo: string
  emerald: string
  emeraldGlow: string
  latticeLine: string
  latticeBg: string
  title: string
  titleTo: string
  label: string
  activeBg: string
  activeRing: string
  activeShadow: string
  iconActive: string
  inactiveBg: string
  inactiveBorder: string
  iconInactive: string
}

const THEME = {
  dark: {
    bg: "#060c12",
    mihrabOuter: "#1a2c38",
    mihrabInner: "#253c4a",
    goldFrom: "#6b552b",
    goldMid: "#e6c786",
    goldTo: "#9a7b43",
    emerald: "#00f5a0",
    emeraldGlow: "#00f5a0",
    latticeLine: "#142330",
    latticeBg: "#070d14",
    title: "#e8cd93",
    titleTo: "#c9a24f",
    label: "#cbd5e1",
    activeBg: "#18c98e",
    activeRing: "#5eead4",
    activeShadow: "0 0 25px #10b981",
    iconActive: "#ffffff",
    inactiveBg: "#12202b",
    inactiveBorder: "#2c4252",
    iconInactive: "#cbd5e1",
  },
  light: {
    bg: "#efe8da",
    mihrabOuter: "#e5dccb",
    mihrabInner: "#f5efe2",
    goldFrom: "#bca679",
    goldMid: "#f7ebd2",
    goldTo: "#c7b288",
    emerald: "#6ee7b7",
    emeraldGlow: "#a7f3d0",
    latticeLine: "#dfd6c3",
    latticeBg: "#efe9dc",
    title: "#1b2b27",
    titleTo: "#1b2b27",
    label: "#1f3a34",
    activeBg: "#0f5c4a",
    activeRing: "#8fe3c8",
    activeShadow: "0 0 20px #8fe3c8",
    iconActive: "#ffffff",
    inactiveBg: "#f8f4ea",
    inactiveBorder: "#d9cfb8",
    iconInactive: "#1f3a34",
  },
} satisfies { dark: Theme; light: Theme }

function archPath() {
  return "M 330 900 C 330 560 520 220 720 130 C 920 220 1110 560 1110 900"
}

function MihrabArch({ t }: { t: Theme }) {
  return (
    <svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full z-0 pointer-events-none"
      style={{ display: "block" }}
    >
      <defs>
        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={t.goldFrom} />
          <stop offset="50%" stopColor={t.goldMid} />
          <stop offset="100%" stopColor={t.goldTo} />
        </linearGradient>
        <filter id="emeraldGlow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="10" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <pattern
          id="lattice"
          width="64"
          height="64"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 32 L64 32 M32 0 L32 64 M8 8 L56 56 M56 8 L8 56"
            stroke={t.latticeLine}
            strokeWidth="1.2"
            fill="none"
            opacity={0.5}
          />
        </pattern>
      </defs>

      {/* Lattice di area kiri & kanan di luar lengkungan mihrab */}
      <rect x="0" y="0" width="320" height="900" fill={t.latticeBg} />
      <rect x="320" y="0" width="320" height="900" fill="url(#lattice)" opacity={0.9} />
      <rect x="1120" y="0" width="320" height="900" fill="url(#lattice)" opacity={0.9} />
      <rect x="1120" y="0" width="320" height="900" fill={t.latticeBg} />

      {/* Lengkungan mihrab runcing: 3 lapis bingkai */}
      <path d={archPath()} stroke={t.mihrabOuter} strokeWidth="40" fill="none" strokeLinecap="round" />
      <path d={archPath()} stroke="url(#goldGrad)" strokeWidth="22" fill="none" strokeLinecap="round" />
      <path
        d={archPath()}
        stroke={t.emerald}
        strokeWidth="6"
        fill="none"
        strokeLinecap="round"
        filter="url(#emeraldGlow)"
      />

      {/* Bahu lengkungan melebar keluar (ornamen sayap arabesque di kanan-kiri tengah) */}
      <path
        d="M 300 470 Q 230 470 230 560 Q 230 650 300 650"
        stroke={t.mihrabOuter}
        strokeWidth="14"
        fill="none"
        strokeLinecap="round"
        opacity={0.8}
      />
      <path
        d="M 1140 470 Q 1210 470 1210 560 Q 1210 650 1140 650"
        stroke={t.mihrabOuter}
        strokeWidth="14"
        fill="none"
        strokeLinecap="round"
        opacity={0.8}
      />
    </svg>
  )
}

function pos(centerX: number, centerY: number, angleDeg: number) {
  const r = (angleDeg * Math.PI) / 180
  return {
    x: centerX + ORBIT_R * Math.cos(r),
    y: centerY + ORBIT_R * Math.sin(r),
  }
}

function Mandala({ t }: { t: Theme }) {
  const cx = 280, cy = 280, outerR = 100, innerR = 52
  // Bangun octagram (dua persegi tumpang tindih, 45°) = Rub el Hizb
  let d = ""
  const n = 16
  for (let i = 0; i <= n; i++) {
    const r = i % 2 === 0 ? outerR : innerR
    const a = (i * 22.5 - 90) * Math.PI / 180
    const px = cx + r * Math.cos(a)
    const py = cy + r * Math.sin(a)
    d += (i === 0 ? "M" : "L") + px.toFixed(1) + " " + py.toFixed(1) + " "
  }
  d += "Z"

  // Segi 8 konsentrik di dalam
  let oct = ""
  for (let i = 0; i <= 8; i++) {
    const a = (i * 45) * Math.PI / 180
    const px = cx + 72 * Math.cos(a)
    const py = cy + 72 * Math.sin(a)
    oct += (i === 0 ? "M" : "L") + px.toFixed(1) + " " + py.toFixed(1) + " "
  }
  oct += "Z"

  // Daun kecil di tiap sudut bintang (8 titik luar), arah keluar
  let leaves = ""
  for (let i = 0; i < 8; i++) {
    const a = (i * 45 - 90) * Math.PI / 180
    const px = cx + outerR * Math.cos(a)
    const py = cy + outerR * Math.sin(a)
    // daun lokal ujung ke atas, diputar agar ujungnya keluar dari pusat
    leaves += (
      <path
        key={i}
        d="M 0 -13 Q 5 -5 0 6 Q -5 -5 0 -13"
        stroke={t.goldMid}
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        transform={`translate(${px.toFixed(1)},${py.toFixed(1)}) rotate(${(i * 45 - 90)})`}
      />
    )
  }

  return (
    <svg
      viewBox="0 0 560 560"
      className="w-[560px] h-[560px] drop-shadow-[0_0_24px_rgba(216,183,116,0.35)]"
      style={t === THEME.light ? { filter: "drop-shadow(0 0 22px rgba(143,227,200,0.35))" } : {}}
    >
      <defs>
        <filter id="mandalaGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Lingkaran orbit emas transparan di sekitar mandala */}
      <circle cx={cx} cy={cy} r={250} fill="none" stroke={t.goldMid} strokeWidth="1.2" opacity={0.35} />
      <circle cx={cx} cy={cy} r={165} fill="none" stroke={t.goldMid} strokeWidth="1" opacity={0.3} />

      {/* Bintang segi 8 (octagram) + jaring-jaring segi 8 konsentrik */}
      <path d={d} stroke={t.goldMid} strokeWidth="3" fill="none" strokeLinejoin="round" filter="url(#mandalaGlow)" />
      <path d={oct} stroke={t.goldMid} strokeWidth="1.5" fill="none" opacity={0.55} />
      {leaves}

      {/* Pusat lingkaran hijau emerald menyala + detail mandala kecil */}
      <circle cx={cx} cy={cy} r={17} fill={t.emerald} filter="url(#mandalaGlow)" />
      <circle cx={cx} cy={cy} r={5} fill={t.goldMid} />
    </svg>
  )
}

export default function Page() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === "undefined") return true
    const saved = localStorage.getItem("myquran-theme")
    if (saved !== null) return saved === "dark"
    return window.matchMedia("(prefers-color-scheme: dark)").matches
  })
  const [activeIndex, setActiveIndex] = useState(0)
  const [center, setCenter] = useState(() => {
    if (typeof window === "undefined") return { x: 720, y: 450 }
    return { x: window.innerWidth / 2, y: window.innerHeight / 2 }
  })

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark)
    const sync = () => {
      const nd = !isDark
      localStorage.setItem("myquran-theme", nd ? "dark" : "light")
      setIsDark(nd)
    }
    window.addEventListener("themechange", sync)
    window.addEventListener("storage", sync)
    const onResize = () => setCenter({ x: window.innerWidth / 2, y: window.innerHeight / 2 })
    window.addEventListener("resize", onResize)
    return () => {
      window.removeEventListener("themechange", sync)
      window.removeEventListener("storage", sync)
      window.removeEventListener("resize", onResize)
    }
  }, [isDark])

  const t = isDark ? THEME.dark : THEME.light
  const active = ITEMS[activeIndex]!
  const rotate = (dir: number) => setActiveIndex((i) => (i + dir + ITEMS.length) % ITEMS.length)

  return (
    <main
      className="relative flex flex-col"
      style={{
        width: "100vw",
        height: "100dvh",
        margin: 0,
        padding: 0,
        overflow: "hidden",
        background: t.bg,
        color: t.label,
      }}
    >
      <MihrabArch t={t} />

      <div className="relative z-10 flex flex-col items-center px-4" style={{ height: "100dvh" }}>
        <h1
          className="mb-2 mt-4 font-serif font-bold tracking-tight"
          style={{
            fontSize: "28px",
            lineHeight: "1.2",
            textAlign: "center",
            background: isDark
              ? `linear-gradient(135deg, ${t.title}, ${t.titleTo})`
              : undefined,
            WebkitBackgroundClip: isDark ? "text" : undefined,
            WebkitTextFillColor: isDark ? "transparent" : undefined,
            color: isDark ? undefined : t.title,
          }}
        >
          Pendamping Ibadah
        </h1>

        <div className="relative w-[560px] h-[560px] mx-auto mt-2">
          <Mandala t={t} />
          {ITEMS.map((it, i) => {
            const Icon = ICONS[i] as (props: { className?: string }) => JSX.Element
            const isActive = i === activeIndex
            const { x, y } = pos(center.x, center.y, ANGLES[i]!)
            return (
              <button
                key={it.label}
                onClick={() => setActiveIndex(i)}
                className="flex flex-col items-center gap-1 transition-all duration-300"
                style={{
                  position: "absolute",
                  left: Math.round(x - NODE / 2),
                  top: Math.round(y - NODE / 2),
                  width: NODE,
                  height: NODE,
                }}
              >
                <span
                  className="flex items-center justify-center rounded-full transition-all duration-300"
                  style={{
                    width: NODE,
                    height: NODE,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: isActive ? t.activeBg : t.inactiveBg,
                    border: isActive ? `2px solid ${t.activeRing}` : `1.5px solid ${t.inactiveBorder}`,
                    color: isActive ? t.iconActive : t.iconInactive,
                    boxShadow: isActive ? t.activeShadow : "0 2px 8px rgba(0,0,0,0.35)",
                  }}
                >
                  <Icon className="w-6 h-6" />
                </span>
                <span
                  className="text-[10px] sm:text-xs font-semibold leading-none text-center pointer-events-none"
                  style={{
                    marginTop: 4,
                    color: isActive ? (isDark ? "#e2d1a8" : "#1b2b27") : t.label,
                    whiteSpace: "nowrap",
                  }}
                >
                  {it.label}
                </span>
              </button>
            )
          })}
        </div>

        <div className="mt-6 flex flex-col items-center gap-3">
          <span className="text-base font-medium" style={{ color: t.label }}>
            {active.label}
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => rotate(-1)}
              className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors border"
              style={{
                background: isDark ? "#15222d" : "#f3efe0",
                borderColor: isDark ? "#2c4354" : "#d9cfb8",
                color: isDark ? "#9fb3c8" : "#1f3a34",
              }}
            >
              &lt;
            </button>
            <button
              onClick={() => rotate(1)}
              className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors border"
              style={{
                background: isDark ? "#15222d" : "#f3efe0",
                borderColor: isDark ? "#2c4354" : "#d9cfb8",
                color: isDark ? "#9fb3c8" : "#1f3a34",
              }}
            >
              &gt;
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}
