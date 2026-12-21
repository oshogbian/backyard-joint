"use client"

import { useEffect } from "react"

export function TouchPress() {
  useEffect(() => {
    const timers = new WeakMap<Element, number>()

    const pressable = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return null
      return target.closest("button:not(:disabled), .btn-motion, a[aria-label]")
    }

    const press = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button !== 0) return
      const node = pressable(event.target)
      if (!node) return
      const existing = timers.get(node)
      if (existing) window.clearTimeout(existing)
      node.classList.add("is-pressed")
    }

    const release = () => {
      document.querySelectorAll(".is-pressed").forEach((node) => {
        const existing = timers.get(node)
        if (existing) window.clearTimeout(existing)
        const id = window.setTimeout(() => node.classList.remove("is-pressed"), 180)
        timers.set(node, id)
      })
    }

    document.addEventListener("pointerdown", press)
    document.addEventListener("pointerup", release)
    document.addEventListener("pointercancel", release)
    return () => {
      document.removeEventListener("pointerdown", press)
      document.removeEventListener("pointerup", release)
      document.removeEventListener("pointercancel", release)
    }
  }, [])

  return null
}
