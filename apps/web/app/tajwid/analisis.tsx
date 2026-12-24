"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import { BookOpen, Loader2, Search, Sparkles } from "lucide-react"
import {
  describeRule,
  groupRules,
  mapAyahResponse,
  mapRulesResponse,
  parseReference,
  type AyahTajwid,
  type RuleInfo,
} from "@/lib/tajwid"

const QUICK_AYAT = [
  { ref: "1:1", label: "Al-Fatihah 1" },
  { ref: "2:255", label: "Ayat Kursi" },
  { ref: "78:1", label: "An-Naba' 1" },
  { ref: "2:18", label: "Al-Baqarah 18" },
  { ref: "36:1", label: "Yasin 1" },
]

const arabFont = "'Amiri', 'Scheherazade New', 'Noto Naskh Arabic', 'Traditional Arabic', serif"

const toneFor = (key: string) => {
  const k = key.toLowerCase()
  if (k.includes("madd") || k.includes("madda")) return { border: "border-amber-400/30", bg: "bg-amber-500/10", badge: "bg-amber-400/15 text-amber-200 ring-amber-400/30", dot: "bg-amber-400" }
  if (k.includes("ghunn") || k.includes("idgham") || k.includes("ikhfa") || k.includes("iqlab")) return { border: "border-emerald-400/30", bg: "bg-emerald-500/10", badge: "bg-emerald-400/15 text-emerald-200 ring-emerald-400/30", dot: "bg-emerald-400" }
  if (k.includes("qalq")) return { border: "border-rose-400/30", bg: "bg-rose-500/10", badge: "bg-rose-400/15 text-rose-200 ring-rose-400/30", dot: "bg-rose-400" }
  if (k.includes("ham") || k.includes("wasl")) return { border: "border-violet-400/30", bg: "bg-violet-500/10", badge: "bg-violet-400/15 text-violet-200 ring-violet-400/30", dot: "bg-violet-400" }
  if (k.includes("lam") || k.includes("shams") || k.includes("qamar")) return { border: "border-sky-400/30", bg: "bg-sky-500/10", badge: "bg-sky-400/15 text-sky-200 ring-sky-400/30", dot: "bg-sky-400" }
  return { border: "border-teal-400/30", bg: "bg-teal-500/10", badge: "bg-teal-400/15 text-teal-200 ring-teal-400/30", dot: "bg-teal-400" }
}

export default function AnalisisTajwid() {
  const [reference, setReference] = useState("1:1")
  const [ayat, setAyat] = useState<AyahTajwid | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [rulesMap, setRulesMap] = useState<Record<string, RuleInfo>>({})
  const [activeRule, setActiveRule] = useState<string | null>(null)

  useEffect(() => {
    fetch("/api/tajwid/rules")
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (json) setRulesMap(mapRulesResponse(json))
      })
      .catch(() => {})
  }, [])

  const runSearch = useCallback(async (refInput: string) => {
    const ref = parseReference(refInput)
    if (!ref) {
      setError("Format harus surah:ayah, contoh 1:1 atau 2:255.")
      return
    }
    setReference(ref)
    setLoading(true)
    setError(null)
    setAyat(null)
    setActiveRule(null)
    try {
      const res = await fetch(`/api/tajwid/ayah/${ref}`)
      const json = await res.json()
      if (!res.ok) {
        setError(`HTTP ${res.status}${json?.error ? ` - ${json.error}` : ""}`)
        return
      }
      setAyat(mapAyahResponse(json))
    } catch {
      setError("Gagal menghubungi server. Coba lagi.")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void runSearch("1:1")
  }, [runSearch])

  const uniqueRules = useMemo(() => {
    if (!ayat) return []
    const spans = new Map<string, string[]>()
    for (const w of ayat.words) {
      for (const r of w.rules) {
        const arr = spans.get(r.cls) ?? []
        if (r.span && arr.length < 3 && !arr.includes(r.span)) arr.push(r.span)
        spans.set(r.cls, arr)
      }
    }
    return [...spans.entries()].map(([cls, s]) => ({ cls, example: s.join(" ") }))
  }, [ayat])

  const hasRules = ayat ? ayat.words.some((w) => w.rules.length > 0) : false
  const fullAyahText = ayat ? ayat.words.map((w) => w.text).join(" ") : ""

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-emerald-900/10 bg-white/80 p-5 shadow-sm backdrop-blur sm:p-7 dark:border-emerald-400/15 dark:bg-slate-900/60 dark:shadow-[0_0_0_1px_rgba(16,185,129,0.04)]">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-300">
              <Sparkles className="h-3.5 w-3.5" />
              Pencarian Ayat
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">Cari hukum tajwid per ayat</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Masukkan referensi <span className="font-medium text-slate-800 dark:text-slate-200">surah:ayat</span> lalu tekan Enter atau klik tombol cari.
            </p>
          </div>
          <div className="w-full lg:max-w-md">
            <label htmlFor="ayah-ref" className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Referensi ayat
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="ayah-ref"
                  value={reference}
                  onChange={(e) => setReference(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") void runSearch(reference)
                  }}
                  placeholder="Contoh: 1:1 atau 2:255"
                  className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50/80 py-2 pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-400/10 dark:border-slate-700 dark:bg-slate-950/60 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-emerald-400/70 dark:focus:ring-emerald-400/10"
                />
              </div>
              <button
                onClick={() => void runSearch(reference)}
                disabled={loading}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-400/20 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-emerald-500 dark:hover:bg-emerald-400"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                Cari Ayat
              </button>
            </div>
          </div>
        </div>

        <div className="mt-5 border-t border-slate-200/80 pt-4 dark:border-slate-800">
          <p className="mb-3 text-xs font-medium tracking-wide text-slate-500 dark:text-slate-400">Contoh cepat</p>
          <div className="flex flex-wrap gap-2.5">
            {QUICK_AYAT.map((item) => {
              const active = item.ref === reference && ayat !== null
              return (
                <button
                  key={item.ref}
                  onClick={() => void runSearch(item.ref)}
                  title={item.ref}
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition ${
                    active
                      ? "border-emerald-500 bg-emerald-600 text-white shadow-sm dark:border-emerald-400 dark:bg-emerald-500"
                      : "border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:border-emerald-500/40 dark:hover:bg-emerald-500/10 dark:hover:text-emerald-200"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className={`rounded-full px-1.5 py-0.5 text-[10px] ${active ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500 dark:bg-slate-700 dark:text-slate-400"}`}>
                    {item.ref}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-200">
          {error}
        </div>
      )}

      {loading && (
        <div className="flex flex-col items-center justify-center gap-4 rounded-3xl border border-slate-200/70 bg-white/60 px-6 py-16 dark:border-slate-800 dark:bg-slate-900/40">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-emerald-500/30 border-t-emerald-500" />
          <p className="text-sm text-slate-600 dark:text-slate-400">Memuat tajwid ayat...</p>
        </div>
      )}

      {!loading && ayat && ayat.words.length === 0 && (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white/60 px-6 py-12 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-400">
          Tidak ada data tajwid untuk ayat ini.
        </div>
      )}

      {!loading && ayat && ayat.words.length > 0 && (
        <>
          <section className="rounded-3xl border border-emerald-900/10 bg-white/80 p-5 shadow-sm backdrop-blur sm:p-7 dark:border-emerald-400/15 dark:bg-slate-900/60">
            <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-300">Tampilan Ayat</p>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Surah {ayat.surahNumber} • Ayat {ayat.ayahNumber}</h2>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Ketuk badge hukum pada kata untuk menyorot aturan yang sama.</p>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/50 bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-800 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-200">
                <BookOpen className="h-3.5 w-3.5" />
                {ayat.words.length} kata
              </div>
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-amber-200/70 bg-gradient-to-b from-amber-50/80 to-white px-5 py-7 sm:px-8 sm:py-9 dark:border-amber-400/15 dark:from-[#16231d] dark:to-[#0f1a1a]">
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/70 to-transparent" />
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent" />
              <p dir="rtl" className="text-center text-3xl leading-[2.4] text-slate-900 dark:text-slate-100 sm:text-4xl sm:leading-[2.5]" style={{ fontFamily: arabFont }}>
                {fullAyahText}
              </p>
              <p className="mt-5 text-center text-xs tracking-wide text-slate-500 dark:text-slate-400">QS. {ayat.surahNumber}:{ayat.ayahNumber}</p>
            </div>

            <div className="mt-8">
              <div className="mb-4 flex items-center justify-between gap-3">
                <h3 className="text-base font-semibold text-slate-900 dark:text-white">Rincian per Kata</h3>
                <span className="text-xs text-slate-500 dark:text-slate-400">Grid responsif</span>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {ayat.words.map((w) => {
                  const groups = groupRules(w.rules)
                  const highlighted = activeRule ? w.rules.some((r) => r.cls === activeRule) : false
                  const dimmed = activeRule ? !highlighted : false
                  return (
                    <div
                      key={w.location}
                      className={`rounded-2xl border p-4 transition duration-200 sm:p-5 ${
                        highlighted
                          ? "border-emerald-400/60 bg-emerald-500/[0.07] shadow-[0_0_0_1px_rgba(52,211,153,0.25)] dark:bg-emerald-500/[0.08]"
                          : "border-slate-200/80 bg-slate-50/70 hover:border-emerald-300/60 hover:bg-white dark:border-slate-700/70 dark:bg-slate-950/35 dark:hover:border-emerald-500/30 dark:hover:bg-slate-900/70"
                      } ${dimmed ? "opacity-45" : ""}`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <span className="inline-flex shrink-0 items-center rounded-full bg-slate-200/80 px-2.5 py-1 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                          Kata {w.position} • {w.location}
                        </span>
                        <p dir="rtl" className="text-3xl leading-[1.9] text-slate-900 dark:text-slate-100 sm:text-[2rem]" style={{ fontFamily: arabFont }}>
                          {w.text}
                        </p>
                      </div>

                      <div className="mt-4 border-t border-slate-200/80 pt-3 dark:border-slate-800">
                        {groups.length > 0 ? (
                          <div className="flex flex-wrap gap-2">
                            {groups.map((g) => {
                              const active = activeRule === g.cls
                              const tone = toneFor(g.cls)
                              return (
                                <button
                                  key={g.cls}
                                  onClick={() => setActiveRule(active ? null : g.cls)}
                                  title={describeRule(g.cls, rulesMap).name}
                                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium ring-1 transition ${
                                    active
                                      ? "bg-emerald-500 text-white ring-emerald-300/70 shadow-sm"
                                      : `${tone.bg} ${tone.border} text-slate-700 ring-transparent hover:-translate-y-px hover:ring-emerald-400/30 dark:text-slate-200`
                                  }`}
                                >
                                  <span className={`h-1.5 w-1.5 rounded-full ${active ? "bg-white" : tone.dot}`} />
                                  {g.cls}
                                  {g.count > 1 ? <span className={active ? "text-emerald-50" : "text-slate-500 dark:text-slate-400"}>×{g.count}</span> : null}
                                </button>
                              )
                            })}
                          </div>
                        ) : (
                          <p className="text-xs italic text-slate-400 dark:text-slate-500">Tidak ada hukum tajwid khusus</p>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </section>

          <section className="rounded-3xl border border-emerald-900/10 bg-white/80 p-5 shadow-sm backdrop-blur sm:p-7 dark:border-emerald-400/15 dark:bg-slate-900/60">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-300">Ringkasan Ayat</p>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Hukum Tajwid pada Ayat Ini ({uniqueRules.length})</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Klik kartu hukum untuk menyorot kata dan badge terkait di bagian atas.</p>
              </div>
              {activeRule && (
                <button
                  onClick={() => setActiveRule(null)}
                  className="rounded-full border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  Reset sorotan
                </button>
              )}
            </div>

            {!hasRules ? (
              <p className="rounded-2xl border border-dashed border-slate-300 px-4 py-8 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
                Tidak ada hukum tajwid khusus yang ditandai pada ayat ini.
              </p>
            ) : (
              <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {uniqueRules.map(({ cls, example }) => {
                  const info = describeRule(cls, rulesMap)
                  const active = activeRule === cls
                  const tone = toneFor(cls)
                  return (
                    <li key={cls}>
                      <button
                        onClick={() => setActiveRule(active ? null : cls)}
                        className={`flex h-full w-full flex-col rounded-2xl border p-4 text-left transition duration-200 sm:p-5 ${
                          active
                            ? "border-emerald-400/60 bg-emerald-500/[0.08] shadow-[0_0_0_1px_rgba(52,211,153,0.25)]"
                            : `bg-slate-50/60 hover:-translate-y-0.5 hover:bg-white dark:bg-slate-950/35 dark:hover:bg-slate-900/70 ${tone.border}`
                        }`}
                      >
                        <div className="mb-3 flex items-start justify-between gap-3">
                          <div className="flex items-start gap-3">
                            <span className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${tone.dot}`} />
                            <p className="text-sm font-bold leading-snug text-slate-900 dark:text-slate-100">{info.name}</p>
                          </div>
                          <code className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-medium ring-1 ${active ? "bg-emerald-500 text-white ring-emerald-300/60" : `${tone.badge}`}`}>
                            {cls}
                          </code>
                        </div>
                        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{info.description}</p>
                        {example && (
                          <div className="mt-4 rounded-xl border border-slate-200/70 bg-white/70 px-3 py-3 dark:border-slate-800 dark:bg-slate-900/60">
                            <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400 dark:text-slate-500">Contoh pada ayat</p>
                            <p dir="rtl" className="text-right text-2xl leading-[1.9] text-slate-900 dark:text-slate-100" style={{ fontFamily: arabFont }}>
                              {example}
                            </p>
                          </div>
                        )}
                      </button>
                    </li>
                  )
                })}
              </ul>
            )}
          </section>

          <p className="text-center text-[11px] text-slate-400 dark:text-slate-500">Sumber data: API qurani.ai (qurani.ai/gw/qh)</p>
        </>
      )}
    </div>
  )
}
