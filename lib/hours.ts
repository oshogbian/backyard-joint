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

const WEEK = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]

function minutesOf(value: string): number {
  const [hour, minute] = value.split(":").map(Number)
  return hour * 60 + minute
}

export type OpenStatus = { open: boolean; label: string }

/** `now` must carry Lagos wall-clock fields, as `lagosNow()` returns. */
export function openStatus(now: Date, days: readonly DayHours[] = site.hours): OpenStatus | null {
  const today = days.find((day) => day.day === WEEK[now.getDay()])
  if (!today) return null
  const minute = now.getHours() * 60 + now.getMinutes()
  const opens = minutesOf(today.opens)
  const closes = today.closes === "00:00" ? 24 * 60 : minutesOf(today.closes)
  if (minute >= opens && minute < closes) return { open: true, label: `Open now · closes ${formatClock(today.closes)}` }
  if (minute < opens) return { open: false, label: `Closed now · opens ${formatClock(today.opens)} today` }
  const next = days.find((day) => day.day === WEEK[(now.getDay() + 1) % 7])
  return { open: false, label: next ? `Closed now · opens ${formatClock(next.opens)} tomorrow` : "Closed now" }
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
