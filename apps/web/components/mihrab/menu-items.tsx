import type { ComponentType } from "react"
import { BookCheck, BookOpen, Headphones, HandHeart, ScrollText } from "lucide-react"

function TasbihIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="8.064" cy="15.1468" r="1.558" />
      <circle cx="5.0402" cy="12.5228" r="1.558" />
      <circle cx="4.292" cy="8.638" r="1.558" />
      <circle cx="6.3727" cy="5.2555" r="1.558" />
      <circle cx="10.0013" cy="3.5232" r="1.558" />
      <circle cx="14.009" cy="3.5232" r="1.558" />
      <circle cx="17.6273" cy="5.2657" r="1.558" />
      <circle cx="19.708" cy="8.6483" r="1.558" />
      <circle cx="18.9598" cy="12.533" r="1.558" />
      <circle cx="15.9258" cy="15.1468" r="1.558" />
      <circle cx="12" cy="16.4895" r="1.558" />
      <path d="M12 18.2422c-0.3895 1.4658 -2.542 1.4658 -3.1263 3.608" />
      <path d="M12 18.2422c0.2973 1.558 -0.1948 2.3473 -0.1948 3.9975" />
    </svg>
  )
}

export type MenuItem = {
  label: string
  Icon: ComponentType<{ className?: string }>
}

export const MENU_ITEMS = [
  { label: "Dzikir", Icon: TasbihIcon },
  { label: "Murattal", Icon: Headphones },
  { label: "Doa", Icon: HandHeart },
  { label: "Hukum Tajwid", Icon: BookCheck },
  { label: "Asbabun Nuzul", Icon: ScrollText },
  { label: "Al-Qur'an", Icon: BookOpen },
] satisfies MenuItem[]