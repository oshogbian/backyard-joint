import type { MetadataRoute } from "next"
import { publicSiteUrl, siteIsIndexable } from "@/lib/site-url"

export default function robots(): MetadataRoute.Robots {
  const origin = publicSiteUrl()
  if (!siteIsIndexable()) {
    return {
      rules: { userAgent: "*", disallow: "/" },
      sitemap: `${origin}/sitemap.xml`,
      host: origin,
    }
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${origin}/sitemap.xml`,
    host: origin,
  }
}
