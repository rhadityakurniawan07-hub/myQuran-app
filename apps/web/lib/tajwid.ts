export type TajwidRule = { cls: string; len: number; span: string; offset: number }

export type TajwidWord = { position: number; text: string; location: string; rules: TajwidRule[] }

export type AyahTajwid = { surahNumber: number; ayahNumber: number; words: TajwidWord[] }

export type RuleInfo = { name: string; description: string }

// Normalisasi input "1:1" / " 2 : 255 " → "1:1" / "2:255"; null bila format salah
export function parseReference(input: string): string | null {
  const m = input.trim().match(/^(\d{1,3})\s*:\s*(\d{1,3})$/)
  if (!m) return null
  const surah = Number(m[1])
  const ayah = Number(m[2])
  if (surah < 1 || ayah < 1) return null
  return `${surah}:${ayah}`
}

const str = (v: unknown, fallback = "") => (typeof v === "string" ? v : fallback)

// API eksternal (qurani.ai) — validasi ringan di trust boundary
export function mapAyahResponse(json: unknown): AyahTajwid {
  const data = (json as { data?: { surah_number?: unknown; ayah_number?: unknown; words?: unknown } } | null)?.data
  const words = Array.isArray(data?.words) ? (data.words as Record<string, any>[]) : []

  return {
    surahNumber: typeof data?.surah_number === "number" ? data.surah_number : 0,
    ayahNumber: typeof data?.ayah_number === "number" ? data.ayah_number : 0,
    words: words.map((w) => ({
      position: typeof w?.position === "number" ? w.position : 0,
      text: str(w?.text),
      location: str(w?.location),
      rules: Array.isArray(w?.tajweed?.rules)
        ? w.tajweed.rules.map((r: Record<string, any>) => ({
            cls: str(r?.cls),
            len: typeof r?.len === "number" ? r.len : 1,
            span: str(r?.span),
            offset: typeof r?.offset === "number" ? r.offset : 0,
          }))
        : [],
    })),
  }
}

// Kelompokkan aturan berulang dalam satu kata berdasarkan rule key
export function groupRules(rules: TajwidRule[]): { cls: string; count: number; spans: string[] }[] {
  const map = new Map<string, { cls: string; count: number; spans: string[] }>()
  for (const r of rules) {
    const g = map.get(r.cls) ?? { cls: r.cls, count: 0, spans: [] }
    g.count++
    g.spans.push(r.span)
    map.set(r.cls, g)
  }
  return [...map.values()]
}

// Respons /v1/tajweed/rules?lang=id (41 hukum) → peta rule_key → nama & penjelasan
export function mapRulesResponse(json: unknown): Record<string, RuleInfo> {
  const data = (json as { data?: unknown } | null)?.data
  if (!Array.isArray(data)) return {}
  const out: Record<string, RuleInfo> = {}
  for (const item of data as Record<string, any>[]) {
    const key = str(item?.rule_key)
    if (!key) continue
    out[key] = {
      name: str(item?.name, key),
      description: str(item?.description),
    }
  }
  return out
}

// Fallback kamus lokal bila API rules gagal
export const TAJWID_DICTIONARY: Record<string, RuleInfo> = {
  ham_wasl: {
    name: "Hamzah Wasal",
    description: "Hamzah penghubung yang diucapkan saat memulai bacaan dan gugur bila disambung dengan kata sebelumnya.",
  },
  ham_wasl_fatha: {
    name: "Hamzah Wasal Fathah",
    description: "Hamzah wasal yang diucapkan dengan harakat fathah ketika memulai bacaan dari kata tersebut.",
  },
  ham_wasl_silent: {
    name: "Hamzah Wasal Senyap",
    description: "Hamzah wasal yang tidak diucapkan ketika disambungkan dengan kata sebelumnya.",
  },
  slnt: {
    name: "Huruf Senyap (Silent)",
    description: "Huruf yang tertulis tetapi tidak diucapkan saat membaca.",
  },
  laam_shamsiyah: {
    name: "Alif Lam Syamsiyah",
    description: "Lam pada kata sandang tidak diucapkan dan huruf sesudahnya dibaca bertasydid.",
  },
  laam_qamariyah: {
    name: "Alif Lam Qamariyah",
    description: "Lam pada kata sandang diucapkan jelas karena bertemu huruf qamariyah.",
  },
  madda_normal: {
    name: "Mad Thabi'i (Mad Asli)",
    description: "Pemanjangan suara alami selama 2 harakat tanpa sebab tambahan.",
  },
  madda_permissible: {
    name: "Mad Jaiz Munfasil",
    description: "Huruf mad di akhir kata bertemu hamzah di awal kata berikutnya; boleh dibaca 2, 4, atau 5 harakat.",
  },
  madda_necessary: {
    name: "Mad Lazim",
    description: "Huruf mad bertemu huruf bertasydid atau sukun asli; wajib dibaca 6 harakat.",
  },
  madda_obligatory: {
    name: "Mad Wajib Muttasil",
    description: "Huruf mad bertemu hamzah dalam satu kata; dibaca 4–5 harakat.",
  },
  madda_obligatory_mottasel: {
    name: "Mad Wajib Muttasil",
    description: "Huruf mad bertemu hamzah dalam satu kata; dibaca 4–5 harakat.",
  },
  madda_obligatory_monfasel: {
    name: "Mad Wajib Munfasil",
    description: "Huruf mad di akhir kata bertemu hamzah di awal kata berikutnya.",
  },
  madda_arid_lissukun: {
    name: "Mad Arid Lissukun",
    description: "Huruf mad di akhir kata/ayat saat waqaf; dibaca 2, 4, atau 6 harakat.",
  },
  madda_leen: {
    name: "Mad Layyin",
    description: "Pemanjangan wau/ya sukun setelah fathah, terutama saat waqaf; 2–6 harakat.",
  },
  qalqalah: {
    name: "Qalqalah",
    description: "Pantulan bunyi pada huruf qalqalah (ق ط ب ج د) ketika sukun atau waqaf.",
  },
  ikhafa: {
    name: "Ikhfa Haqiqi",
    description: "Nun sukun atau tanwin dibaca samar berdengung sebelum salah satu huruf ikhfa.",
  },
  ikhafa_noon: {
    name: "Ikhfa Nun Sakinah",
    description: "Nun sukun dibaca samar berdengung sebelum salah satu huruf ikhfa.",
  },
  ikhafa_shafawi: {
    name: "Ikhfa Syafawi",
    description: "Mim sukun dibaca samar berdengung sebelum huruf ba.",
  },
  idgham_ghunnah: {
    name: "Idgham Bighunnah",
    description: "Nun sukun atau tanwin melebur ke huruf ي ن م و disertai dengung.",
  },
  idgham_wo_ghunnah: {
    name: "Idgham Bilaghunnah",
    description: "Nun sukun atau tanwin melebur ke huruf ل ر tanpa dengung.",
  },
  idgham_shafawi: {
    name: "Idgham Mimi (Syafawi)",
    description: "Mim sukun melebur ke mim berikutnya disertai dengung.",
  },
  idgham_with_ghunnah: {
    name: "Idgham Bighunnah",
    description: "Dua huruf melebur disertai dengung.",
  },
  idgham_without_ghunnah: {
    name: "Idgham Bilaghunnah",
    description: "Dua huruf melebur tanpa dengung.",
  },
  idgham_mutajanisayn: {
    name: "Idgham Mutajanisain",
    description: "Dua huruf berbeda tetapi sama makhraj saling melebur.",
  },
  idgham_mutaqaribayn: {
    name: "Idgham Mutagaribain",
    description: "Dua huruf berdekatan makhraj dan sifatnya saling melebur.",
  },
  iqlab: {
    name: "Iqlab",
    description: "Nun sukun atau tanwin berubah bunyi menjadi mim berdengung karena bertemu huruf ba.",
  },
  ghunnah: {
    name: "Ghunnah",
    description: "Bunyi dengung di rongga hidung pada nun/mim bertasydid selama 2 harakat.",
  },
  meem_ghunnah: {
    name: "Ghunnah Mim Tasydid",
    description: "Dengung pada mim bertasydid selama 2 harakat.",
  },
  tafkheem: {
    name: "Tafkhim (Tebal)",
    description: "Huruf dibaca tebal sehingga mulut terasa penuh dengan resonansinya.",
  },
  tarqeeq: {
    name: "Tarqiq (Tipis)",
    description: "Huruf dibaca tipis dalam keadaan aslinya tanpa resonansi tebal.",
  },
}

export function describeRule(cls: string, rulesFromApi: Record<string, RuleInfo>): RuleInfo {
  return rulesFromApi[cls] ?? TAJWID_DICTIONARY[cls] ?? { name: cls, description: "Belum ada penjelasan untuk hukum ini." }
}

// ---------------------------------------------------------------------------
// Pengelompokan hukum per kategori (struktur mengikuti Panduan Tajwid)
// ---------------------------------------------------------------------------

export type CategoryDefinition = {
  title: string
  subRules: { title: string; keys: string[] }[]
}

export const TAJWID_CATEGORY_MAP: CategoryDefinition[] = [
  {
    title: "Hukum Nun Mati dan Tanwin",
    subRules: [
      { title: "Idzhar Halqi", keys: ["idzhar", "izhar", "izhar_halqi"] },
      { title: "Idgham Bighunnah", keys: ["idgham_ghunnah", "idgham_with_ghunnah", "idgham_ghunnah_tanween"] },
      { title: "Idgham Bilaghunnah", keys: ["idgham_without_ghunnah", "idgham_bilaghunnah", "idgham_wo_ghunnah"] },
      { title: "Iqlab", keys: ["iqlab", "iqlab_tanween"] },
      { title: "Ikhfa Haqiqi", keys: ["ikhfa", "ikhafa", "ikhafa_noon", "ikhafa_tanween"] },
    ],
  },
  {
    title: "Hukum Nun dan Mim Bertasydid",
    subRules: [{ title: "Ghunnah / Tasydid", keys: ["ghunnah", "meem_ghunnah", "noon_ghunnah"] }],
  },
  {
    title: "Hukum Mim Mati",
    subRules: [
      { title: "Ikhfa Syafawi", keys: ["ikhfa_shafawi", "ikhafa_shafawi"] },
      { title: "Idgham Mimi / Mutamatsilain", keys: ["idgham_shafawi", "idgham_mimi"] },
    ],
  },
  {
    title: "Hukum Idgham",
    subRules: [
      { title: "Idgham Mutamatsilain", keys: ["idgham_mutamatsilain", "idgham_mutamatsilayn"] },
      { title: "Idgham Mutajanisain", keys: ["idgham_mutajanisayn"] },
      { title: "Idgham Mutaqaribayn", keys: ["idgham_mutaqaribayn"] },
      { title: "Idgham Lainnya", keys: [] },
    ],
  },
  {
    title: "Hukum Mad",
    subRules: [
      { title: "Mad Thabi'i / Mad Asli", keys: ["madd_normal", "mad_thabii"] },
      { title: "Mad Wajib Muttasil", keys: ["madda_obligatory_mottasel", "madd_obligatory_mottasel", "madda_obligatory"] },
      { title: "Mad Jaiz Munfasil", keys: ["madda_permissible", "madd_jaiz_munfasil"] },
      { title: "Mad Arid Lissukun", keys: ["madd_arid_lissukun", "madda_arid_lissukun"] },
      { title: "Mad Lazim", keys: ["madda_necessary", "madd_necessary"] },
      { title: "Mad Lainnya", keys: [] },
    ],
  },
  {
    title: "Hukum Ra",
    subRules: [
      { title: "Tafkhim", keys: ["tafkheem", "tafkhim"] },
      { title: "Tarqiq", keys: ["tarqeeq", "tarqiq"] },
    ],
  },
  {
    title: "Qalqalah",
    subRules: [{ title: "Qalqalah", keys: ["qalqalah", "qalaqah"] }],
  },
  {
    title: "Bacaan Khusus / Aturan Tambahan",
    subRules: [
      { title: "Hamzah Wasal", keys: ["ham_wasl_silent", "ham_wasl", "ham_wasl_fatha"] },
      { title: "Alif Lam Syamsiyah", keys: ["laam_shamsiyah"] },
      { title: "Alif Lam Qamariyah", keys: ["laam_qamariyah"] },
      { title: "Hukum Lainnya", keys: [] },
    ],
  },
]

const CATEGORY_KHUSUS = "Bacaan Khusus / Aturan Tambahan"

export function categorizeRule(cls: string): { category: string; subRule: string } {
  for (const category of TAJWID_CATEGORY_MAP) {
    for (const subRule of category.subRules) {
      if (subRule.keys.includes(cls)) return { category: category.title, subRule: subRule.title }
    }
  }
  if (/^madd?_/.test(cls)) return { category: "Hukum Mad", subRule: "Mad Lainnya" }
  if (cls.startsWith("idgham_")) return { category: "Hukum Idgham", subRule: "Idgham Lainnya" }
  return { category: CATEGORY_KHUSUS, subRule: "Hukum Lainnya" }
}

export type CategorizedRule = {
  cls: string
  category: string
  subRule: string
  occurrences: { location: string; span: string }[]
}

// Kelompokkan seluruh rule pada ayat berdasarkan class unik (satu entri per hukum)
export function categorizeAyah(words: TajwidWord[]): CategorizedRule[] {
  const map = new Map<string, CategorizedRule>()
  for (const word of words) {
    for (const rule of word.rules) {
      if (!rule.cls) continue
      let entry = map.get(rule.cls)
      if (!entry) {
        const { category, subRule } = categorizeRule(rule.cls)
        entry = { cls: rule.cls, category, subRule, occurrences: [] }
        map.set(rule.cls, entry)
      }
      entry.occurrences.push({ location: word.location, span: rule.span })
    }
  }
  return [...map.values()]
}
