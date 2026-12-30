import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/ui/logo"
import { Photo } from "@/components/ui/photo"
import { Container, Eyebrow } from "@/components/ui/section"
import { site } from "@/config/site"
import { photoCredits, placePhotos, roomPhotos } from "@/lib/photos"
import { pageMetadata } from "@/lib/seo"
import { PageTransition } from "@/components/motion/page-transition"

const standards = [
  { title: "A clean room", body: "Linen is changed after every stay. The bathroom is part of the room, not a shared corridor.", photo: roomPhotos["private-double"] },
  { title: "A separate restaurant", body: "Pepper soup and beer are served in the restaurant, or sent to a room that is already booked. Diners do not walk through the rooms.", photo: placePhotos.bowl },
  { title: "An ID at the door", body: site.rules.age, photo: placePhotos.doors },
]

export const metadata: Metadata = pageMetadata({
  title: "About and safety",
  description: `${site.name} is a short-stay room and pepper-soup restaurant. Adults only, ID at arrival, and a room door that is not the bar door.`,
  path: "/about",
})

export default function AboutPage() {
  return (
    <PageTransition>
    <Container className="py-12 sm:py-16">
      <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="order-1">
          <Logo kind="stacked" className="h-28 w-28 sm:h-36 sm:w-36" />
          <Eyebrow className="mt-6 sm:mt-8">About and safety</Eyebrow>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-medium tracking-tight sm:mt-5 sm:text-display">A private room and a restaurant, run as two operations.</h1>
        </div>
        <figure className="order-2 lg:order-3 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <Photo src={placePhotos.yard.src} alt={placePhotos.yard.alt} sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[16/10] rounded-[1.6rem]" />
          <figcaption className="mt-2 text-sm text-muted">Sample photograph. Not a picture of this place.</figcaption>
        </figure>
        <div className="order-3 max-w-3xl space-y-4 text-lg lg:order-2 lg:col-start-1">
          <p>
            {site.fullName} is a short-stay lodge beside a pepper-soup restaurant. The room is for rest between journeys, a few private hours near where you need to be, or a night with a clear end time. The kitchen is for a proper bowl, before or after.
          </p>
          <p>
            The premises still have to be licensed where they actually sit. Nothing on this site is a claim that those steps are finished.
          </p>
          <p className="text-muted">{site.rules.emergency}</p>
        </div>
      </div>
      <ul className="mt-12 grid gap-8 md:grid-cols-3">
        {standards.map((item) => (
          <li key={item.title} className="panel rounded-[1.5rem] p-3">
            <Photo src={item.photo.src} alt={item.photo.alt} sizes="(min-width: 768px) 30vw, 100vw" className="aspect-[8/5] rounded-[1.2rem]" />
            <h2 className="mt-4 px-1 font-display text-2xl">{item.title}</h2>
            <p className="mt-2 px-1 pb-2 text-muted">{item.body}</p>
          </li>
        ))}
      </ul>
      <section id="photos" className="mt-12 max-w-3xl">
        <h2 className="font-display text-2xl">Photo credits</h2>
        <p className="mt-2 text-sm text-muted">These are sample photographs. They are not pictures of the rooms, food, drinks, or doors here. Cropped copies stay under the same license as the original.</p>
        <ul className="mt-3 space-y-2 text-sm text-muted">
          {photoCredits.map((line) => (
            <li key={line} className="[overflow-wrap:anywhere]">{line}</li>
          ))}
        </ul>
      </section>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Button href="/#book">Book a room</Button>
        <Button href="/menu" variant="ghost">
          Order food
        </Button>
        <Button href="/policies" variant="ghost">
          House rules
        </Button>
        <Button href="/location" variant="ghost">
          Location and phone
        </Button>
      </div>
    </Container>
    </PageTransition>
  )
}
