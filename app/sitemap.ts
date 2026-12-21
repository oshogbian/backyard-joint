import type { MetadataRoute } from "next"
import { listRooms } from "@/lib/data"
import { publicSiteUrl } from "@/lib/site-url"

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = publicSiteUrl()
  const paths = ["", "/rooms", "/menu", "/location", "/about", "/policies", ...listRooms().map((room) => `/rooms/${room.slug}`)]
  return paths.map((path) => ({
    url: `${origin}${path || "/"}`,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path.startsWith("/rooms/") ? 0.7 : 0.8,
  }))
}
