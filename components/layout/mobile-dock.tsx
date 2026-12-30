"use client"

import { m } from "motion/react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { OrderBar } from "@/components/cart/cart"
import { cn } from "@/lib/cn"
import { chatMessage } from "@/lib/messages"
import { whatsappHref, whatsappReady } from "@/lib/whatsapp"

export function MobileDock() {
  const pathname = usePathname()
  const chatReady = whatsappReady()
  const chat = chatReady ? whatsappHref(chatMessage()) : "/location"
  const book = pathname === "/" || pathname.startsWith("/rooms")
  const menu = pathname.startsWith("/menu")
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-30 border-t border-ink/15 bg-paper pb-[env(safe-area-inset-bottom)] text-ink md:hidden"
      style={{ viewTransitionName: "site-dock" }}
      aria-label="Quick actions"
    >
      <OrderBar />
      <ul className="grid grid-cols-3">
        <li>
          <Link href="/#book" aria-current={book ? "page" : undefined} className={cn("relative flex min-h-14 flex-col items-center justify-center text-sm font-semibold", book && "text-gold-ink")}>
            {book ? <m.span layoutId="dock-mark" className="absolute inset-x-8 top-0 h-[3px] rounded-b-full bg-gold" transition={{ type: "spring", stiffness: 420, damping: 34 }} /> : null}
            Book a room
          </Link>
        </li>
        <li>
          <Link href="/menu" aria-current={menu ? "page" : undefined} className={cn("relative flex min-h-14 flex-col items-center justify-center text-sm font-semibold", menu && "text-gold-ink")}>
            {menu ? <m.span layoutId="dock-mark" className="absolute inset-x-8 top-0 h-[3px] rounded-b-full bg-gold" transition={{ type: "spring", stiffness: 420, damping: 34 }} /> : null}
            Menu
          </Link>
        </li>
        <li>
          <a href={chat} {...(chatReady ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="flex min-h-14 flex-col items-center justify-center text-sm font-semibold">
            WhatsApp
          </a>
        </li>
      </ul>
    </nav>
  )
}
