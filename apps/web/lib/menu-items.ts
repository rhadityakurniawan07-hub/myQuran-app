export type MenuItem = {
  id: string
  label: string
  x: number
  y: number
  href: string
  description: string
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "dzikir",
    label: "Dzikir",
    x: 720,
    y: 300,
    href: "/zkir",
    description: "Praktik dzikir dan penghafalan",
  },
  {
    id: "murattal",
    label: "Murattal",
    x: 837.2,
    y: 356.2,
    href: "/murattal",
    description: "Dengarkan recital Al-Qur'an",
  },
  {
    id: "doa",
    label: "Doa",
    x: 866.3,
    y: 533.2,
    href: "/doa",
    description: "Doa-harian dan khusus",
  },
  {
    id: "tajwid",
    label: "Hukum Tajwid",
    x: 785.2,
    y: 614.4,
    href: "/tajwid",
    description: "Hukum tajwil per ayat dan per kata",
  },
  {
    id: "asbab",
    label: "Asbabun Nuzul",
    x: 654.8,
    y: 614.4,
    href: "/asbab",
    description: "Latar belakang dan asal turun surah",
  },
  {
    id: "hadis",
    label: "Hadis",
    x: 573.7,
    y: 533.2,
    href: "/hadis",
    description: "Kata-kata Rasul shallallahu'alaihi wasallam",
  },
  {
    id: "quran",
    label: "Al-Qur'an",
    x: 602.8,
    y: 356.2,
    href: "/quran",
    description: "Baca dan tempa Al-Qur'an",
  },
]