import { MENU_ITEMS } from "./menu-items"
import { Rosette } from "./MihrabBackdrop"
import { THEMES } from "./theme-tokens"
import type { Theme } from "@/components/layout/use-theme"

const ANGLES = [0, 60, 120, 180, 240, 300]

export default function RadialMenu({
  theme,
  activeIndex,
  onSelect,
}: {
  theme: Theme
  activeIndex: number
  onSelect: (index: number) => void
}) {
  const t = THEMES[theme]

  return (
    <div className="mihrab-orbit relative mx-auto aspect-square">
      <Rosette
        size="26%"
        theme={theme}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      />

      {MENU_ITEMS.map((item, index) => {
        const angle = ANGLES[index]!
        const active = index === activeIndex

        return (
          <div
            key={item.label}
            className="absolute left-1/2 top-1/2"
            style={{ transform: `rotate(${angle}deg) translateY(calc(var(--orbit-radius) * -1)) rotate(${-angle}deg)` }}
          >
            <button
              type="button"
              onClick={() => onSelect(index)}
              aria-label={item.label}
              aria-pressed={active}
              className="absolute left-0 top-0 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 sm:h-11 sm:w-11"
              style={{
                background: active ? t.activeBg : t.nodeBg,
                border: `1px solid ${active ? t.activeBorder : t.nodeBorder}`,
                color: active ? t.activeIcon : t.nodeIcon,
                boxShadow: active
                  ? `0 0 0 4px ${t.activeBg}1f, 0 0 20px ${t.emerald}66`
                  : "none",
              }}
            >
              <item.Icon className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>
            <span
              className="absolute left-0 top-6 w-max max-w-[5.5rem] -translate-x-1/2 text-center text-[10px] font-medium leading-tight sm:top-7 sm:text-[11px]"
              style={{ color: active ? t.activeLabel : t.nodeLabel, fontWeight: active ? 600 : 500 }}
            >
              {item.label}
            </span>
          </div>
        )
      })}
    </div>
  )
}