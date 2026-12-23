export type TajwidRuleInfo = { name: string; description: string }

// Normalisasi input "1:1" / " 2 : 255 " → "1:1" / "2:255"; null bila format salah
export function parseReference(input: string): string | null {
  const m = input.trim().match(/^(\d{1,3})\s*:\s*(\d{1,3})$/)
  if (!m) return null
  const surah = Number(m[1])
  const ayah = Number(m[2])
  if (surah < 1 || ayah < 1) return null
  return `${surah}:${ayah}`
}

const CLASS_RE = /^[a-z0-9_]+$/i
const ALLOWED_TAGS = new Set(["tajweed", "span"])

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")

// Sanitasi HTML tajwid dari Quran.com: hanya izinkan <tajweed class="..."> dan <span class="end">
export function sanitizeTajweedHtml(html: string): string {
  const tagRe = /<\/?([a-z]+)([^>]*)>/gi
  let out = ""
  let last = 0
  let m: RegExpExecArray | null
  while ((m = tagRe.exec(html))) {
    out += escapeHtml(html.slice(last, m.index))
    last = tagRe.lastIndex
    const full = m[0]
    const tag = (m[1] ?? "").toLowerCase()
    const isClosing = full.startsWith("</")
    const classMatch = (m[2] ?? "").match(/class\s*=\s*("([^"]*)"|'([^']*)'|([^\s>]+))/i)
    const cls = (classMatch ? (classMatch[2] ?? classMatch[3] ?? classMatch[4] ?? "") : "").toLowerCase()

    const allowed =
      ALLOWED_TAGS.has(tag) &&
      (!isClosing ? CLASS_RE.test(cls) : true) &&
      (tag !== "span" || (isClosing ? true : cls === "end"))

    if (!allowed) {
      out += escapeHtml(full)
      continue
    }
    out += isClosing ? `</${tag}>` : `<${tag} class="${cls}">`
  }
  out += escapeHtml(html.slice(last))
  return out
}

// Semua class tajwid unik yang muncul (tanpa "end" penanda nomor ayat)
export function extractTajweedClasses(html: string): string[] {
  const classes = [...html.matchAll(/<(?:tajweed|span)\s+class\s*=\s*["']?([a-z0-9_]+)/gi)].map((m) =>
    (m[1] ?? "").toLowerCase(),
  )
  return [...new Set(classes)].filter((c) => c && c !== "end")
}

// Contoh potongan teks Arab pertama untuk setiap class (untuk legenda)
export function extractTajweedExamples(html: string): Record<string, string> {
  const examples: Record<string, string> = {}
  const re = /<tajweed\s+class\s*=\s*["']?([a-z0-9_]+)["']?\s*>([\s\S]*?)<\/tajweed>/gi
  for (const m of html.matchAll(re)) {
    const cls = (m[1] ?? "").toLowerCase()
    const inner = (m[2] ?? "").replace(/<[^>]*>/g, "").trim()
    if (cls && inner && !examples[cls]) examples[cls] = inner
  }
  return examples
}

// Kamus hukum tajwid Quran.com API → nama & penjelasan Bahasa Indonesia
export const TAJWID_DICTIONARY: Record<string, TajwidRuleInfo> = {
  ham_wasl: {
    name: "Hamzah Wasal",
    description: "Hamzah penghubung yang diucapkan saat memulai bacaan dan gugur bila disambung dengan kata sebelumnya.",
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
  qalaqah: {
    name: "Qalqalah",
    description: "Pantulan bunyi pada huruf qalqalah (ق ط ب ج د) ketika sukun atau waqaf.",
  },
  ikhafa: {
    name: "Ikhfa Haqiqi",
    description: "Nun sukun atau tanwin dibaca samar berdengung sebelum salah satu huruf ikhfa.",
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

export function describeTajwidClass(cls: string): TajwidRuleInfo {
  return TAJWID_DICTIONARY[cls] ?? { name: cls, description: "Belum ada penjelasan di kamus untuk hukum ini." }
}
