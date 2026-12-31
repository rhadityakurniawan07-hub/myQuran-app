export type MenuItem = {
  id: string
  label: string
  href: string
  desc: string
  angle: number
  svg: string
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "dzikir",
    label: "Dzikir",
    href: "/zikir",
    desc: "Tasbih digital & dzikir pagi petang",
    angle: -90,
    svg: '<circle cx="12" cy="6.5" r="1.8"/><circle cx="16.5" cy="9" r="1.4"/><circle cx="17" cy="14" r="1.4"/><circle cx="12" cy="16.8" r="1.4"/><circle cx="7" cy="14" r="1.4"/><circle cx="7.5" cy="9" r="1.4"/><path d="M12 18.2v2.8"/><path d="M10.5 21h3"/>',
  },
  {
    id: "murottal",
    label: "Murattal",
    href: "/murottal",
    desc: "Audio lantunan ayat suci Al-Qur'an",
    angle: -38.6,
    svg: '<path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="3" y="12.5" width="3.5" height="5.5" rx="1.5"/><rect x="17.5" y="12.5" width="3.5" height="5.5" rx="1.5"/><path d="M8.5 16.5c1-.7 2.2-1 3.5-1s2.5.3 3.5 1v3.5c-1-.7-2.2-1-3.5-1s-2.5.3-3.5 1v-3.5Z"/>',
  },
  {
    id: "doa",
    label: "Doa",
    href: "/doa",
    desc: "Kumpulan doa harian & doa para nabi",
    angle: 12.8,
    svg: '<path d="M7.5 19.5V13l-2-3.5a1.3 1.3 0 0 1 2.2-1.3L10 11.5v8"/><path d="M16.5 19.5V13l2-3.5a1.3 1.3 0 0 0-2.2-1.3L14 11.5v8"/><path d="M10 14.5h4"/><path d="M12 4.5v2"/>',
  },
  {
    id: "tajwid",
    label: "Hukum Tajwid",
    href: "/tajwid",
    desc: "Panduan makhraj & kaidah bacaan",
    angle: 64.3,
    svg: '<path d="M3 6.5C3 5.7 3.7 5 4.5 5H9c1.7 0 3 1.3 3 3v11c-1-.7-2.3-1-4-1H4.5A1.5 1.5 0 0 1 3 16.5v-10Z"/><path d="M21 6.5C21 5.7 20.3 5 19.5 5H15c-1.7 0-3 1.3-3 3v11c1-.7 2.3-1 4-1h3.5a1.5 1.5 0 0 0 1.5-1.5v-10Z"/><path d="M12 3.5l1 1.5-1 1.5-1-1.5 1-1.5Z"/>',
  },
  {
    id: "asbabun-nuzul",
    label: "Asbabun Nuzul",
    href: "/asbabun-nuzul",
    desc: "Sejarah & konteks turunnya ayat",
    angle: 115.7,
    svg: '<path d="M4 17.5c2-1 4.5-1 6.5 0 1 .5 1.5.5 1.5.5s.5 0 1.5-.5c2-1 4.5-1 6.5 0"/><path d="M6 14.5c1.8-.8 3.8-.8 5.5 0 .3.1.7.1 1 0 1.7-.8 3.7-.8 5.5 0"/><path d="M12 4.5c-1.5 1.5-1.5 3.5 0 5 1.5-1.5 1.5-3.5 0-5Z"/><path d="M9.5 11.5h5"/>',
  },
  {
    id: "hadis",
    label: "Hadis",
    href: "/hadith",
    desc: "Kitab hadis shahih & terjemahan",
    angle: 167.1,
    svg: '<rect x="5" y="4" width="14" height="16" rx="2"/><path d="M8.5 8.5h7"/><path d="M8.5 12h7"/><path d="M8.5 15.5h4.5"/>',
  },
  {
    id: "alquran",
    label: "Al-Qur'an",
    href: "/quran",
    desc: "Mushaf 30 juz, terjemah & tafsir",
    angle: 218.6,
    svg: '<path d="M2 5.5C2 4.67 2.67 4 3.5 4H9c1.66 0 3 1.34 3 3v12c-1-.67-2.34-1-4-1H3.5A1.5 1.5 0 0 1 2 16.5v-11Z"/><path d="M22 5.5C22 4.67 21.33 4 20.5 4H15c-1.66 0-3 1.34-3 3v12c1-.67 2.34-1 4-1h4.5a1.5 1.5 0 0 0 1.5-1.5v-11Z"/>',
  },
]
