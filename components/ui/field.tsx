import type { ReactNode } from "react"
import { cn } from "@/lib/cn"

export const fieldClass =
  "min-h-12 w-full rounded-2xl border-0 bg-sand px-4 text-base text-ink outline-none placeholder:text-muted/80"

export function Field({
  label,
  error,
  hint,
  children,
  className,
}: {
  label: string
  error?: string
  hint?: string
  children: ReactNode
  className?: string
}) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1.5 block text-sm font-semibold text-ink">{label}</span>
      {children}
      {error ? (
        <span role="alert" className="mt-1.5 block text-sm font-medium text-clay">
          {error}
        </span>
      ) : hint ? (
        <span className="mt-1.5 block text-sm text-muted">{hint}</span>
      ) : null}
    </label>
  )
}
