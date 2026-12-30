import type { Metadata } from "next"
import Link from "next/link"
import { Suspense } from "react"
import { notFound } from "next/navigation"
import { BookingForm } from "@/components/rooms/booking-lazy"
import { AmenityIcon, amenityLabel } from "@/components/ui/icons"
import { PhotoSlot } from "@/components/ui/photo-slot"
import { Container } from "@/components/ui/section"
import { rateFor, getRoomBySlug, listRooms } from "@/lib/data"
import { formatNaira } from "@/lib/format"
import { pageMetadata } from "@/lib/seo"
import { site } from "@/config/site"
import { PageTransition } from "@/components/motion/page-transition"

export function generateStaticParams() {
  return listRooms().map((room) => ({ slug: room.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const room = getRoomBySlug(slug)
  if (!room) return { title: "Room" }
  return pageMetadata({
    title: room.name,
    description: `${room.summary} Sample rates: ${formatNaira(rateFor(room, 3))} for 3 hours, ${formatNaira(rateFor(room, 6))} for 6, ${formatNaira(rateFor(room, 24))} for 24. Up to ${room.capacity} adults.`,
    path: `/rooms/${room.slug}`,
  })
}

export default function RoomPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <PageTransition>
    <Suspense fallback={<RoomSkeleton />}>
      <Room params={params} />
    </Suspense>
    </PageTransition>
  )
}

function RoomSkeleton() {
  return (
    <Container className="py-4 sm:py-14" aria-busy="true">
      <span className="sr-only">Loading the room…</span>
      <div className="h-4 w-40 rounded-full bg-sand" />
      <div className="mt-8 h-10 w-2/3 rounded-2xl bg-sand" />
      <div className="mt-4 h-5 w-full rounded-full bg-sand/70" />
      <div className="mt-8 aspect-[4/3] w-full rounded-[1.6rem] bg-sand lg:w-1/2" />
    </Container>
  )
}

async function Room({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const room = getRoomBySlug(slug)
  if (!room) notFound()
  const rooms = listRooms()

  return (
    <Container className="py-4 sm:py-14">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/" className="underline">
          Home
        </Link>
        <span aria-hidden="true"> / </span>
        <Link href="/rooms" className="underline">
          Rooms
        </Link>
        <span aria-hidden="true"> / </span>
        <span className="text-ink">{room.name}</span>
      </nav>
      <div className="mt-4 grid gap-5 lg:mt-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-8">
        <div className="order-1">
          <div className="flex items-start gap-3">
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                Up to {room.capacity} {room.capacity === 1 ? "adult" : "adults"} · {room.size}
              </p>
              <h1 className="mt-3 font-display text-4xl font-medium tracking-tight sm:text-display">{room.name}</h1>
              <p className="mt-3 text-lg text-muted">{room.summary}</p>
            </div>
            <div className="w-[5.5rem] shrink-0 lg:hidden">
              <PhotoSlot title={room.name} slug={room.slug} />
            </div>
          </div>
        </div>
        <div className="order-2 lg:sticky lg:top-24 lg:row-span-2">
          <BookingForm rooms={rooms} defaultSlug={room.slug} />
        </div>
        <div className="order-3">
          <PhotoSlot title={room.name} slug={room.slug} priority shared note="Sample photograph. Not a picture of this room." />
          <ul className="mt-6 grid grid-cols-3 gap-2">
            {([3, 6, 24] as const).map((hours) => (
              <li key={hours} className="panel min-w-0 rounded-2xl px-2.5 py-3 sm:px-3">
                <p className="text-xs uppercase tracking-wide text-muted">{hours} hours</p>
                <p className="font-display text-[1.3rem] leading-tight sm:text-2xl">{formatNaira(rateFor(room, hours))}</p>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-muted">
            Extension {formatNaira(room.extensionPerHour)} an hour if the room is free. {site.pricingNote}
          </p>
          <p className="mt-6 max-w-2xl">{room.description}</p>
          <h2 className="mt-8 font-display text-2xl">In the room</h2>
          <ul className="mt-4 grid gap-3 rounded-[1.4rem] bg-sand/70 p-4 sm:grid-cols-2">
            {room.amenities.map((amenity) => (
              <li key={amenity} className="flex items-center gap-3 py-1">
                <AmenityIcon name={amenity} />
                <span>{amenityLabel[amenity]}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm">
            {room.bed}. {room.bathroom}.
          </p>
          <p className="mt-2 text-sm text-muted">{room.restrictions}</p>
          <p className="mt-4 text-sm">
            <Link href="/policies" className="font-semibold underline">
              Cancellation, extensions, and ID
            </Link>
          </p>
        </div>
      </div>
    </Container>
  )
}
