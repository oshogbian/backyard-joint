import type { Metadata } from "next"
import { ContactForm } from "@/components/contact/contact-form"
import { OpenNow } from "@/components/ui/open-now"
import { Photo } from "@/components/ui/photo"
import { placePhotos } from "@/lib/photos"
import { Button } from "@/components/ui/button"
import { Container, Eyebrow } from "@/components/ui/section"
import { site } from "@/config/site"
import { groupedHours, isPublishable, publicAddressLines } from "@/lib/hours"
import { chatMessage, directionsMessage } from "@/lib/messages"
import { pageMetadata } from "@/lib/seo"
import { isSafeMapEmbed, whatsappHref, whatsappReady } from "@/lib/whatsapp"
import { PageTransition } from "@/components/motion/page-transition"

export const metadata: Metadata = pageMetadata({
  title: "Location",
  description: `Find ${site.name}, the room door, and the restaurant door. Call or WhatsApp for directions.`,
  path: "/location",
})

export default function LocationPage() {
  const mapOk = isSafeMapEmbed(site.contact.mapEmbedUrl)
  const hours = groupedHours()
  const lines = publicAddressLines()
  const phoneReady = isPublishable(site.contact.phoneDisplay)
  const emailReady = isPublishable(site.contact.email) && !site.contact.email.endsWith(".example")
  const chatReady = whatsappReady()

  return (
    <PageTransition>
    <Container className="py-12 sm:py-16">
      <div className="grid items-center gap-6 lg:grid-cols-[280px_1fr]">
        <Photo src={placePhotos.doors.src} alt={placePhotos.doors.alt} sizes="(min-width: 1024px) 280px, 100vw" priority className="aspect-[4/3] rounded-[1.6rem]" />
        <div>
      <Eyebrow>Location</Eyebrow>
      <h1 className="mt-5 max-w-4xl font-display text-display font-medium tracking-tight">Two doors. One for rooms, one for the restaurant.</h1>
      <p className="mt-4 max-w-2xl text-muted">
        Guests for a room do not walk through the restaurant, and diners do not cross the rooms. The street address is published when the premises are chosen. The photograph is a sample of two doors. It is not this building.
      </p>
        </div>
      </div>
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div className="panel space-y-6 rounded-[1.6rem] p-5 sm:p-6">
          <div>
            <h2 className="font-display text-2xl">Address</h2>
            {lines.length === 0 ? (
              <p className="mt-2 text-sm text-muted">
                The street, neighbourhood, and city are not chosen yet. This page will not show a map pin until the real embed is pasted into the site settings.
              </p>
            ) : (
              <address className="mt-3 space-y-1 not-italic">
                {lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            )}
            {isPublishable(site.contact.landmarks) ? (
              <p className="mt-4 text-sm">
                <span className="font-semibold">Landmark. </span>
                {site.contact.landmarks}
              </p>
            ) : null}
            <p className="mt-2 text-sm">
              <span className="font-semibold">Access. </span>
              {site.contact.access}
            </p>
            {isPublishable(site.contact.parking) ? (
              <p className="mt-2 text-sm">
                <span className="font-semibold">Parking. </span>
                {site.contact.parking}
              </p>
            ) : null}
          </div>
          <div>
            <h2 className="font-display text-2xl">Call or WhatsApp</h2>
            {phoneReady ? (
              <p className="mt-2">
                <a className="font-semibold underline" href={`tel:${site.contact.phoneTel}`}>
                  {site.contact.phoneDisplay}
                </a>
              </p>
            ) : (
              <p className="mt-2 text-sm text-muted">The public phone line is added when it is connected.</p>
            )}
            {chatReady ? null : (
              <p className="mt-2 text-sm text-muted">The WhatsApp line is added when it is connected. You can still prepare a booking or an order on this site.</p>
            )}
            {emailReady ? (
              <p className="mt-1">
                <a className="underline" href={`mailto:${site.contact.email}`}>
                  {site.contact.email}
                </a>
              </p>
            ) : null}
            <div className="mt-4 flex flex-col gap-3">
              <Button href="/#book" className="w-full">
                Book a room
              </Button>
              {chatReady ? (
                <>
                  <Button href={whatsappHref(directionsMessage())} external variant="ghost" className="w-full">
                    Directions on WhatsApp
                  </Button>
                  <Button href={whatsappHref(chatMessage())} external variant="ghost" className="w-full">
                    Message us
                  </Button>
                </>
              ) : null}
            </div>
          </div>
          <div>
            <h2 className="font-display text-2xl">Hours a stay can start</h2>
            <OpenNow className="mt-2" />
            <ul className="mt-2 divide-y divide-line">
              {hours.map((row) => (
                <li key={row.label} className="flex justify-between gap-4 py-2">
                  <span>{row.label}</span>
                  <span>{row.time}</span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-sm text-muted">Draft hours, until the premises confirm them. A 24-hour stay can run past closing. The start time still has to fall inside these hours.</p>
          </div>
        </div>
        <ContactForm />
      </div>
      <div className="mt-10 overflow-hidden rounded-[1.6rem] bg-sand">
        {mapOk ? (
          <iframe title={`Map showing ${site.name}`} src={site.contact.mapEmbedUrl} className="h-80 w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        ) : (
          <div className="flex min-h-64 flex-col items-start justify-center p-8">
            <h2 className="font-display text-3xl">Map coming with the real premises</h2>
            <p className="mt-2 max-w-lg text-muted">Until then, the map stays off. Directions will name the turn and which door to use once the premises are chosen.</p>
          </div>
        )}
      </div>
    </Container>
    </PageTransition>
  )
}
