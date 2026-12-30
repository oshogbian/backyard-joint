import type { Metadata } from "next"
import Link from "next/link"
import { Container, Eyebrow } from "@/components/ui/section"
import { site } from "@/config/site"
import { pageMetadata } from "@/lib/seo"
import { whatsappReady } from "@/lib/whatsapp"
import { PageTransition } from "@/components/motion/page-transition"
import { Fold } from "@/components/ui/fold"

const blocks = [
  { title: "Check-in", body: site.rules.checkInBuffer },
  { title: "Late arrival", body: site.rules.lateArrival },
  { title: "Extensions", body: site.rules.extension },
  { title: "Cancellation, refunds, and no-shows", body: site.rules.cancellation },
  { title: "Visitors", body: site.rules.visitors },
  { title: "Age and ID", body: site.rules.age },
  { title: "Beer", body: site.rules.alcohol },
  { title: "Complaints", body: site.rules.complaints },
  { title: "Privacy", body: site.rules.privacy },
]

export const metadata: Metadata = pageMetadata({
  title: "FAQs and policies",
  description: `Check-in, extensions, refunds, house rules, and privacy for ${site.name}. Draft rules until a lawyer and the local licensing office confirm them.`,
  path: "/policies",
})

export default function PoliciesPage() {
  const chatReady = whatsappReady()
  const faqs = [
    {
      q: "Does the website charge my card?",
      a: chatReady
        ? "No. You send the request on WhatsApp. Staff confirm the room is free and tell you how to pay. Do not treat a transfer screenshot as proof until staff confirm it."
        : "No. You copy the booking message and keep it. Staff confirm the room is free and tell you how to pay. Do not treat a transfer screenshot as proof until staff confirm it.",
    },
    { q: "Is beer included?", a: "No. Order it from the menu if you want it, and only if you are 18 or older." },
    { q: "What do I bring?", a: "A government photo ID. Staff look at it at the room door. The website does not ask you to upload it." },
  ]
  return (
    <PageTransition>
    <Container className="py-12 sm:py-16">
      <Eyebrow>FAQs and policies</Eyebrow>
      <h1 className="mt-5 max-w-4xl font-display text-4xl font-medium tracking-tight sm:text-display">How booking works.</h1>
      <ol className="panel mt-6 max-w-2xl space-y-4 rounded-[1.6rem] p-5 text-lg">
        <li className="flex gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-forest text-sm font-semibold text-cream">1</span>
          <span className="pt-1">Tap Book a room. Tap one of the two choices for each question.</span>
        </li>
        <li className="flex gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-forest text-sm font-semibold text-cream">2</span>
          <span className="pt-1">Add your name and phone number.</span>
        </li>
        <li className="flex gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-forest text-sm font-semibold text-cream">3</span>
          <span className="pt-1">{chatReady ? "Open WhatsApp and send the message." : "Copy the booking message. The WhatsApp line is not connected yet."}</span>
        </li>
        <li className="flex gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-forest text-sm font-semibold text-cream">4</span>
          <span className="pt-1">Wait for our reply. Pay only after we confirm the room is free.</span>
        </li>
      </ol>
      <p className="mt-4 max-w-2xl rounded-2xl bg-sand px-4 py-3 text-sm">
        These house rules are a draft. Have a Nigerian lawyer, and the state and local offices that license the real premises, confirm them before you take payment.
      </p>
      <p className="mt-4 max-w-2xl text-muted">{site.pricingNote}</p>
      <section className="mt-10 max-w-3xl" aria-labelledby="faq-title">
        <h2 id="faq-title" className="font-display text-h2 font-medium">
          Short answers
        </h2>
        <div className="mt-6 space-y-3">
          {faqs.map((faq, index) => (
            <Fold key={faq.q} title={faq.q} open={index === 0}>
              {faq.a}
            </Fold>
          ))}
        </div>
      </section>
      <section className="mt-10 max-w-3xl" aria-labelledby="rules-title">
        <h2 id="rules-title" className="font-display text-h2 font-medium">
          House rules
        </h2>
        <div className="mt-6 space-y-3">
          {blocks.map((block) => (
            <Fold key={block.title} title={block.title}>
              {block.body}
            </Fold>
          ))}
        </div>
      </section>
      <div className="mt-10">
        <Link href="/#book" className="btn-motion inline-flex min-h-12 items-center justify-center rounded-full bg-ink px-5 text-sm font-semibold uppercase tracking-[0.14em] text-paper">
          Book a room
        </Link>
      </div>
    </Container>
    </PageTransition>
  )
}
