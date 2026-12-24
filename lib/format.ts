const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

export function formatNaira(amount: number): string {
  const rounded = Math.round(amount)
  return `₦${rounded.toLocaleString("en-NG")}`
}

export function formatPrice(item: { price: number; priceLow?: number; priceHigh?: number }): string {
  if (item.priceLow && item.priceHigh && item.priceLow !== item.priceHigh) {
    return `${formatNaira(item.priceLow)}–${formatNaira(item.priceHigh)}`
  }
  return formatNaira(item.price)
}

export function parseISODate(iso: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso)
  if (!match) return null
  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  const date = new Date(year, month - 1, day)
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null
  return date
}

export function formatStayDate(iso: string): string {
  const date = parseISODate(iso)
  if (!date) return iso
  return `${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`
}

/** Whole nights. Negative when check-out is before check-in. Null when a date is invalid. */
export function nightsBetween(checkIn: string, checkOut: string): number | null {
  const start = parseISODate(checkIn)
  const end = parseISODate(checkOut)
  if (!start || !end) return null
  return Math.round((end.getTime() - start.getTime()) / 86_400_000)
}

export function addHours(dateISO: string, time: string, hours: number): { date: string; time: string } | null {
  const parsed = parseISODate(dateISO)
  const match = /^(\d{2}):(\d{2})$/.exec(time)
  if (!parsed || !match) return null
  const hour = Number(match[1])
  const minute = Number(match[2])
  if (hour > 23 || minute > 59) return null
  const start = new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate(), hour, minute)
  const end = new Date(start.getTime() + hours * 3_600_000)
  const month = String(end.getMonth() + 1).padStart(2, "0")
  const day = String(end.getDate()).padStart(2, "0")
  return {
    date: `${end.getFullYear()}-${month}-${day}`,
    time: `${String(end.getHours()).padStart(2, "0")}:${String(end.getMinutes()).padStart(2, "0")}`,
  }
}

/** Show a 24-hour clock value as a 12-hour time, such as 8:00 AM or 2:00 PM. */
export function formatClock12(value: string): string {
  const match = /^(\d{1,2}):(\d{2})$/.exec(value.trim())
  if (!match) return value
  const hour = Number(match[1])
  const minute = match[2]
  if (hour > 23 || Number(minute) > 59) return value
  const suffix = hour >= 12 ? "PM" : "AM"
  const hour12 = hour % 12 === 0 ? 12 : hour % 12
  return `${hour12}:${minute} ${suffix}`
}

export function formatWhen(dateISO: string, time: string): string {
  return `${formatStayDate(dateISO)}, ${formatClock12(time)}`
}

const LAGOS_PARTS = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Lagos",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
})

/**
 * The wall clock in Lagos, as a Date whose local fields read Lagos time.
 * Booking days and start times compare local fields, so a guest whose phone is set to another zone still sees Lagos hours.
 */
export function lagosNow(at: Date = new Date()): Date {
  const part = (type: Intl.DateTimeFormatPartTypes) => Number(LAGOS_PARTS.formatToParts(at).find((item) => item.type === type)?.value ?? 0)
  return new Date(part("year"), part("month") - 1, part("day"), part("hour"), part("minute"), part("second"))
}

export function todayISO(now: Date): string {
  const month = String(now.getMonth() + 1).padStart(2, "0")
  const day = String(now.getDate()).padStart(2, "0")
  return `${now.getFullYear()}-${month}-${day}`
}
