import { site } from "@/config/site"
import { whatsappReady } from "@/lib/whatsapp"

function withProtocol(value: string): string {
  const trimmed = value.trim().replace(/\/$/, "")
  if (!trimmed) return site.url.replace(/\/$/, "")
  if (/^https?:\/\//.test(trimmed)) return trimmed
  return `https://${trimmed}`
}

/** Live origin for canonical URLs, the sitemap, and the share card. */
export function publicSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL
  if (explicit) return withProtocol(explicit)
  const production = process.env.VERCEL_PROJECT_PRODUCTION_URL
  if (production) return withProtocol(production)
  const preview = process.env.VERCEL_URL
  if (preview) return withProtocol(preview)
  return site.url.replace(/\/$/, "")
}

/** Search engines should wait until the domain, address, and WhatsApp line are real. */
export function siteIsIndexable(): boolean {
  const url = publicSiteUrl()
  if (url.includes("example") || url.includes("localhost") || url.includes("tmp.now")) return false
  if (!whatsappReady()) return false
  if (site.contact.address.street.startsWith("[")) return false
  return true
}

export function publishedSocials() {
  return site.contact.socialsLive ? site.contact.socials : []
}
