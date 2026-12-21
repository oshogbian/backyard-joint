import { getMenuItem } from "@/lib/data"
import { addHours, formatWhen, todayISO } from "@/lib/format"
import type { DurationHours, Fulfillment, Room } from "@/lib/types"
import { formatNgPhone, isValidNgPhone } from "@/lib/validation"

export type FieldErrors = Record<string, string>

const DURATIONS: DurationHours[] = [3, 6, 24]

export type BookingDraft = {
  roomSlug: string
  date: string
  start: string
  duration: string
  guests: string
  soupId: string
  soupQty: string
  name: string
  phone: string
  notes: string
  rules: boolean
}

export function durationHours(value: string): DurationHours | null {
  const hours = Number(value)
  return DURATIONS.find((item) => item === hours) ?? null
}

function startStamp(date: string, time: string): Date | null {
  const end = addHours(date, time, 0)
  if (!end) return null
  const [year, month, day] = end.date.split("-").map(Number)
  const [hour, minute] = end.time.split(":").map(Number)
  if (!year || !month || !day || hour === undefined || minute === undefined) return null
  return new Date(year, month - 1, day, hour, minute)
}

export function validateBooking(draft: BookingDraft, room: Room | undefined, now?: Date): FieldErrors {
  const errors: FieldErrors = {}
  if (!room) errors.room = "Tap the room you want."
  if (draft.name.trim().length < 2) errors.name = "Type your name."
  if (!isValidNgPhone(draft.phone)) errors.phone = "Type your phone number, like 0803 123 4567."

  const hours = durationHours(draft.duration)
  if (!hours) errors.duration = "Tap 3 hours, 6 hours, or 24 hours."
  if (!/^(\d{2}):(\d{2})$/.test(draft.start)) errors.start = "Tap the time you will arrive."
  if (!draft.date) errors.date = "Tap the day you want the room."
  else if (hours && draft.start && !addHours(draft.date, draft.start, hours)) errors.date = "That day or time does not look right. Choose again."
  else if (now && draft.date < todayISO(now)) errors.date = "That day has already passed. Choose today or a later day."
  else if (now && draft.date === todayISO(now)) {
    const start = startStamp(draft.date, draft.start)
    if (start && start.getTime() < now.getTime()) errors.start = "That time has already passed. Choose a later time."
  }

  const guests = Number(draft.guests)
  if (!Number.isInteger(guests) || guests < 1) errors.guests = "Tap 1 adult or 2 adults."
  else if (room && guests > room.capacity) errors.guests = `This room is for ${room.capacity} adult${room.capacity === 1 ? "" : "s"}.`

  const soupQty = Number(draft.soupQty || "0")
  if (draft.soupId) {
    const soup = getMenuItem(draft.soupId)
    if (!soup || soup.category !== "pepper-soup") errors.soup = "Choose a pepper soup from the list, or leave it off."
    else if (!Number.isInteger(soupQty) || soupQty < 1 || soupQty > 6) errors.soup = "Choose 1 to 6 bowls."
  }

  if (!draft.rules) errors.rules = "Tap Yes, I agree. You must be 18 or older and accept the house rules."
  if (draft.notes.trim().length > 400) errors.notes = "Keep the note under 400 characters."
  return errors
}

export function bookingQuote(draft: BookingDraft, room: Room | undefined) {
  const hours = durationHours(draft.duration)
  if (!room || !hours) return null
  const end = draft.date ? addHours(draft.date, draft.start, hours) : null
  if (draft.date && !end) return null
  const soup = draft.soupId ? getMenuItem(draft.soupId) : undefined
  const parsedQty = Number(draft.soupQty || "1")
  const soupQty = soup && soup.category === "pepper-soup" && Number.isInteger(parsedQty) && parsedQty > 0 ? parsedQty : 0
  const foodTotal = soup && soupQty > 0 ? soup.price * soupQty : 0
  const roomTotal = room.rates[hours]
  return {
    hours,
    startLabel: end ? formatWhen(draft.date, draft.start) : "",
    endLabel: end ? formatWhen(end.date, end.time) : "",
    roomTotal,
    extensionPerHour: room.extensionPerHour,
    soupName: soup && soupQty > 0 ? soup.name : "",
    soupQty,
    foodTotal,
    total: roomTotal + foodTotal,
    phone: formatNgPhone(draft.phone) ?? draft.phone.trim(),
  }
}

export type OrderDraft = {
  name: string
  phone: string
  notes: string
  fulfillment: Fulfillment
  roomNumber: string
  location: string
}

export function validateOrder(draft: OrderDraft, itemCount: number): FieldErrors {
  const errors: FieldErrors = {}
  if (itemCount < 1) errors.cart = "Add something from the menu first."
  if (draft.name.trim().length < 2) errors.name = "Add your name."
  if (!isValidNgPhone(draft.phone)) errors.phone = "Enter a Nigerian phone number, like 0803 123 4567."
  if (draft.fulfillment === "room" && draft.roomNumber.trim().length < 1) {
    errors.roomNumber = "Tell us the room number."
  }
  if (draft.fulfillment === "takeaway" && draft.location.trim().length < 3) {
    errors.location = "Say when you will pick it up."
  }
  if (draft.notes.trim().length > 400) errors.notes = "Keep the note under 400 characters."
  return errors
}

export type ContactDraft = {
  name: string
  phone: string
  message: string
}

export function validateContact(draft: ContactDraft): FieldErrors {
  const errors: FieldErrors = {}
  if (draft.name.trim().length < 2) errors.name = "Add your name."
  if (!isValidNgPhone(draft.phone)) errors.phone = "Enter a Nigerian phone number, like 0803 123 4567."
  if (draft.message.trim().length < 4) errors.message = "Write a short message."
  if (draft.message.trim().length > 500) errors.message = "Keep the message under 500 characters."
  return errors
}
