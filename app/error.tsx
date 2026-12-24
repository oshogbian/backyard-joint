"use client"

import { Button } from "@/components/ui/button"
import { Container } from "@/components/ui/section"

export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  return (
    <Container className="flex min-h-[70vh] flex-col items-start justify-center py-20">
      <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em]">
        <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
        Something went wrong
      </p>
      <h1 className="mt-5 max-w-3xl font-display text-display font-medium tracking-tight">This page did not load.</h1>
      <p className="mt-4 max-w-lg text-muted">Nothing was sent and nothing was paid. Try again, or go back to booking.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button onClick={() => retry()}>Try again</Button>
        <Button href="/#book" variant="ghost">
          Book a room
        </Button>
      </div>
    </Container>
  )
}
