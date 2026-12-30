import { FoodPicks } from "@/components/home/food-picks"
import { BookingForm } from "@/components/rooms/booking-lazy"
import Link from "next/link"
import { Container } from "@/components/ui/section"
import { Button } from "@/components/ui/button"
import { Photo } from "@/components/ui/photo"
import { site } from "@/config/site"
import { menuPhoto, placePhotos, roomPhoto, roomPhotos } from "@/lib/photos"
import { listFeaturedDishes, listRooms, listSoups } from "@/lib/data"
import { formatNaira } from "@/lib/format"
import { OpenNow } from "@/components/ui/open-now"
import { StringLights } from "@/components/art/string-lights"
import { DragArea, Draggable, Magnetic, Parallax, SwayLights } from "@/components/home/hero-drag"
import { beat, heroBeats } from "@/components/home/hero-beats"
import { HeroEyebrow, HeroHeadline } from "@/components/home/hero-headline"
import { Reveal, RevealItem, RevealList } from "@/components/motion/reveal"
import { SharedPhoto } from "@/components/motion/page-transition"

const needs = [
  "Somewhere private to wash and rest.",
  "The length and the price, written down before you go.",
  "No payment until the room is confirmed.",
]

export function HomePage() {
  const rooms = listRooms()
  const dishes = listFeaturedDishes()
  const from = Math.min(...rooms.map((room) => room.rates[3]))
  const soupFrom = Math.min(...listSoups().map((item) => item.price))
  const beer = menuPhoto("star-lager") ?? placePhotos.yard

  return (
    <>
      <section className="relative isolate overflow-hidden bg-forest text-cream" aria-labelledby="hero-title">
        <SwayLights>
          <StringLights className="text-cream" />
        </SwayLights>
        <Container className="grid gap-8 pb-12 pt-2 lg:grid-cols-12 lg:items-center lg:gap-12 lg:pb-16 lg:pt-4">
          <div className="order-2 lg:order-1 lg:col-span-5">
            <HeroEyebrow>Bar &amp; Lodge</HeroEyebrow>
            <HeroHeadline />
            <div className="hx hx-up" style={beat(heroBeats.copy)}>
              <p className="mt-5 max-w-md text-base text-cream/90 sm:text-lg">
                A private room for 3, 6, or 24 hours. Hot pepper soup and a cold beer at the bar, through a separate door.
              </p>
              <p className="mt-2 text-sm text-cream/70">Beer is for adults 18+, sold at the bar, never with a room.</p>
            </div>
            <div className="hx hx-up mt-6 grid grid-cols-2 gap-3 sm:flex" style={beat(heroBeats.copy + 0.12)}>
              <Magnetic>
                <Button href="#book" variant="paper" className="w-full px-3 sm:px-5">
                  Book a room
                </Button>
              </Magnetic>
              <Magnetic>
                <Button href="/menu" variant="ghost" tone="dark" className="w-full px-3 sm:px-5">
                  <span className="sm:hidden">Food &amp; drinks</span>
                  <span className="hidden sm:inline">Food and drinks menu</span>
                </Button>
              </Magnetic>
            </div>
            <div className="hx hx-up" style={beat(heroBeats.copy + 0.24)}>
              <OpenNow tone="dark" className="mt-5 text-sm" />
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-7">
          <DragArea className="relative pb-20 sm:pb-24 lg:pb-28">
            <Parallax distance={40} depth={-12} className="relative mx-2 sm:mx-10 lg:ml-8 lg:mr-16">
              <Photo src={roomPhotos["private-double"].src} alt={roomPhotos["private-double"].alt} sizes="(min-width: 1024px) 45vw, 85vw" priority className="hero-photo aspect-[4/3] rounded-[1.8rem] shadow-[0_24px_60px_rgba(0,0,0,0.35)]" />
              <p className="hx hx-hop absolute left-3 top-3 rounded-full bg-paper/95 px-3.5 py-1.5 text-sm font-semibold text-ink shadow" style={beat(heroBeats.rest + 0.25)}>
                Rooms <span className="font-normal text-muted">from {formatNaira(from)}</span>
              </p>
            </Parallax>
            <Draggable piece="beer" className="absolute bottom-0 left-1 z-10 w-[30%] max-w-[11rem] -rotate-[4deg] sm:left-4 sm:w-[24%] [&_img]:pointer-events-none">
              <Parallax distance={-70} depth={28}>
              <div className="relative aspect-[3/4] overflow-hidden rounded-[1.3rem] border-[5px] border-forest shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
                <Photo src={beer.src} alt={beer.alt} sizes="(min-width: 1024px) 11rem, 30vw" priority="eager" className="h-full w-full" />
                <svg viewBox="0 0 40 80" className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4 w-full text-cream/80" aria-hidden="true" focusable="false">
                  {[
                    [12, 70, 0],
                    [20, 76, 1.3],
                    [27, 72, 2.4],
                    [16, 78, 3.1],
                  ].map(([cx, cy, delay]) => (
                    <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.4" fill="currentColor" className="art-bubble" style={{ animationDelay: `${delay}s` }} />
                  ))}
                </svg>
              </div>
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2">
                <p className="hx hx-hop whitespace-nowrap rounded-full bg-paper px-3 py-1.5 text-sm font-semibold text-ink shadow" style={beat(heroBeats.enjoy + 0.45)}>
                  Cold beer <span className="font-normal text-muted">18+</span>
                </p>
              </div>
              </Parallax>
            </Draggable>

            <Draggable piece="soup" className="absolute bottom-0 right-0 z-10 w-[48%] max-w-[21rem] sm:w-[40%] [&_img]:pointer-events-none">
              <Parallax distance={-35} depth={18}>
              <svg viewBox="0 0 120 60" className="steam pointer-events-none absolute -top-12 left-1/2 w-2/3 -translate-x-1/2 text-cream" aria-hidden="true" focusable="false">
                <path d="M30 58 C20 44 40 36 30 22 C22 12 34 6 30 0" />
                <path d="M60 58 C50 44 70 36 60 22 C52 12 64 6 60 0" />
                <path d="M90 58 C80 44 100 36 90 22 C82 12 94 6 90 0" />
              </svg>
              <div className="relative aspect-square overflow-hidden rounded-full border-[6px] border-forest shadow-[0_20px_50px_rgba(0,0,0,0.4)] outline outline-2 outline-offset-4 outline-gold/70">
                <Photo src={placePhotos.soup.src} alt={placePhotos.soup.alt} sizes="(min-width: 1024px) 22rem, 52vw" priority="eager" className="h-full w-full" />
              </div>
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2">
                <p className="hx hx-hop whitespace-nowrap rounded-full bg-gold px-3.5 py-1.5 text-sm font-semibold text-ink shadow" style={beat(heroBeats.eat + 0.25)}>
                  Pepper soup <span className="font-normal">from {formatNaira(soupFrom)}</span>
                </p>
              </div>
              </Parallax>
            </Draggable>
            <figcaption className="sr-only">Sample photographs of a room, a bowl of pepper soup, and a bottle of beer. Not pictures of this place.</figcaption>
          </DragArea>
          </div>
        </Container>
        <p className="mx-auto w-full max-w-7xl px-4 pb-4 text-xs text-cream/60 sm:px-6">Sample photographs. Not pictures of this place, its food, or its drinks. Drag the beer onto the soup.</p>
      </section>

      <section className="bg-cream/70 py-10 lg:py-14" aria-labelledby="book-title">
        <Container className="grid items-start gap-6 lg:grid-cols-12 lg:gap-12">
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-ink">
              <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
              Rooms door
            </p>
            <h2 id="book-title" className="mt-3 font-display text-3xl font-medium tracking-tight sm:text-4xl">
              Book a room in a few taps.
            </h2>
            <p className="mt-3 max-w-md text-base text-muted">Each question has two big choices. We confirm on WhatsApp before you pay. Nothing is paid on this page.</p>
            <div id="book-receipt" className="mt-8 hidden lg:block" />
          </div>
          <div className="lg:col-span-7">
            <BookingForm rooms={rooms} />
          </div>
        </Container>
      </section>

      <section className="bg-paper py-10" aria-labelledby="problem-title">
        <Container className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h2 id="problem-title" className="font-display text-3xl font-medium tracking-tight">
              What you need
            </h2>
            <RevealList className="mt-4 grid gap-3 sm:grid-cols-3">
              {needs.map((need, index) => (
                <RevealItem key={need} className="flex gap-3 rounded-[1.2rem] bg-paper/80 p-4 sm:flex-col">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-forest font-display text-sm text-cream" aria-hidden="true">
                    {index + 1}
                  </span>
                  <span>{need}</span>
                </RevealItem>
              ))}
            </RevealList>
          </div>
          <Reveal className="lg:col-span-5 lg:self-end" delay={0.15}>
            <h2 id="guide-title" className="font-display text-3xl font-medium tracking-tight">
              How Backyard Joint helps
            </h2>
            <p className="mt-4 text-base">Sample prices start at {formatNaira(from)} for 3 hours. We confirm on WhatsApp before you pay.</p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-forest py-10 text-cream" aria-labelledby="wait-title">
        <Container className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
              Before you leave it
            </p>
            <h2 id="wait-title" className="mt-3 font-display text-3xl font-medium tracking-tight">
              If the room is not booked
            </h2>
            <p className="mt-3 max-w-2xl text-base text-cream/90">You still have nowhere private to rest, and you still do not know if a room is free.</p>
          </Reveal>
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
          <RevealList className="mt-4 grid gap-3 md:grid-cols-3 md:gap-4">
            {rooms.map((room) => {
              const photo = roomPhoto(room.slug)
              return (
                <RevealItem key={room.slug} className="panel flex h-full gap-3 rounded-[1.5rem] p-3 md:flex-col">
                  <Link href={`/rooms/${room.slug}`} className="w-[7.25rem] shrink-0 self-start md:w-full" tabIndex={-1} aria-hidden="true">
                    <SharedPhoto name={`room-photo-${room.slug}`}>
                      <Photo src={photo.src} alt="" sizes="(min-width: 768px) 30vw, 116px" className="aspect-square rounded-[1.1rem] md:aspect-[4/3]" />
                    </SharedPhoto>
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
                </RevealItem>
              )
            })}
          </RevealList>
          <p className="mt-4 text-sm text-muted">{site.pricingNote}</p>
        </Container>
      </section>

      <section className="bg-cream/50 py-10" aria-labelledby="menu-title">
        <Container>
          <Reveal className="grid items-center gap-5 lg:grid-cols-[1fr_220px]">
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
          </Reveal>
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
