import type { Metadata } from "next"
import { MenuBrowser } from "@/components/menu/menu-browser"
import { Photo } from "@/components/ui/photo"
import { placePhotos } from "@/lib/photos"
import { Container, Eyebrow } from "@/components/ui/section"
import { site } from "@/config/site"
import { pageMetadata } from "@/lib/seo"
import { PageTransition } from "@/components/motion/page-transition"

export const metadata: Metadata = pageMetadata({
  title: "Pepper soup and bar",
  description: `Pepper soup, sides, and beer at ${site.name}. Beer is sold separately to adults and is not included with a room.`,
  path: "/menu",
})

export default function MenuPage() {
  return (
    <PageTransition>
    <>
      <Container className="grid grid-cols-[4.5rem_1fr] items-center gap-3 pt-3 sm:gap-6 sm:pt-12 lg:grid-cols-[180px_1fr]">
        <div className="w-16 lg:mx-auto lg:w-full lg:max-w-[180px]">
          <Photo src={placePhotos.bowl.src} alt={placePhotos.bowl.alt} sizes="180px" className="aspect-square rounded-[1.2rem]" />
        </div>
        <div>
          <Eyebrow>Menu</Eyebrow>
          <h1 className="mt-1 max-w-4xl font-display text-3xl font-medium leading-tight tracking-tight sm:mt-4 sm:text-display">Order food.</h1>
          <p className="mt-2 max-w-2xl text-base text-ink sm:text-lg">Tap Add, then open Your order.</p>
          <p className="mt-2 hidden max-w-2xl text-sm text-muted sm:block">Drink prices are a guide, not a quote. Beer is sold separately, to adults.</p>
        </div>
      </Container>
      <div className="mt-4 sm:mt-6">
        <MenuBrowser />
      </div>
      <Container className="pb-8">
        <p className="text-sm text-muted">
          Drink prices are a guide, not a quote. Beer and stout ranges come from December 2025 reports. Other drink ranges are estimates. An order uses the top of the range until we confirm. Sample photographs, not pictures of the food or drinks served here. {site.rules.alcohol}
        </p>
      </Container>
    </>
    </PageTransition>
  )
}
