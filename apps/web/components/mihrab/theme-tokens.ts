import type { Theme } from "@/components/layout/use-theme"

export type ThemeTokens = {
  page: string
  panelFrom: string
  panelTo: string
  pattern: string
  vignette: string
  title: string
  body: string
  gold: string
  goldDeep: string
  emerald: string
  emeraldDeep: string
  frameOuter: string
  frameInner: string
  nodeBg: string
  nodeBorder: string
  nodeIcon: string
  nodeLabel: string
  activeBg: string
  activeBorder: string
  activeIcon: string
  activeLabel: string
  ctrlBg: string
  ctrlBorder: string
  ctrlText: string
  navBg: string
  navBorder: string
}

export const THEMES: Record<Theme, ThemeTokens> = {
  dark: {
    page: "#071318",
    panelFrom: "#071318",
    panelTo: "#0b1c22",
    pattern: "#17323d",
    vignette: "#041016",
    title: "#eef5f2",
    body: "#9fb3ad",
    gold: "#c9a96e",
    goldDeep: "#8f7342",
    emerald: "#1fd1a5",
    emeraldDeep: "#10b981",
    frameOuter: "#24383e",
    frameInner: "#0b1c22",
    nodeBg: "#0b1c22",
    nodeBorder: "#24383e",
    nodeIcon: "#cbd5e1",
    nodeLabel: "#9fb3ad",
    activeBg: "#10b981",
    activeBorder: "#1fd1a5",
    activeIcon: "#04110d",
    activeLabel: "#eef5f2",
    ctrlBg: "rgba(11,28,34,0.72)",
    ctrlBorder: "#24383e",
    ctrlText: "#eef5f2",
    navBg: "rgba(7,19,24,0.94)",
    navBorder: "#1b3039",
  },
  light: {
    page: "#f3efe4",
    panelFrom: "#f3efe4",
    panelTo: "#e9e2d0",
    pattern: "#d8cdb6",
    vignette: "#d9cfba",
    title: "#1f2d28",
    body: "#4d5e57",
    gold: "#c5b38a",
    goldDeep: "#a89468",
    emerald: "#2e8b6e",
    emeraldDeep: "#1b6b52",
    frameOuter: "#d6cebc",
    frameInner: "#f3efe4",
    nodeBg: "#faf6ee",
    nodeBorder: "#d6cebc",
    nodeIcon: "#1f2d28",
    nodeLabel: "#4d5e57",
    activeBg: "#1b6b52",
    activeBorder: "#2e8b6e",
    activeIcon: "#f7f2e7",
    activeLabel: "#1f2d28",
    ctrlBg: "rgba(255,253,247,0.86)",
    ctrlBorder: "#d6cebc",
    ctrlText: "#1f2d28",
    navBg: "rgba(243,239,228,0.94)",
    navBorder: "#d6cebc",
  },
}