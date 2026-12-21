import { Button } from "@/components/ui/button"
import { Container } from "@/components/ui/section"

export default function NotFound() {
  return (
    <Container className="flex min-h-[70vh] flex-col items-start justify-center py-20">
      <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em]">
        <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
        404
      </p>
      <h1 className="mt-5 max-w-3xl font-display text-display font-medium tracking-tight">That page is not on the site.</h1>
      <p className="mt-4 max-w-lg text-muted">The link may be old. Rooms, the menu, and the house rules are still where we left them.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button href="/#book">Book a room</Button>
        <Button href="/menu" variant="ghost">
          Menu
        </Button>
        <Button href="/location" variant="ghost">
          Location
        </Button>
      </div>
    </Container>
  )
}
