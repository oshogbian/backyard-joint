import type { Metadata } from "next"
import { HomePage } from "@/components/home/home-page"
import { site } from "@/config/site"
import { PageTransition } from "@/components/motion/page-transition"

export const metadata: Metadata = {
  title: { absolute: `${site.fullName} — ${site.tagline}` },
  description: site.description,
  alternates: { canonical: "/" },
}

export default function Page() {
  return (
    <PageTransition>
      <HomePage />
    </PageTransition>
  )
}
