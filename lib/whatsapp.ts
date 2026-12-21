import { site } from "@/config/site"
import { isPublishable } from "@/lib/hours"

/** Digits for wa.me. The X placeholder is preserved so the link shape stays obvious. */
export function whatsappNumber(): string {
  const raw = site.contact.whatsapp.trim()
  if (/x/i.test(raw)) return raw.replace(/[^\dX]/gi, "").replace(/x/g, "X")
  return raw.replace(/\D/g, "")
}

/** True only when the configured WhatsApp line is a real digit string. */
export function whatsappReady(): boolean {
  const raw = site.contact.whatsapp.trim()
  return !/x/i.test(raw) && /^\d{10,15}$/.test(raw.replace(/\D/g, ""))
}

/** True only when guests can dial the public phone line. */
export function phoneReady(): boolean {
  return isPublishable(site.contact.phoneDisplay) && isPublishable(site.contact.phoneTel) && !/x/i.test(site.contact.phoneTel)
}

export function whatsappHref(message: string): string {
  return `https://wa.me/${whatsappNumber()}?text=${encodeURIComponent(message)}`
}

export function isSafeMapEmbed(url: string): boolean {
  try {
    const parsed = new URL(url)
    const host = parsed.hostname
    const allowed = host === "www.google.com" || host === "maps.google.com" || host.endsWith(".google.com")
    return parsed.protocol === "https:" && allowed && parsed.pathname.includes("/maps")
  } catch {
    return false
  }
}
