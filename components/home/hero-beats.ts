import type { CSSProperties } from "react"

export const heroBeats = { rest: 0.15, eat: 0.5, enjoy: 0.85, underline: 1.55, copy: 1.15 }

export function beat(seconds: number) {
  return { "--d": `${seconds}s` } as CSSProperties
}
