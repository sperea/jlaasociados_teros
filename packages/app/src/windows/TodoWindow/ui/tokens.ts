/**
 * To Do palette — the approved mock's tokens (design-testing/proto-arbol/
 * todo-window, v3) per theme. Most equal the app's `useColors()` roles; the
 * few the app lacks (a card one step above the dark sheet, the light "step"
 * fill, progress washes, status text tints) live here so the windows match
 * the mock exactly in light AND dark.
 */
import { useMemo } from "react"
import { FONT_MONO, FONT_SANS, FONT_SERIF } from "../../../components/mca/primitives/fonts"
import { useMcaTheme } from "../../../components/mca/primitives/useColors"

export const F = { serif: FONT_SERIF, sans: FONT_SANS, mono: FONT_MONO }

/** Task state colours (dots, bars, legends, chips). Same in both themes (Pablo, 2026-10-24). */
const STATE_LIGHT = {
  planning: "#A9A3B8",
  // Mint/300, as the prototype (tasks.jsx): Tailwind blue is not in the Teros palette.
  pending: "#00D1A3",
  working: "#F59E0B",
  blocked: "#EF4444",
  review: "#D99726",
  done: "#1CA24D",
  // cancelled (Pablo, 2026-10-30): the grey twin of done — same treatment
  // (dot + dimmed text) with the design system's quiet grey (text3).
  cancelled: "#666666",
}

/** The two token sets, exported for tests (TODORF-AC-1). */
export const light = {
  dark: false,
  st: STATE_LIGHT as Record<
    "planning" | "pending" | "working" | "blocked" | "review" | "done" | "cancelled",
    string
  >,
  sheet: "#FAF8F5",
  card: "#FFFFFF",
  step: "#F5F5F7",
  wash: "rgba(230,230,230,0.18)",
  wash2: "rgba(230,230,230,0.32)",
  navActive: "rgba(212,33,41,0.09)",
  tile: "rgba(212,33,41,0.12)",
  border: "rgba(230,230,230,0.7)",
  borderStrong: "#E6E6E6",
  controlBg: "#C9C9CE",
  text: "#2F2F41",
  text2: "#2F2F41",
  text3: "#666666",
  txs: "#666666",
  doneTx: "#B0ABB9",
  accent: "#D42129",
  priBg: "#D42129",
  purple200: "#D99726",
  mint: "#1EFFCE",
  mintInk: "#003E31",
  green: "#1CA24D",
  progBg: "rgba(28,162,77,0.10)",
  progWorking: "rgba(245,158,11,0.10)",
  progPending: "rgba(0,209,163,0.10)",
  progBlocked: "rgba(239,68,68,0.10)",
  progFull: "rgba(28,162,77,0.15)",
  progRev: "rgba(217,151,38,0.16)",
  gTx: "#1CA24D",
  rBg: "#FEE2E2",
  rTx: "#D92D20",
  // The dependency lock (Pablo, 17-nov): one red for both themes, tuned per
  // sheet. Light #D92D20 → 4.6:1 on the crema sheet (#FAF8F5) and on a white
  // card; never the raw #EF4444, which only reaches 3.6:1 there. Dark #F87171
  // → 6.6:1 on #141414 (the pale rTx #FFB4B4 reads pink, too soft for a lock).
  depLock: "#D92D20",
  iBg: "#FCE9E9",
  iTx: "#D42129",
  ring: "rgba(217,151,38,0.28)",
  ringFocus: "rgba(212,33,41,0.35)",
  ringGlow: "rgba(217,151,38,0.12)",
  cardShadow: "0 1px 2px rgba(47,47,65,.04), 0 12px 24px -16px rgba(212,33,41,.18)",
  sheetShadow: "0 1px 2px rgba(47,47,65,.04), 0 0 0 1px rgba(230,230,230,.6)",
  liftSm: "0 12px 24px -16px rgba(212,33,41,.30)",
  elevRaised: "0 0 10px -7px rgba(47,47,65,.16), 0 24px 56px -12px rgba(47,47,65,.26)",
  cloud: "color-mix(in srgb,#666666 70%,#D42129)",
  cloudBlur: 40,
  cloudOpacity: 0.2,
  scrim: "rgba(20,20,20,0.66)",
  onScrim: "#FAF8F5",
  paper: "#FFFFFF",
  paperInk: "#141414",
}

export type TodoTokens = typeof light

export const dark: TodoTokens = {
  ...light,
  dark: true,
  st: { ...STATE_LIGHT },
  sheet: "#141414",
  card: "#2F2F41",
  step: "#2F2F41",
  wash: "rgba(250,248,245,0.04)",
  wash2: "rgba(250,248,245,0.07)",
  navActive: "rgba(217,151,38,0.13)",
  tile: "rgba(217,151,38,0.14)",
  border: "rgba(250,248,245,0.05)",
  borderStrong: "rgba(250,248,245,0.09)",
  controlBg: "#2F2F41",
  text: "#FAF8F5",
  text2: "#C9C9CE",
  text3: "#666666",
  txs: "#666666",
  doneTx: "#656076",
  accent: "#D99726",
  progBg: "rgba(28,162,77,0.13)",
  progWorking: "rgba(245,158,11,0.13)",
  progPending: "rgba(0,209,163,0.13)",
  progBlocked: "rgba(239,68,68,0.14)",
  progFull: "rgba(28,162,77,0.15)",
  progRev: "rgba(217,151,38,0.2)",
  gTx: "#86E0A5",
  rBg: "rgba(239,68,68,0.10)",
  rTx: "#FFB4B4",
  depLock: "#F87171",
  iBg: "rgba(217,151,38,0.18)",
  iTx: "#FCE9E9",
  ring: "rgba(212,33,41,0.28)",
  ringGlow: "rgba(212,33,41,0.12)",
  cardShadow: "0 1px 2px rgba(0,0,0,.2), 0 12px 24px -16px rgba(0,0,0,.4)",
  sheetShadow: "0 0 0 1px rgba(250,248,245,.045)",
  liftSm: "0 12px 26px -16px rgba(212,33,41,.4)",
  elevRaised: "0 0 10px -7px rgba(0,0,0,.4), 0 24px 56px -12px rgba(0,0,0,.6)",
  cloud: "#D42129",
  cloudBlur: 60,
  cloudOpacity: 0.375,
}

export function useTd(): TodoTokens {
  const theme = useMcaTheme()
  return useMemo(() => (theme === "light" ? light : dark), [theme])
}
