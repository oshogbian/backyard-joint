"use client"

import { m } from "motion/react"
import { useEffect, useMemo, useRef, useState } from "react"
import { AddDish } from "@/components/menu/add-dish"
import { DishPhoto } from "@/components/menu/dish-photo"
import { fieldClass } from "@/components/ui/field"
import { listMenuByCategory } from "@/lib/data"
import { formatPrice } from "@/lib/format"

export function MenuBrowser() {
  const groups = listMenuByCategory()
  const [query, setQuery] = useState("")
  const [active, setActive] = useState(groups[0]?.category.id ?? "pepper-soup")
  const barRef = useRef<HTMLDivElement>(null)
  const chipRefs = useRef<Record<string, HTMLAnchorElement | null>>({})
  const needle = query.trim().toLowerCase()

  const filtered = useMemo(
    () =>
      groups
        .map((group) => ({
          ...group,
          items: group.items.filter((item) => !needle || `${item.name} ${item.description}`.toLowerCase().includes(needle)),
        }))
        .filter((group) => group.items.length > 0),
    [groups, needle],
  )

  useEffect(() => {
    const header = document.querySelector("header")
    const sync = () => {
      const headerHeight = header?.getBoundingClientRect().height ?? 0
      const barHeight = barRef.current?.getBoundingClientRect().height ?? 0
      const padding = Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
      const offset = headerHeight + barHeight + 12
      document.documentElement.style.setProperty("--menu-stick", `${headerHeight}px`)
      document.documentElement.style.setProperty("--menu-offset", `${offset}px`)
      document.documentElement.style.setProperty("--menu-scroll-margin", `${Math.max(0, offset - padding)}px`)
    }
    sync()
    window.addEventListener("resize", sync)
    return () => {
      window.removeEventListener("resize", sync)
      document.documentElement.style.removeProperty("--menu-stick")
      document.documentElement.style.removeProperty("--menu-offset")
      document.documentElement.style.removeProperty("--menu-scroll-margin")
    }
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const barBottom = barRef.current?.getBoundingClientRect().bottom ?? 0
      let current = filtered[0]?.category.id ?? "pepper-soup"
      for (const group of filtered) {
        const section = document.getElementById(group.category.id)
        if (section && section.getBoundingClientRect().top - barBottom <= 24) current = group.category.id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [filtered])

  useEffect(() => {
    const chip = chipRefs.current[active]
    const nav = chip?.parentElement
    if (!chip || !nav) return
    nav.scrollTo({ left: chip.offsetLeft - nav.clientWidth / 2 + chip.clientWidth / 2, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })
  }, [active])

  return (
    <div>
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        <label className="block">
          <span className="sr-only">Search the menu</span>
          <input type="search" enterKeyHint="search" className={fieldClass} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search goat, Star, malt…" />
        </label>
      </div>
      <div
        ref={barRef}
        className="sticky z-30 mt-3 border-b border-line bg-paper/95 py-2.5 backdrop-blur sm:py-3"
        style={{ top: "var(--menu-stick, 6.8125rem)" }}
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
          <nav className="no-scrollbar chip-fade -mx-4 flex snap-x gap-2 overflow-x-auto scroll-px-4 px-4 sm:mx-0 sm:px-0" aria-label="Menu categories">
            {filtered.map((group) => (
              <a
                key={group.category.id}
                ref={(node) => {
                  chipRefs.current[group.category.id] = node
                }}
                href={`#${group.category.id}`}
                aria-current={active === group.category.id ? "true" : undefined}
                onClick={() => setActive(group.category.id)}
                className={`btn-motion relative isolate flex min-h-11 shrink-0 snap-start items-center whitespace-nowrap rounded-full bg-sand px-3 text-sm font-semibold sm:px-4 ${active === group.category.id ? "text-paper" : "text-ink"}`}
              >
                {active === group.category.id ? (
                  <m.span layoutId="menu-chip" className="absolute inset-0 -z-10 rounded-full bg-ink" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
                ) : null}
                {group.category.label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      <div className="mx-auto w-full max-w-7xl px-4 py-4 sm:px-6 sm:py-8">
        {filtered.length === 0 ? (
          <div role="status" className="text-muted">
            <p>Nothing matches that search. Try goat, Star, or malt.</p>
            <button type="button" className="mt-3 font-semibold text-forest underline" onClick={() => setQuery("")}>
              Clear the search
            </button>
          </div>
        ) : (
          filtered.map((group) => (
            <section
              key={group.category.id}
              id={group.category.id}
              aria-labelledby={`${group.category.id}-title`}
              className="mb-12"
              style={{ scrollMarginTop: "var(--menu-scroll-margin, 7rem)" }}
            >
              <h2 id={`${group.category.id}-title`} className="font-display text-h3 font-medium">
                {group.category.label}
              </h2>
              <p className="mt-1 hidden text-muted sm:block">{group.category.blurb}</p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {group.items.map((item) => (
                  <li key={item.id} id={item.id} className="scroll-rise panel rounded-[1.3rem] p-3 sm:p-4">
                    <div className="flex gap-3">
                      <DishPhoto id={item.id} className="w-[4.75rem] shrink-0 self-start rounded-[1rem] sm:w-28" />
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <h3 className="font-semibold leading-snug">
                              {item.name}
                              {item.adultsOnly ? <span className="ml-2 align-middle text-xs font-semibold uppercase tracking-wide text-clay">18+</span> : null}
                            </h3>
                            <p className="mt-1 text-sm text-muted">
                              {item.portion}
                              {item.spice ? ` · ${item.spice}` : ""}
                            </p>
                          </div>
                          <div className="flex shrink-0 flex-col items-end gap-2">
                            <p className="max-w-[7.5rem] text-right text-sm font-semibold text-clay">{formatPrice(item)}</p>
                            <AddDish id={item.id} name={item.name} />
                          </div>
                        </div>
                        <p className="mt-2 text-sm text-muted">{item.description}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))
        )}
      </div>
    </div>
  )
}
