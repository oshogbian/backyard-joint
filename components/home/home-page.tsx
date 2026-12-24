import { FoodPicks } from "@/components/home/food-picks"
import { BookingForm } from "@/components/rooms/booking-form"
import Link from "next/link"
import { Container } from "@/components/ui/section"
import { Button } from "@/components/ui/button"
import { Photo } from "@/components/ui/photo"
import { site } from "@/config/site"
import { placePhotos, roomPhoto } from "@/lib/photos"
import { listFeaturedDishes, listRooms } from "@/lib/data"
import { formatNaira } from "@/lib/format"

const needs = [
  "Somewhere private to wash and rest.",
  "The length and the price, written down before you go.",
  "No payment until the room is confirmed.",
]

export function HomePage() {
  const rooms = listRooms()
  const dishes = listFeaturedDishes()
  const from = Math.min(...rooms.map((room) => room.rates[3]))

  return (
    <>
      <section className="bg-cream/70">
        <Container className="grid items-start gap-5 py-4 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-8 lg:py-12">
          <div className="arrive lg:col-span-5 lg:row-start-1">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-ink">
              <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
              Backyard Joint
            </p>
            <h1 className="mt-2 font-display text-[1.9rem] font-medium leading-[0.95] tracking-tight text-balance sm:text-5xl lg:text-[3.6rem]">
              You need a clean room for a few hours.
            </h1>
            <p className="mt-3 text-base text-ink sm:text-lg">A private room, a shower, and a locked door. Stay 3, 6, or 24 hours.</p>
          </div>

          <div className="lg:sticky lg:top-28 lg:col-span-7 lg:col-start-6 lg:row-span-3 lg:row-start-1">
            <h2 id="book-title" className="font-display text-2xl font-medium tracking-tight">
              Book a room
            </h2>
            <div className="mt-3">
              <BookingForm rooms={rooms} />
            </div>
          </div>

          <figure className="lg:col-span-5 lg:row-start-3">
            <Photo src={placePhotos.yard.src} alt={placePhotos.yard.alt} sizes="(min-width: 1024px) 40vw, 100vw" priority className="aspect-[16/10] rounded-[1.5rem]" />
            <figcaption className="mt-2 text-sm text-muted">Sample photograph. Not a picture of this place.</figcaption>
          </figure>

          <div className="lg:col-span-5 lg:row-start-2">
            <h2 id="problem-title" className="font-display text-2xl font-medium tracking-tight">
              What you need
            </h2>
            <ul className="mt-3 space-y-3 text-base">
              {needs.map((need) => (
                <li key={need} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                  <span>{need}</span>
                </li>
              ))}
            </ul>

            <h2 id="guide-title" className="mt-7 font-display text-2xl font-medium tracking-tight">
              How Backyard Joint helps
            </h2>
            <p className="mt-3 text-base">Sample prices start at {formatNaira(from)} for 3 hours. We confirm on WhatsApp before you pay.</p>
          </div>
        </Container>
      </section>

      <section className="bg-forest py-10 text-cream" aria-labelledby="wait-title">
        <Container className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
              Before you leave it
            </p>
            <h2 id="wait-title" className="mt-3 font-display text-3xl font-medium tracking-tight">
              If the room is not booked
            </h2>
            <p className="mt-3 max-w-2xl text-base text-cream/90">You still have nowhere private to rest, and you still do not know if a room is free.</p>
          </div>
          <Button href="#book" variant="paper" className="w-full sm:w-auto">
            Book a room
          </Button>
        </Container>
      </section>

      <section className="bg-paper py-10" aria-labelledby="success-title">
        <Container>
          <h2 id="success-title" className="font-display text-3xl font-medium tracking-tight">
            After the room is confirmed
          </h2>
          <p className="mt-3 max-w-2xl text-base">A clean private room for the hours you chose.</p>

          <h3 id="rooms-title" className="mt-8 font-display text-2xl">
            Rooms
          </h3>
          <p className="mt-1 text-sm text-muted">Sample photographs. Not pictures of these rooms.</p>
          <ul className="mt-4 grid gap-3 md:grid-cols-3 md:gap-4">
            {rooms.map((room) => {
              const photo = roomPhoto(room.slug)
              return (
                <li key={room.slug} className="panel flex h-full gap-3 rounded-[1.5rem] p-3 md:flex-col">
                  <Link href={`/rooms/${room.slug}`} className="w-[7.25rem] shrink-0 self-start md:w-full" tabIndex={-1} aria-hidden="true">
                    <Photo src={photo.src} alt="" sizes="(min-width: 768px) 30vw, 116px" className="aspect-square rounded-[1.1rem] md:aspect-[4/3]" />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <h4 className="font-display text-xl leading-tight md:mt-1 md:text-2xl">
                      <Link href={`/rooms/${room.slug}`} className="hover:text-forest">
                        {room.name}
                      </Link>
                    </h4>
                    <p className="mt-0.5 text-sm text-muted">{room.capacity === 1 ? "For 1 adult" : "For 1 or 2 adults"}</p>
                    <p className="mt-2 font-display text-2xl leading-none md:text-3xl">
                      {formatNaira(room.rates[3])}
                      <span className="ml-1.5 font-sans text-sm text-muted">for 3 hours</span>
                    </p>
                    <p className="mt-1.5 text-[13px] leading-snug md:text-sm">
                      <span className="whitespace-nowrap">6 hours {formatNaira(room.rates[6])}</span>
                      <span aria-hidden="true"> · </span>
                      <span className="whitespace-nowrap">24 hours {formatNaira(room.rates[24])}</span>
                    </p>
                    <div className="mt-auto pt-3">
                      <Button href={`/rooms/${room.slug}#book`} className="min-h-11 w-full px-3 md:min-h-12">
                        Book this room
                      </Button>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
          <p className="mt-4 text-sm text-muted">{site.pricingNote}</p>
        </Container>
      </section>

      <section className="bg-cream/50 py-10" aria-labelledby="menu-title">
        <Container>
          <div className="grid items-center gap-5 lg:grid-cols-[1fr_220px]">
            <div>
              <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-ink">
                <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
                Pepper soup
              </p>
              <h2 id="menu-title" className="mt-3 font-display text-3xl font-medium tracking-tight">
                You can also come for a bowl.
              </h2>
              <p className="mt-3 max-w-2xl text-base">Tap Add, then open Your order. Sample photographs, not pictures of the food served here.</p>
            </div>
            <figure className="mx-auto hidden w-40 lg:block lg:w-full">
              <Photo src={placePhotos.bowl.src} alt={placePhotos.bowl.alt} sizes="220px" className="aspect-square rounded-[1.4rem]" />
            </figure>
          </div>
          <FoodPicks dishes={dishes} />
          <p className="mt-4 text-sm text-muted">Sample prices for planning. They are not a quote.</p>
          <p className="mt-2 text-sm text-muted">{site.rules.alcohol}</p>
          <div className="mt-5">
            <Button href="/menu" className="w-full sm:w-auto">
              See the full menu
            </Button>
          </div>
        </Container>
      </section>
    </>
  )
}
