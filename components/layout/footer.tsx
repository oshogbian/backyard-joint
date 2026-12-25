import Link from "next/link"
import { site } from "@/config/site"
import { StringLights } from "@/components/art/string-lights"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/ui/logo"
import { OpenNow } from "@/components/ui/open-now"
import { groupedHours, isPublishable, publicAddressLines } from "@/lib/hours"
import { chatMessage } from "@/lib/messages"
import { publishedSocials } from "@/lib/site-url"
import { whatsappHref, whatsappReady } from "@/lib/whatsapp"

const doors = [
  {
    title: "Rooms door",
    links: [
      { href: "/rooms#book", label: "Book a room" },
      { href: "/rooms", label: "See the rooms" },
      { href: "/policies", label: "House rules" },
    ],
  },
  {
    title: "Restaurant door",
    links: [
      { href: "/menu", label: "Pepper soup menu" },
      { href: "/location", label: "Hours and location" },
      { href: "/about", label: "About us" },
    ],
  },
]

export function Footer() {
  const hours = groupedHours()
  const lines = publicAddressLines()
  const phoneReady = isPublishable(site.contact.phoneDisplay)
  const emailReady = isPublishable(site.contact.email) && !site.contact.email.endsWith(".example")
  const chatReady = whatsappReady()
  const socials = publishedSocials()
  const pill = "btn-motion inline-flex min-h-11 items-center rounded-full px-4 font-semibold"

  return (
    <footer className="bg-deep pb-20 text-cream md:pb-0">
      <StringLights className="text-cream" />

      <div className="mx-auto w-full max-w-7xl px-4 pt-6 sm:px-6 md:pt-10">
        <div className="flex flex-col gap-6 border-b border-cream/15 pb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
              Two doors, one yard
            </p>
            <p className="mt-3 max-w-xl font-display text-[2rem] font-medium leading-[1.02] tracking-tight text-balance sm:text-5xl">
              A clean room, a hot bowl, a cold drink. All a tap away.
            </p>
          </div>
          <div className="grid gap-3 sm:flex sm:shrink-0">
            <Button href="/rooms#book" variant="paper" className="w-full sm:w-auto">
              Book a room
            </Button>
            <Button href="/menu" variant="ghost" tone="dark" className="w-full sm:w-auto">
              Pepper soup menu
            </Button>
          </div>
        </div>

        <div className="grid gap-10 py-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <div className="flex items-center gap-4 md:block">
              <Link href="/" aria-label={site.fullName} className="logo-link inline-block shrink-0">
                <Logo variant="onDark" kind="stacked" className="h-20 w-20 md:h-24 md:w-24" />
              </Link>
              <p className="max-w-xs text-base text-cream/85 md:mt-4">A private room and a pepper-soup kitchen, with a door for each.</p>
            </div>
            <OpenNow tone="dark" className="mt-4 text-sm" />
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-5 md:col-span-4">
            {doors.map((door) => (
              <div key={door.title}>
                <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{door.title}</h2>
                <ul className="mt-2">
                  {door.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="group flex min-h-11 items-center justify-between gap-2 border-b border-cream/10 text-[0.95rem] font-medium hover:text-gold">
                        {link.label}
                        <span aria-hidden="true" className="text-gold motion-safe:transition-transform motion-safe:group-hover:translate-x-1">
                          →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Opening hours</h2>
            <ul className="mt-3 divide-y divide-cream/10 rounded-[1.2rem] bg-cream/[0.06] px-4 text-sm">
              {hours.map((row) => (
                <li key={row.label} className="flex min-h-11 items-center justify-between gap-4">
                  <span className="font-semibold">{row.label}</span>
                  <span className="text-cream/90">{row.time}</span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-cream/65">Draft hours, until the premises confirm them.</p>

            <h2 className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-gold">Find us</h2>
            <address className="mt-2 text-sm not-italic">
              {lines.length > 0 ? (
                lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))
              ) : (
                <span className="block text-cream/75">The address is published when the premises are chosen.</span>
              )}
              <span className="mt-3 flex flex-wrap gap-2">
                {chatReady ? (
                  <a className={`${pill} bg-[#25d366] text-ink`} href={whatsappHref(chatMessage())} target="_blank" rel="noopener noreferrer">
                    WhatsApp us
                  </a>
                ) : (
                  <Link href="/location" className={`${pill} border border-cream/40`}>
                    WhatsApp details
                  </Link>
                )}
                {phoneReady ? (
                  <a className={`${pill} border border-cream/40`} href={`tel:${site.contact.phoneTel}`}>
                    Call {site.contact.phoneDisplay}
                  </a>
                ) : null}
              </span>
              {emailReady ? (
                <a className="mt-2 block underline" href={`mailto:${site.contact.email}`}>
                  {site.contact.email}
                </a>
              ) : null}
            </address>
            {socials.length > 0 ? (
              <ul className="mt-4 flex flex-wrap gap-3 text-sm font-semibold">
                {socials.map((item) => (
                  <li key={item.id}>
                    <a href={item.href} className="underline" target="_blank" rel="noopener noreferrer">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      </div>

      <div className="border-t border-cream/15">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-3 text-sm text-cream/70 sm:px-6">
          <p>
            © {site.legalYear} {site.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/about#photos" className="inline-flex min-h-11 items-center underline">
              Photo credits
            </Link>
            <a href="#" className="inline-flex min-h-11 items-center gap-1 font-semibold text-cream">
              Back to top <span aria-hidden="true">↑</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
