import { site } from "@/config/site"
import { formatNaira } from "@/lib/format"
import type { Fulfillment } from "@/lib/types"

export function buildBookingMessage(input: {
  roomName: string
  startLabel: string
  endLabel: string
  hours: number
  guests: number
  roomTotal: number
  soupName: string
  soupQty: number
  foodTotal: number
  total: number
  name: string
  phone: string
  notes: string
}): string {
  const notes = input.notes.trim() || "None"
  const food =
    input.soupQty > 0 ? `${input.soupQty}× ${input.soupName} — ${formatNaira(input.foodTotal)}` : "None"
  return [
    `Hello ${site.name}. Please confirm this stay. The room is not held, and nothing is paid, until you reply.`,
    `Room: ${input.roomName}`,
    `Starts: ${input.startLabel}`,
    `Duration: ${input.hours} hours`,
    `Ends: ${input.endLabel}`,
    `Adults: ${input.guests}`,
    `Room (sample rate): ${formatNaira(input.roomTotal)}`,
    `Pepper soup: ${food}`,
    `Total before any tax: ${formatNaira(input.total)}`,
    `Name: ${input.name.trim()}`,
    `Phone: ${input.phone}`,
    `House rules accepted: yes`,
    `Notes: ${notes}`,
  ].join("\n")
}

export function fulfillmentLabel(input: {
  fulfillment: Fulfillment
  roomNumber: string
  location: string
}): string {
  if (input.fulfillment === "dine-in") return "Dine-in at the restaurant"
  if (input.fulfillment === "room") return `Room service | Room: ${input.roomNumber.trim()}`
  return `Takeaway | Pickup: ${input.location.trim()}`
}

export function buildOrderMessage(input: {
  lines: { name: string; qty: number; lineTotal: number }[]
  total: number
  where: string
  name: string
  phone: string
  notes: string
}): string {
  const items = input.lines.map((line) => `${line.qty}× ${line.name} — ${formatNaira(line.lineTotal)}`).join("\n")
  const notes = input.notes.trim() || "None"
  return [
    `Hello ${site.name}! I'd like to order:`,
    items,
    `Sample total: ${formatNaira(input.total)}`,
    `Where: ${input.where}`,
    `Name: ${input.name.trim()}`,
    `Phone: ${input.phone}`,
    `Notes: ${notes}`,
  ].join("\n")
}

export function chatMessage(): string {
  return `Hello ${site.name}! I'd like to chat.`
}

export function enquiryMessage(topic: string): string {
  return `Hello ${site.name}! I'd like to ask about: ${topic}`
}

export function directionsMessage(): string {
  return `Hello ${site.name}. Please send directions, and say which door to use.`
}

export function contactMessage(input: { name: string; phone: string; message: string }): string {
  return [
    `Hello ${site.name}!`,
    `Name: ${input.name.trim()}`,
    `Phone: ${input.phone}`,
    `Message: ${input.message.trim()}`,
  ].join("\n")
}
