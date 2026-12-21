import type { Metadata } from "next"
import { site } from "@/config/site"
import { addressLines } from "@/lib/hours"
import { publicSiteUrl, publishedSocials } from "@/lib/site-url"

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string
  description: string
  path: string
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.fullName,
      locale: "en_NG",
      type: "website",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: `${site.fullName} — ${site.tagline}` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og.png"],
    },
  }
}

export function businessJsonLd() {
  const { address } = site.contact
  const placeholder = address.street.startsWith("[")
  const postal = placeholder
    ? { "@type": "PostalAddress", addressCountry: "NG" }
    : {
        "@type": "PostalAddress",
        streetAddress: address.street,
        addressLocality: address.city,
        addressRegion: address.state,
        addressCountry: "NG",
      }
  const hours = site.hours.map((day) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: day.day,
    opens: day.opens,
    closes: day.closes === "00:00" ? "23:59" : day.closes,
  }))
  const origin = publicSiteUrl()
  const sameAs = publishedSocials().map((item) => item.href)
  const base = {
    name: site.fullName,
    url: origin,
    image: `${origin}/og.png`,
    ...(site.contact.phoneDisplay.includes("X") ? {} : { telephone: site.contact.phoneDisplay }),
    ...(site.contact.email.endsWith(".example") ? {} : { email: site.contact.email }),
    address: postal,
    openingHoursSpecification: hours,
    sameAs,
    currenciesAccepted: "NGN",
    priceRange: "₦₦",
  }
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LodgingBusiness",
        ...base,
        description: site.description,
        amenityFeature: [
          { "@type": "LocationFeatureSpecification", name: "Air conditioning", value: true },
          { "@type": "LocationFeatureSpecification", name: "Wi-Fi", value: true },
          { "@type": "LocationFeatureSpecification", name: "Ensuite bathroom", value: true },
        ],
      },
      {
        "@type": "Restaurant",
        ...base,
        servesCuisine: ["Nigerian", "Pepper soup"],
        menu: `${origin}/menu`,
        description: `${site.name} serves pepper soup. Beer is sold separately to adults.`,
      },
    ],
  }
}

export function addressSummary(): string {
  return addressLines().join(", ")
}
