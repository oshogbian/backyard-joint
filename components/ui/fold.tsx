import type { ReactNode } from "react"

export function Fold({ title, open = false, children }: { title: string; open?: boolean; children: ReactNode }) {
  return (
    <details className="fold panel group rounded-[1.3rem]" open={open}>
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 font-semibold [&::-webkit-details-marker]:hidden">
        <span>{title}</span>
        <span aria-hidden="true" className="fold-mark flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sand text-lg leading-none">
          +
        </span>
      </summary>
      <p className="px-4 pb-4 text-muted">{children}</p>
    </details>
  )
}
