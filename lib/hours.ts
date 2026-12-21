import { site, type DayHours } from "@/config/site"
import { formatClock12 } from "@/lib/format"

export function formatClock(value: string): string {
  if (value === "00:00") return "12:00 AM"
  return formatClock12(value)
}

export function groupedHours(days: readonly DayHours[] = site.hours): { label: string; time: string }[] {
  const groups: { start: string; end: string; time: string }[] = []
  for (const day of days) {
    const time = `${formatClock(day.opens)}–${formatClock(day.closes)}`
    const last = groups.at(-1)
    if (last && last.time === time) last.end = day.day
    else groups.push({ start: day.day, end: day.day, time })
  }
  return groups.map((group) => ({
    label: group.start === group.end ? group.start : `${group.start.slice(0, 3)}–${group.end.slice(0, 3)}`,
    time: group.time,
  }))
}

export function addressLines(): string[] {
  const { street, area, city, state, country } = site.contact.address
  return [street, area, `${city}, ${state}`, country]
}

/** Lines that are safe to print. Bracketed settings stay in the config until they are real. */
export function publicAddressLines(): string[] {
  if (site.contact.address.street.startsWith("[")) return []
  return addressLines()
}

export function isPublishable(value: string): boolean {
  return value.length > 0 && !value.startsWith("[") && !value.includes("XXXX")
}
