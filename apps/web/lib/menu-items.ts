import { Book, BookMarked, BookOpen, BookText, HandHeart, Headphones, Sparkles } from "lucide-react"
import type { LucideIcon } from "lucide-react"

export type MenuItem = {
  id: string
  label: string
  href: string
  icon: LucideIcon
  angle: number
}

export const MENU_ITEMS: MenuItem[] = [
  { id: "dzikir", label: "Dzikir", href: "/zikir", icon: Sparkles, angle: 0 },
  { id: "murottal", label: "Murottal", href: "/murottal", icon: Headphones, angle: 45 },
  { id: "doa", label: "Doa", href: "/doa", icon: HandHeart, angle: 90 },
  { id: "tajwid", label: "Hukum Tajwid", href: "/tajwid", icon: Book, angle: 135 },
  { id: "asbab", label: "Asbabun Nuzul", href: "/asbabun-nuzul", icon: BookMarked, angle: 225 },
  { id: "hadis", label: "Hadis", href: "/hadith", icon: BookText, angle: 270 },
  { id: "quran", label: "Al-Qur'an", href: "/quran", icon: BookOpen, angle: 315 },
]
