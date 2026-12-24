import Link from "next/link"
import { site } from "@/config/site"
import { Logo } from "@/components/ui/logo"
import { OpenNow } from "@/components/ui/open-now"
import { groupedHours, isPublishable, publicAddressLines } from "@/lib/hours"
import { chatMessage } from "@/lib/messages"
import { publishedSocials } from "@/lib/site-url"
import { whatsappHref, whatsappReady } from "@/lib/whatsapp"

export function Footer() {
  const hours = groupedHours()
  const lines = publicAddressLines()
  const phoneReady = isPublishable(site.contact.phoneDisplay)
  const emailReady = isPublishable(site.contact.email) && !site.contact.email.endsWith(".example")
  const chatReady = whatsappReady()
  const socials = publishedSocials()

  return (
    <footer className="bg-deep pb-36 text-cream md:pb-0">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Link href="/" aria-label={site.fullName} className="logo-link inline-block">
            <Logo variant="onDark" kind="stacked" className="h-28 w-28" />
          </Link>
          <p className="mt-4 max-w-sm text-base text-cream/85">A private room and a pepper-soup kitchen, with a door for each.</p>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.22em]">Visit</h2>
          <div className="mt-3 h-px w-8 bg-gold" aria-hidden="true" />
          <address className="mt-4 space-y-1 text-sm not-italic">
            {lines.length > 0 ? (
              lines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))
            ) : (
              <span className="block text-cream/75">The address is published when the premises are chosen.</span>
            )}
            {phoneReady ? (
              <a className="mt-3 block font-semibold underline" href={`tel:${site.contact.phoneTel}`}>
                {site.contact.phoneDisplay}
              </a>
            ) : null}
            {chatReady ? (
              <a className="mt-3 block font-semibold underline" href={whatsappHref(chatMessage())} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            ) : (
              <Link href="/location" className="mt-3 block font-semibold underline">
                WhatsApp
              </Link>
            )}
            {emailReady ? (
              <a className="block underline" href={`mailto:${site.contact.email}`}>
                {site.contact.email}
              </a>
            ) : null}
          </address>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.22em]">Hours</h2>
          <div className="mt-3 h-px w-8 bg-gold" aria-hidden="true" />
          <OpenNow tone="dark" className="mt-4" />
          <ul className="mt-3 space-y-1 text-sm">
            {hours.map((row) => (
              <li key={row.label} className="flex justify-between gap-4">
                <span>{row.label}</span>
                <span>{row.time}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-sm text-cream/70">Draft hours, until the premises confirm them.</p>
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
      <div className="border-t border-cream/15">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-4 py-4 text-sm text-cream/70 sm:flex-row sm:justify-between sm:px-6">
          <p>
            © {site.legalYear} {site.name}. All rights reserved.
          </p>
          <nav aria-label="Footer" className="flex flex-wrap gap-4">
            {site.nav.map((item) => (
              <Link key={item.href} href={item.href} className="underline">
                {item.label}
              </Link>
            ))}
            <Link href="/about#photos" className="underline">
              Photo credits
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
