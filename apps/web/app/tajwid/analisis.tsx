"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import { Search, Loader2, ChevronDown } from "lucide-react"
import {
  categorizeAyah,
  describeRule,
  groupRules,
  mapAyahResponse,
  mapRulesResponse,
  parseReference,
  TAJWID_CATEGORY_MAP,
  type AyahTajwid,
  type RuleInfo,
} from "@/lib/tajwid"

const QUICK_AYAT = ["1:1", "2:255", "78:1", "2:18", "36:1"]

const arabFont = "'Amiri', 'Scheherazade New', 'Noto Naskh Arabic', 'Traditional Arabic', serif"

export default function AnalisisTajwid() {
  const [reference, setReference] = useState("1:1")
  const [ayat, setAyat] = useState<AyahTajwid | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [rulesMap, setRulesMap] = useState<Record<string, RuleInfo>>({})
  const [view, setView] = useState<"kategori" | "kata">("kategori")
  const [openCategory, setOpenCategory] = useState<string | null>(null)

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

  // Hukum unik pada ayat, dikelompokkan per kategori & sub-hukum
  const categorized = useMemo(() => (ayat ? categorizeAyah(ayat.words) : []), [ayat])

  const categories = useMemo(
    () =>
      TAJWID_CATEGORY_MAP.map((category) => ({
        title: category.title,
        subRules: category.subRules
          .map((subRule) => ({
            title: subRule.title,
            rules: categorized.filter((r) => r.category === category.title && r.subRule === subRule.title),
          }))
          .filter((sub) => sub.rules.length > 0),
      })),
    [categorized],
  )

  // Buka otomatis kategori pertama yang berisi hukum pada ayat yang baru dimuat
  useEffect(() => {
    setOpenCategory(categories.find((c) => c.subRules.length > 0)?.title ?? null)
  }, [categories])

  const ayahText = ayat ? ayat.words.map((w) => w.text).join(" ") : ""

  return (
    <div>
      {/* Pencarian ayat */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-emerald-100 dark:border-emerald-900/20 p-5 mb-6 shadow-sm">
        <label htmlFor="ayah-ref" className="block text-sm font-semibold mb-2">
          Cari ayat (format surah:ayah)
        </label>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            id="ayah-ref"
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") void runSearch(reference)
            }}
            placeholder="Contoh: 1:1 atau 2:255"
            className="flex-1 h-11 px-4 rounded-xl bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 transition-all"
          />
          <button
            onClick={() => void runSearch(reference)}
            disabled={loading}
            className="flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-slate-800 transition-all active:scale-95 disabled:opacity-60"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
            Cari Ayat
          </button>
        </div>
        <div className="flex flex-wrap gap-2 mt-3">
          {QUICK_AYAT.map((r) => {
            const active = r === reference && ayat !== null
            return (
              <button
                key={r}
                onClick={() => void runSearch(r)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  active
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/30"
                }`}
              >
                {r}
              </button>
            )
          })}
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20 text-red-700 dark:text-red-300 text-sm mb-6">
          {error}
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="flex flex-col items-center gap-4 py-16">
          <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-sm text-gray-600 dark:text-slate-400">Memuat tajwid ayat...</p>
        </div>
      )}

      {/* Empty */}
      {!loading && ayat && ayat.words.length === 0 && (
        <p className="text-center py-10 text-slate-500 dark:text-slate-400">Tidak ada data tajwid untuk ayat ini.</p>
      )}

      {/* Hasil */}
      {!loading && ayat && ayat.words.length > 0 && (
        <div>
          <h2 className="font-bold mb-2">
            Surah {ayat.surahNumber} • Ayat {ayat.ayahNumber}
          </h2>
          <div className="bg-slate-800/80 border border-teal-500/30 rounded-[24px] p-6 sm:p-8 shadow-lg mb-4">
            <p
              dir="rtl"
              className="text-right text-3xl sm:text-4xl leading-[2.6] text-slate-100 break-words"
              style={{ fontFamily: arabFont }}
            >
              {ayahText}
            </p>
          </div>

          {/* Sub-tab tampilan */}
          <div className="flex gap-2 mb-4">
            {(
              [
                { key: "kategori", label: "Per Kategori" },
                { key: "kata", label: "Per Kata" },
              ] as const
            ).map((t) => (
              <button
                key={t.key}
                onClick={() => setView(t.key)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                  view === t.key
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/30"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {view === "kategori" ? (
            <div className="space-y-4">
              {categories.map((category) => {
                const open = openCategory === category.title
                const count = category.subRules.reduce(
                  (n, sub) => n + sub.rules.reduce((m, r) => m + r.occurrences.length, 0),
                  0,
                )
                return (
                  <div key={category.title}>
                    <button
                      onClick={() => setOpenCategory(open ? null : category.title)}
                      aria-expanded={open}
                      className="w-full h-16 px-6 rounded-2xl text-white font-semibold text-left flex items-center justify-between gap-3 shadow-sm transition-all active:scale-[0.995]"
                      style={{ background: "linear-gradient(90deg, #2563eb 0%, #38bdf8 100%)" }}
                    >
                      <span className="truncate">
                        {category.title}
                        {count > 0 && <span className="ml-2 text-xs font-medium text-white/80">({count})</span>}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                      />
                    </button>

                    {open && (
                      <div className="bg-[#f8fafc] dark:bg-slate-800 border border-slate-200 dark:border-slate-700 border-t-0 rounded-b-2xl px-6 py-5 space-y-6">
                        {category.subRules.length === 0 ? (
                          <p className="text-sm text-slate-500 dark:text-slate-400">Tidak ada hukum pada ayat ini.</p>
                        ) : (
                          category.subRules.map((sub) => (
                            <div key={sub.title}>
                              <h4 className="font-bold text-slate-900 dark:text-slate-100">{sub.title}</h4>
                              <div className="mt-2 space-y-2">
                                {sub.rules.map((rule) => {
                                  const info = describeRule(rule.cls, rulesMap)
                                  const locations = [...new Set(rule.occurrences.map((o) => o.location))]
                                  return (
                                    <div
                                      key={rule.cls}
                                      className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                                    >
                                      <div className="flex items-center justify-between gap-2 flex-wrap">
                                        <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                                          {info.name}
                                        </p>
                                        <code className="px-2 py-0.5 rounded-full text-[10px] bg-slate-100 dark:bg-slate-800 text-teal-700 dark:text-teal-300 whitespace-nowrap">
                                          {rule.cls}
                                        </code>
                                      </div>
                                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                                        {info.description}
                                      </p>
                                      <div className="mt-2 flex items-end justify-between gap-2 flex-wrap">
                                        <p
                                          dir="rtl"
                                          className="text-2xl text-slate-900 dark:text-slate-100"
                                          style={{ fontFamily: arabFont }}
                                        >
                                          {rule.occurrences.map((o) => o.span).join(" ")}
                                        </p>
                                        <p className="text-[11px] text-slate-400">{locations.join(", ")}</p>
                                      </div>
                                    </div>
                                  )
                                })}
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3">
              {ayat.words.map((w) => (
                <div
                  key={w.location}
                  className="bg-white dark:bg-slate-800 rounded-2xl border border-amber-50 dark:border-amber-900/10 p-4 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-[11px] text-gray-400 dark:text-gray-500 font-medium">
                      Kata {w.position} • {w.location}
                    </span>
                    <p
                      dir="rtl"
                      className="text-3xl leading-[2] text-gray-900 dark:text-slate-100"
                      style={{ fontFamily: arabFont }}
                    >
                      {w.text}
                    </p>
                  </div>
                  {w.rules.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {groupRules(w.rules).map((g) => (
                        <span
                          key={g.cls}
                          className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-300"
                        >
                          {describeRule(g.cls, rulesMap).name}
                          {g.count > 1 ? ` ×${g.count}` : ""}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">Tidak ada hukum tajwid khusus.</p>
                  )}
                </div>
              ))}
            </div>
          )}

          <p className="text-[11px] text-gray-400 dark:text-gray-500 mt-3">Sumber data: API qurani.ai (qurani.ai/gw/qh)</p>
        </div>
      )}
    </div>
  )
}
