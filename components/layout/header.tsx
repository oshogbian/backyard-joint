"use client"

import { AnimatePresence, m } from "motion/react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { site } from "@/config/site"
import { Logo } from "@/components/ui/logo"
import { Button } from "@/components/ui/button"
import { CartButton } from "@/components/cart/cart"
import { chatMessage } from "@/lib/messages"
import { phoneReady, whatsappHref, whatsappReady } from "@/lib/whatsapp"

const navSpring = { type: "spring", stiffness: 420, damping: 34 } as const

export function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open])

  const chatReady = whatsappReady()
  const whatsapp = chatReady ? whatsappHref(chatMessage()) : "/location"
  const call = phoneReady() ? `tel:${site.contact.phoneTel}` : "/location"
  return (
    <header className="sticky top-0 z-40 border-b border-gold/50 bg-paper/95 pt-[env(safe-area-inset-top)] text-ink backdrop-blur" style={{ viewTransitionName: "site-header" }}>
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-1 px-4 py-2 sm:px-6 md:gap-2 md:py-3">
        <div className="flex items-center justify-between gap-3">
          <Link href="/" className="logo-link flex min-w-0 items-center gap-2" onClick={() => setOpen(false)}>
            <Logo kind="responsive" priority />
            <span className="sr-only min-[360px]:hidden">{site.fullName}</span>
            <span className="hidden min-w-0 leading-tight min-[360px]:block">
              <span className="block whitespace-nowrap font-display text-[0.95rem] font-medium sm:text-lg">{site.name}</span>
              <span className="block whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.12em] text-gold-ink sm:text-[11px]">{site.subtitle}</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
            {site.nav.map((item) => {
              const current = pathname === item.href || pathname.startsWith(`${item.href}/`)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="relative py-1 text-sm font-semibold text-ink"
                  aria-current={current ? "page" : undefined}
                >
                  {item.label}
                  {current ? <m.span layoutId="nav-underline" className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-gold" transition={navSpring} /> : null}
                </Link>
              )
            })}
          </nav>
          <div className="flex items-center gap-2">
            <a href={whatsapp} className="hidden text-sm font-semibold underline md:inline" {...(chatReady ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              WhatsApp
            </a>
            <CartButton />
            <div className="hidden md:block">
              <Button href="/#book" className="min-h-11 px-4">
                Book a room
              </Button>
            </div>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 md:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((value) => !value)}
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <span aria-hidden="true" className="text-xl leading-none">
                {open ? "×" : "☰"}
              </span>
            </button>
          </div>
        </div>
        <nav className="grid grid-cols-4 gap-1 md:hidden" aria-label="Mobile shortcuts">
          <Link
            href="/#book"
            className="relative flex min-h-11 items-center justify-center whitespace-nowrap px-0.5 text-center text-[11px] font-semibold leading-none sm:text-xs"
            aria-current={pathname === "/" || pathname.startsWith("/rooms") ? "page" : undefined}
          >
            Book a room
            {pathname === "/" || pathname.startsWith("/rooms") ? <m.span layoutId="short-underline" className="absolute inset-x-3 bottom-2 h-0.5 rounded-full bg-gold" transition={navSpring} /> : null}
          </Link>
          <Link
            href="/menu"
            className="relative flex min-h-11 items-center justify-center whitespace-nowrap text-xs font-semibold"
            aria-current={pathname.startsWith("/menu") ? "page" : undefined}
          >
            Menu
            {pathname.startsWith("/menu") ? <m.span layoutId="short-underline" className="absolute inset-x-5 bottom-2 h-0.5 rounded-full bg-gold" transition={navSpring} /> : null}
          </Link>
          <a href={whatsapp} className="flex min-h-11 items-center justify-center whitespace-nowrap text-xs font-semibold" {...(chatReady ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            WhatsApp
          </a>
          <a href={call} className="flex min-h-11 items-center justify-center whitespace-nowrap text-xs font-semibold">
            Call
          </a>
        </nav>
      </div>
      <AnimatePresence>
        {open ? (
          <m.nav
            id="mobile-nav"
            aria-label="Mobile"
            className="overflow-hidden border-t border-ink/10 bg-paper md:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <ul className="space-y-1 px-4 py-3">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="flex min-h-12 items-center text-lg font-semibold" onClick={() => setOpen(false)}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Button href="/#book" className="w-full" onClick={() => setOpen(false)}>
                  Book a room
                </Button>
              </li>
            </ul>
          </m.nav>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
