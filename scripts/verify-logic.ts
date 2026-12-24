import assert from "node:assert/strict"
import { getMenuItem, getRoomBySlug } from "../lib/data"
import { formatClock12, formatNaira, lagosNow, nightsBetween, parseISODate } from "../lib/format"
import { openStatus } from "../lib/hours"
import { bookingQuote, validateBooking, validateOrder } from "../lib/forms"
import { buildBookingMessage, buildOrderMessage } from "../lib/messages"
import { formatNgPhone, isValidNgPhone, normalizeNgPhone } from "../lib/validation"
import { whatsappHref, whatsappReady } from "../lib/whatsapp"
import { siteIsIndexable } from "../lib/site-url"

const room = getRoomBySlug("private-double")
assert.ok(room, "sample room exists")

assert.equal(formatNaira(45_000), "₦45,000")
assert.equal(formatNaira(room.rates[6]), "₦28,000")
assert.equal(nightsBetween("2026-12-20", "2026-12-23"), 3)
assert.equal(nightsBetween("2026-12-23", "2026-12-20"), -3)
assert.equal(nightsBetween("2026-02-31", "2026-03-02"), null)
assert.equal(parseISODate("2026-12-20")?.getDate(), 20)
assert.equal(formatClock12("08:00"), "8:00 AM")
assert.equal(formatClock12("12:00"), "12:00 PM")
assert.equal(formatClock12("00:00"), "12:00 AM")
assert.equal(formatClock12("14:00"), "2:00 PM")
assert.equal(formatClock12("23:00"), "11:00 PM")

const lagos = lagosNow(new Date(Date.UTC(2026, 11, 24, 23, 30)))
assert.equal(lagos.getDate(), 25, "23:30 UTC is already the next day in Lagos")
assert.equal(lagos.getHours(), 0)
assert.equal(openStatus(new Date(2026, 11, 24, 9, 0))?.label, "Open now · closes 10:00 PM")
assert.equal(openStatus(new Date(2026, 11, 24, 7, 0))?.label, "Closed now · opens 8:00 AM today")
assert.equal(openStatus(new Date(2026, 11, 24, 22, 30))?.label, "Closed now · opens 8:00 AM tomorrow")
assert.equal(openStatus(new Date(2026, 11, 25, 22, 30))?.open, true, "Friday runs to 11:00 PM")

for (const sample of ["08031234567", "0803 123 4567", "+234 803 123 4567", "2348031234567", "+2348031234567"]) {
  assert.equal(normalizeNgPhone(sample), "08031234567", sample)
  assert.equal(isValidNgPhone(sample), true, sample)
}
assert.equal(formatNgPhone("+234 803 123 4567"), "0803 123 4567")
assert.equal(isValidNgPhone("0701234567"), false)
assert.equal(isValidNgPhone("01234567890"), false)
assert.equal(isValidNgPhone("hello"), false)

const now = new Date(2026, 11, 1)
const draft = {
  roomSlug: room.slug,
  date: "2026-12-20",
  start: "14:00",
  duration: "6",
  guests: "2",
  soupId: "goat-pepper-soup",
  soupQty: "1",
  name: "Adaeze Okonkwo",
  phone: "+234 803 123 4567",
  notes: "Mild pepper",
  rules: true,
}
assert.deepEqual(validateBooking(draft, room, now), {})
const quote = bookingQuote(draft, room)
assert.ok(quote)
assert.equal(quote.hours, 6)
assert.equal(quote.roomTotal, 28_000)
assert.equal(quote.foodTotal, 4_500)
assert.equal(quote.total, 32_500)
assert.equal(formatNaira(quote.total), "₦32,500")
assert.match(quote.startLabel, /2:00 PM/)
assert.match(quote.endLabel, /8:00 PM/)
const undated = bookingQuote({ ...draft, date: "" }, room)
assert.ok(undated)
assert.equal(undated.total, 32_500)
assert.equal(undated.endLabel, "")

const booking = buildBookingMessage({
  roomName: room.name,
  startLabel: quote.startLabel,
  endLabel: quote.endLabel,
  hours: quote.hours,
  guests: 2,
  roomTotal: quote.roomTotal,
  soupName: quote.soupName,
  soupQty: quote.soupQty,
  foodTotal: quote.foodTotal,
  total: quote.total,
  name: draft.name,
  phone: quote.phone,
  notes: draft.notes,
})
const bookingUrl = whatsappHref(booking)
const bookingText = new URL(bookingUrl).searchParams.get("text")
assert.equal(bookingText, booking)
assert.equal(whatsappReady(), false)
assert.equal(siteIsIndexable(), false)
assert.match(bookingUrl, /^https:\/\/wa\.me\/234XXXXXXXXXX\?text=/)
assert.match(booking, /Room: Private Double/)
assert.match(booking, /Duration: 6 hours/)
assert.match(booking, /Adults: 2/)
assert.match(booking, /Total before any tax: ₦32,500/)
assert.match(booking, /Phone: 0803 123 4567/)
assert.match(booking, /House rules accepted: yes/)
assert.doesNotMatch(booking, /beer/i)

const past = validateBooking({ ...draft, date: "2026-11-01" }, room, now)
assert.ok(past.date)
const tooMany = validateBooking({ ...draft, guests: "4" }, room, now)
assert.match(tooMany.guests ?? "", /2 adults/)
const beer = validateBooking({ ...draft, soupId: "star-lager" }, room, now)
assert.ok(beer.soup)
const noRules = validateBooking({ ...draft, rules: false }, room, now)
assert.ok(noRules.rules)
const badPhone = validateBooking({ ...draft, phone: "12345" }, room, now)
assert.ok(badPhone.phone)

const soup = getMenuItem("goat-pepper-soup")
const water = getMenuItem("water")
assert.ok(soup && water)
assert.equal(water.price, 500)
assert.equal(water.priceLow, 300)
assert.equal(water.name, "Bottled water")
const lines = [
  { name: soup.name, qty: 2, lineTotal: soup.price * 2 },
  { name: water.name, qty: 1, lineTotal: water.price },
]
const orderTotal = lines.reduce((sum, line) => sum + line.lineTotal, 0)
assert.equal(orderTotal, 9_500)
const order = buildOrderMessage({
  lines,
  total: orderTotal,
  where: "Room service | Room: 4",
  name: "Tunde Bello",
  phone: "0803 123 4567",
  notes: "Mild",
})
const orderUrl = whatsappHref(order)
assert.equal(new URL(orderUrl).searchParams.get("text"), order)
assert.match(order, /2× Goat pepper soup — ₦9,000/)
assert.match(order, /1× Bottled water — ₦500/)
assert.match(order, /Sample total: ₦9,500/)
assert.match(order, /Where: Room service \| Room: 4/)

assert.ok(validateOrder({ name: "", phone: "", notes: "", fulfillment: "dine-in", roomNumber: "", location: "" }, 0).cart)
assert.ok(
  validateOrder(
    { name: "Tunde Bello", phone: "08031234567", notes: "", fulfillment: "room", roomNumber: "", location: "" },
    1,
  ).roomNumber,
)
assert.ok(
  validateOrder(
    { name: "Tunde Bello", phone: "08031234567", notes: "", fulfillment: "takeaway", roomNumber: "", location: "no" },
    1,
  ).location,
)
assert.deepEqual(
  validateOrder(
    { name: "Tunde Bello", phone: "08031234567", notes: "", fulfillment: "dine-in", roomNumber: "", location: "" },
    2,
  ),
  {},
)

console.log("\n--- booking message ---\n" + booking)
console.log("\n--- order message ---\n" + order)
console.log("\nverify-logic: ok")
