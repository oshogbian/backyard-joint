import type { ReactNode } from "react"
import { cn } from "@/lib/cn"

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6", className)}>{children}</div>
}

export function Section({
  id,
  className,
  labelledBy,
  children,
}: {
  id?: string
  className?: string
  labelledBy?: string
  children: ReactNode
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("py-16 sm:py-20 lg:py-28", className)}>
      {children}
    </section>
  )
}

export function Eyebrow({ children, className, tone = "paper" }: { children: ReactNode; className?: string; tone?: "paper" | "deep" }) {
  return (
    <p className={cn("flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-ink", className)}>
      <span className={cn("inline-block h-px w-8", tone === "deep" ? "bg-cream" : "bg-gold")} aria-hidden="true" />
      {children}
    </p>
  )
}

export function SectionTitle({
  id,
  children,
  tone = "paper",
  className,
}: {
  id?: string
  children: ReactNode
  tone?: "paper" | "deep"
  className?: string
}) {
  return (
    <h2 id={id} className={cn("font-display text-h2 font-medium tracking-tight text-balance", tone === "deep" ? "text-cream" : "text-ink", className)}>
      {children}
    </h2>
  )
}

export function AdireRule({ className }: { className?: string }) {
  return <div className={cn("h-px w-full bg-gold", className)} aria-hidden="true" />
}
