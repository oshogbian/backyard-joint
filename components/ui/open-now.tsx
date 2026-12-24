"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/cn"
import { lagosNow } from "@/lib/format"
import { openStatus, type OpenStatus } from "@/lib/hours"

export function OpenNow({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  const [status, setStatus] = useState<OpenStatus | null>(null)

  useEffect(() => {
    const tick = () => setStatus(openStatus(lagosNow()))
    const frameId = requestAnimationFrame(tick)
    const timer = window.setInterval(tick, 60_000)
    return () => {
      cancelAnimationFrame(frameId)
      window.clearInterval(timer)
    }
  }, [])

  return (
    <p className={cn("flex min-h-6 flex-wrap items-center gap-x-2 gap-y-0.5 text-sm font-semibold", className)} aria-live="polite">
      {status ? (
        <>
          <span
            className={cn("h-2.5 w-2.5 shrink-0 rounded-full", status.open ? "bg-[#2f8f5b]" : tone === "dark" ? "bg-cream/50" : "bg-muted")}
            aria-hidden="true"
          />
          <span>{status.label}</span>
          <span className={cn("font-normal", tone === "dark" ? "text-cream/70" : "text-muted")}>(Lagos time)</span>
        </>
      ) : null}
    </p>
  )
}
