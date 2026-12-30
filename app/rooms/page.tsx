import type { Metadata } from "next"
import { BookingForm } from "@/components/rooms/booking-lazy"
import { RoomCard } from "@/components/rooms/room-card"
import { Container, Eyebrow } from "@/components/ui/section"
import { site } from "@/config/site"
import { listRooms } from "@/lib/data"
import { pageMetadata } from "@/lib/seo"
import { PageTransition } from "@/components/motion/page-transition"

export const metadata: Metadata = pageMetadata({
  title: "Rooms",
  description: `Short-stay rooms at ${site.name}. Sample prices for 3, 6, and 24 hours. Confirm availability on WhatsApp before you pay.`,
  path: "/rooms",
})

export default function RoomsPage() {
  const rooms = listRooms()
  return (
    <PageTransition>
    <Container className="py-6 sm:py-16">
      <Eyebrow>Rooms</Eyebrow>
      <h1 className="mt-3 max-w-4xl font-display text-4xl font-medium tracking-tight sm:mt-5 sm:text-display">Choose a room.</h1>
      <p className="mt-3 max-w-2xl text-base text-muted sm:mt-4 sm:text-lg">Sample prices for the room. Food is separate. Sample photographs, not pictures of these rooms.</p>
      <ul className="mt-6 grid gap-5 sm:mt-10 lg:grid-cols-3">
        {rooms.map((room, index) => (
          <li key={room.slug}>
            <RoomCard room={room} priority={index === 0} />
          </li>
        ))}
      </ul>
      <div className="mt-14">
        <BookingForm rooms={rooms} />
      </div>
    </Container>
    </PageTransition>
  )
}
