import type { Metadata, Viewport } from "next"
import { DM_Sans, Fraunces } from "next/font/google"
import { Suspense } from "react"
import { CartDrawer } from "@/components/cart/cart"
import { MotionRoot } from "@/components/motion-root"
import { TouchPress } from "@/components/touch-press"
import { Footer } from "@/components/layout/footer"
import { Header } from "@/components/layout/header"
import { MobileDock } from "@/components/layout/mobile-dock"
import { site } from "@/config/site"
import { businessJsonLd } from "@/lib/seo"
import { publicSiteUrl, siteIsIndexable } from "@/lib/site-url"
import "./globals.css"

const display = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
  weight: ["500", "600", "700"],
})

const sans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm",
  weight: ["400", "500", "600", "700"],
})

export const metadata: Metadata = {
  metadataBase: new URL(publicSiteUrl()),
  robots: siteIsIndexable() ? { index: true, follow: true } : { index: false, follow: false },
  title: {
    default: `${site.fullName} — ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: site.fullName,
    title: site.fullName,
    description: site.description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${site.fullName} — ${site.tagline}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.fullName,
    description: site.description,
    images: ["/og.png"],
  },
}

export const viewport: Viewport = {
  themeColor: "#F8F1E6",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
}

export const ensureStatic = "navigation"

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = businessJsonLd()
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} h-full`}>
      <body className="min-h-full bg-paper font-sans text-ink antialiased">
        <MotionRoot>
          <TouchPress />
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-cream focus:px-4 focus:py-2 focus:text-ink"
          >
            Skip to content
          </a>
          <Suspense fallback={<div className="h-16 border-b border-ink/10 bg-paper" />}>
            <Header />
          </Suspense>
          <main id="main" tabIndex={-1} className="pb-36 outline-none md:pb-0">
            {children}
          </main>
          <Footer />
          <MobileDock />
          <CartDrawer />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        </MotionRoot>
      </body>
    </html>
  )
}
