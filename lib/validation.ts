/** Nigerian mobile numbers, local or +234 / 234. Landlines are rejected because the thread is WhatsApp. */
export function normalizeNgPhone(input: string): string | null {
  const compact = input.replace(/[^\d+]/g, "")
  let digits = compact.startsWith("+") ? compact.slice(1) : compact
  if (digits.startsWith("234")) digits = `0${digits.slice(3)}`
  if (!/^0[7-9]\d{9}$/.test(digits)) return null
  return digits
}

export function isValidNgPhone(input: string): boolean {
  return normalizeNgPhone(input) !== null
}

export function formatNgPhone(input: string): string | null {
  const local = normalizeNgPhone(input)
  if (!local) return null
  return `${local.slice(0, 4)} ${local.slice(4, 7)} ${local.slice(7)}`
}
