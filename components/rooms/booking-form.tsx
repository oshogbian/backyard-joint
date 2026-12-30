"use client"

import Image from "next/image"
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react"
import { createPortal } from "react-dom"
import { AnimatePresence, motion, type Variants } from "motion/react"
import { CountNaira } from "@/components/motion/count-naira"
import { useCart } from "@/components/cart/cart"
import { site } from "@/config/site"
import { listSoups } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { fieldClass, Field } from "@/components/ui/field"
import { bookingQuote, durationHours, validateBooking, type BookingDraft, type FieldErrors } from "@/lib/forms"
import { formatClock12, formatNaira, formatStayDate, lagosNow, parseISODate, todayISO } from "@/lib/format"
import { buildBookingMessage, enquiryMessage } from "@/lib/messages"
import { isValidNgPhone } from "@/lib/validation"
import { CopyMessage } from "@/components/ui/copy-message"
import { ChoiceIcon, type ChoiceIconName } from "@/components/ui/choice-icon"
import { menuPhoto, roomPhoto } from "@/lib/photos"
import { whatsappHref, whatsappReady } from "@/lib/whatsapp"
import type { DurationHours, MenuItem, Room } from "@/lib/types"

type Ask =
  | { id: "day" }
  | { id: "tomorrow" }
  | { id: "dates"; dates: string[] }
  | { id: "time"; times: string[]; soonest?: boolean }
  | { id: "length" }
  | { id: "longer" }
  | { id: "adults" }
  | { id: "room-one" }
  | { id: "doubles" }
  | { id: "soup" }
  | { id: "soup-group" }
  | { id: "soup-pick"; ids: [string, string] }
  | { id: "bowls"; count: number }
  | { id: "details" }

type Frame = { ask: Ask; draft: BookingDraft }

const sections = ["Day", "Time", "Hours", "Room", "Food", "Details"] as const
type Section = (typeof sections)[number]

const stepSlide: Variants = {
  enter: (direction: number) => ({ x: direction * 48, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  leave: (direction: number) => ({ x: direction * -48, opacity: 0, pointerEvents: "none", transition: { duration: 0.18 } }),
}

function sectionOf(ask: Ask): Section {
  if (ask.id === "day" || ask.id === "tomorrow" || ask.id === "dates") return "Day"
  if (ask.id === "time") return "Time"
  if (ask.id === "length" || ask.id === "longer") return "Hours"
  if (ask.id === "adults" || ask.id === "room-one" || ask.id === "doubles") return "Room"
  if (ask.id === "details") return "Details"
  return "Food"
}

const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
const sendClass =
  "inline-flex min-h-12 w-full items-center justify-center rounded-full bg-ink px-5 text-center text-sm font-semibold uppercase tracking-[0.14em] text-paper"

function addDays(iso: string, days: number): string {
  const date = parseISODate(iso)
  if (!date) return iso
  date.setDate(date.getDate() + days)
  return todayISO(date)
}

function dayButtonLabel(iso: string, today: string): string {
  if (iso === today) return "Today"
  if (iso === addDays(today, 1)) return "Tomorrow"
  const date = parseISODate(iso)
  if (!date) return iso
  return `${weekdays[date.getDay()].slice(0, 3)} ${date.getDate()}`
}

function dayChip(iso: string, today: string): string {
  if (iso === today) return "Today"
  if (iso === addDays(today, 1)) return "Tomorrow"
  const date = parseISODate(iso)
  if (!date) return iso
  return `${weekdays[date.getDay()].slice(0, 3)} ${formatStayDate(iso).split(" ").slice(0, 2).join(" ")}`
}

function partOfDay(time: string): string {
  const hour = Number(time.slice(0, 2))
  if (hour < 12) return "Morning"
  if (hour < 17) return "Afternoon"
  return "Evening"
}

function partsOfDay(times: string[]): string {
  const parts = [...new Set(times.map(partOfDay))]
  return parts.length === 1 ? parts[0] : `${parts[0]} to ${parts.at(-1)?.toLowerCase()}`
}

function startsFor(iso: string, now: Date | null): string[] {
  const date = parseISODate(iso)
  if (!date) return []
  const hours = site.hours.find((row) => row.day === weekdays[date.getDay()])
  if (!hours) return []
  const open = Number(hours.opens.slice(0, 2))
  const close = Number(hours.closes.slice(0, 2))
  const times: string[] = []
  for (let hour = open; hour < close; hour += 1) times.push(`${String(hour).padStart(2, "0")}:00`)
  if (!now || todayISO(now) !== iso) return times
  return times.filter((time) => {
    const hour = Number(time.slice(0, 2))
    return hour > now.getHours() || (hour === now.getHours() && now.getMinutes() === 0)
  })
}

function split<T>(items: T[]): [T[], T[]] {
  const mid = Math.ceil(items.length / 2)
  return [items.slice(0, mid), items.slice(mid)]
}

function rangeTitle(dates: string[], today: string): string {
  if (dates.length === 1) {
    const date = parseISODate(dates[0])
    return date && dates[0] !== today && dates[0] !== addDays(today, 1) ? weekdays[date.getDay()] : dayButtonLabel(dates[0], today)
  }
  return `${dayChip(dates[0], today)} to ${dayChip(dates[dates.length - 1], today)}`
}

function timeTitle(times: string[]): string {
  if (times.length === 1) return formatClock12(times[0])
  return `${formatClock12(times[0])} to ${formatClock12(times[times.length - 1])}`
}

function askTitle(ask: Ask): string {
  if (ask.id === "day") return "Which day do you want the room?"
  if (ask.id === "tomorrow") return "Is it tomorrow?"
  if (ask.id === "dates") return "Which day?"
  if (ask.id === "time") return "When will you arrive?"
  if (ask.id === "length" || ask.id === "longer") return "How long do you want the room?"
  if (ask.id === "adults") return "How many adults?"
  if (ask.id === "room-one" || ask.id === "doubles") return "Which room?"
  if (ask.id === "soup") return "Do you want pepper soup?"
  if (ask.id === "soup-group" || ask.id === "soup-pick") return "Which pepper soup?"
  if (ask.id === "bowls") return "How many bowls?"
  return "Your name and phone"
}

function laterDates(today: string): string[] {
  return Array.from({ length: 8 }, (_, index) => addDays(today, index + 2))
}

export function BookingForm({ rooms, defaultSlug }: { rooms: readonly Room[]; defaultSlug?: string }) {
  const soups = listSoups()
  const preset = defaultSlug ? rooms.find((room) => room.slug === defaultSlug) : undefined
  const blank: BookingDraft = {
    roomSlug: preset?.slug ?? "",
    date: "",
    start: "",
    duration: "",
    guests: preset?.capacity === 1 ? "1" : "",
    soupId: "",
    soupQty: "1",
    name: "",
    phone: "",
    notes: "",
    rules: false,
  }
  const [stack, setStack] = useState<Frame[]>([{ ask: { id: "day" }, draft: blank }])
  const [direction, setDirection] = useState(1)
  const [submitted, setSubmitted] = useState(false)
  const [phoneTouched, setPhoneTouched] = useState(false)
  const [clockErrors, setClockErrors] = useState<FieldErrors>({})
  const [readyUrl, setReadyUrl] = useState("")
  const [readyMessage, setReadyMessage] = useState("")
  const [barCopied, setBarCopied] = useState(false)
  const [today, setToday] = useState("")
  const [clock, setClock] = useState<Date | null>(null)
  const [showNote, setShowNote] = useState(false)
  const sendRef = useRef<HTMLAnchorElement>(null)
  const [receiptNode, setReceiptNode] = useState<HTMLElement | null>(null)
  const previousAsk = useRef(1)
  const { count: orderCount } = useCart()

  const frame = stack[stack.length - 1]
  const draft = frame.draft
  const ask = frame.ask
  const room = useMemo(() => rooms.find((item) => item.slug === draft.roomSlug), [rooms, draft.roomSlug])
  const quote = bookingQuote(draft, room)
  const errors = validateBooking(draft, room)
  const visible: FieldErrors = { ...clockErrors }
  if (submitted) Object.assign(visible, errors, clockErrors)
  if (phoneTouched && !submitted && errors.phone && draft.phone.trim()) visible.phone = errors.phone

  const hours = durationHours(draft.duration)
  const phoneReady = isValidNgPhone(draft.phone)
  const priced = room ? [room] : rooms
  const fromPrice = Math.min(...priced.map((item) => item.rates[hours ?? 3]))
  const onDetails = ask.id === "details"

  useEffect(() => {
    const frameId = requestAnimationFrame(() => {
      const now = lagosNow()
      setToday(todayISO(now))
      setClock(now)
      setReceiptNode(document.getElementById("book-receipt"))
    })
    return () => cancelAnimationFrame(frameId)
  }, [])

  function placeInView(id: string) {
    const node = document.getElementById(id)
    const header = document.querySelector("header")
    if (!node || !header) return
    const gap = header.getBoundingClientRect().bottom + 12
    const top = node.getBoundingClientRect().top + window.scrollY - gap
    window.scrollTo({ top: Math.max(0, top) })
  }

  useEffect(() => {
    if (!readyUrl) return
    const frameId = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        placeInView("book")
      })
    })
    return () => cancelAnimationFrame(frameId)
  }, [readyUrl])

  useEffect(() => {
    if (previousAsk.current === stack.length) return
    previousAsk.current = stack.length
    placeInView("book")
    document.getElementById("book-question")?.focus({ preventScroll: true })
  }, [stack.length])

  function advance(nextAsk: Ask, patch: Partial<BookingDraft>) {
    setDirection(1)
    setStack((current) => {
      const last = current[current.length - 1]
      return [...current, { ask: nextAsk, draft: { ...last.draft, ...patch } }]
    })
    setClockErrors({})
    setReadyUrl("")
    setSubmitted(false)
  }

  function update<K extends keyof BookingDraft>(key: K, value: BookingDraft[K]) {
    setStack((current) => {
      const next = current.slice()
      const last = next[next.length - 1]
      next[next.length - 1] = { ...last, draft: { ...last.draft, [key]: value } }
      return next
    })
    setClockErrors({})
    setReadyUrl("")
  }

  function goBack() {
    setDirection(-1)
    setStack((current) => (current.length > 1 ? current.slice(0, -1) : current))
    setClockErrors({})
    setSubmitted(false)
  }

  function afterDate(iso: string): Ask {
    return { id: "time", times: startsFor(iso, clock), soonest: iso === today }
  }

  function jumpTo(section: Section) {
    const index = stack.findIndex((item) => sectionOf(item.ask) === section)
    if (index < 0 || (index === stack.length - 1 && !readyUrl)) return
    setDirection(-1)
    setStack((current) => current.slice(0, index + 1))
    setClockErrors({})
    setSubmitted(false)
    setReadyUrl("")
    setReadyMessage("")
  }

  function afterLength(next: BookingDraft): Ask {
    const chosen = rooms.find((item) => item.slug === next.roomSlug)
    if (chosen?.capacity === 1) return { id: "soup" }
    if (chosen) return { id: "adults" }
    return { id: "adults" }
  }

  function afterAdults(next: BookingDraft): Ask {
    if (next.roomSlug) return { id: "soup" }
    if (next.guests === "1") return { id: "room-one" }
    return { id: "doubles" }
  }

  function pickDate(iso: string) {
    advance(afterDate(iso), { date: iso, start: "" })
  }

  function pickDates(dates: string[]) {
    if (dates.length === 1) {
      pickDate(dates[0])
      return
    }
    advance({ id: "dates", dates }, {})
  }

  function pickTimes(times: string[]) {
    if (times.length === 1) {
      advance({ id: "length" }, { start: times[0] })
      return
    }
    advance({ id: "time", times }, {})
  }

  const answers: { section: Section; label: string }[] = []
  if (draft.date && today) answers.push({ section: "Day", label: dayChip(draft.date, today) })
  if (draft.start) answers.push({ section: "Time", label: formatClock12(draft.start) })
  if (draft.duration) answers.push({ section: "Hours", label: `${draft.duration} hours` })
  if (room && sectionOf(ask) !== "Room") answers.push({ section: "Room", label: `${room.name}${draft.guests ? `, ${draft.guests} ${draft.guests === "1" ? "adult" : "adults"}` : ""}` })
  if (ask.id === "details") answers.push({ section: "Food", label: quote?.soupQty ? `${quote.soupQty}× ${quote.soupName}` : "No food" })
  const step = sections.indexOf(sectionOf(ask)) + 1

  function pickDuration(value: DurationHours) {
    const next = { ...draft, duration: String(value) }
    const chosen = rooms.find((item) => item.slug === next.roomSlug)
    advance(afterLength(next), { duration: String(value), guests: chosen?.capacity === 1 ? "1" : next.guests })
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    setSubmitted(true)
    const nowErrors = validateBooking(draft, room, lagosNow())
    setClockErrors(nowErrors)
    const first = (["date", "start", "duration", "room", "guests", "soup", "name", "phone", "notes", "rules"] as const).find((key) => nowErrors[key])
    if (first || !room || !quote?.endLabel) {
      if (first === "date") setStack([{ ask: { id: "day" }, draft }])
      else if (first === "start" && draft.date) setStack((current) => [...current, { ask: { id: "time", times: startsFor(draft.date, lagosNow()) }, draft }])
      else if (first === "duration") setStack((current) => [...current, { ask: { id: "length" }, draft }])
      else if (first === "room" || first === "guests") setStack((current) => [...current, { ask: { id: "adults" }, draft }])
      else if (first === "soup") setStack((current) => [...current, { ask: { id: "soup" }, draft }])
      else if (first) document.getElementById(`book-${first}`)?.focus({ preventScroll: true })
      return
    }
    const message = buildBookingMessage({
      roomName: room.name,
      startLabel: quote.startLabel,
      endLabel: quote.endLabel,
      hours: quote.hours,
      guests: Number(draft.guests),
      roomTotal: quote.roomTotal,
      soupName: quote.soupName,
      soupQty: quote.soupQty,
      foodTotal: quote.foodTotal,
      total: quote.total,
      name: draft.name,
      phone: quote.phone,
      notes: draft.notes,
    })
    setReadyMessage(message)
    setReadyUrl(whatsappHref(message))
  }

  const priceValue = quote && draft.date ? quote.total : room && hours ? room.rates[hours] : null
  const priceLine = priceValue === null ? `From ${formatNaira(fromPrice)}` : formatNaira(priceValue)
  const chosenLine = [
    draft.date ? formatStayDate(draft.date) : null,
    draft.start ? formatClock12(draft.start) : null,
    draft.duration ? `${draft.duration} hours` : null,
    room?.name ?? null,
    draft.guests ? `${draft.guests} ${draft.guests === "1" ? "adult" : "adults"}` : null,
  ]
    .filter(Boolean)
    .join(" · ")

  const receipt = receiptNode
    ? createPortal(
        <Receipt
          rows={[
            { section: "Day", label: "Day", value: draft.date && today ? `${dayChip(draft.date, today)}${draft.date === today || draft.date === addDays(today, 1) ? `, ${formatStayDate(draft.date)}` : ""}` : "" },
            { section: "Time", label: "Arrive", value: draft.start ? `${formatClock12(draft.start)}${quote?.endLabel ? `, leave ${quote.endLabel.split(", ").at(-1)}` : ""}` : "" },
            { section: "Hours", label: "Hours", value: draft.duration ? `${draft.duration} hours` : "" },
            { section: "Room", label: "Room", value: room ? `${room.name}${draft.guests ? `, ${draft.guests} ${draft.guests === "1" ? "adult" : "adults"}` : ""}` : "" },
            { section: "Food", label: "Pepper soup", value: draft.soupId && quote?.soupQty ? `${quote.soupQty}× ${quote.soupName}` : ask.id === "details" ? "None" : "" },
          ]}
          photo={room ? roomPhoto(room.slug).src : undefined}
          total={priceLine}
          onChange={jumpTo}
        />,
        receiptNode,
      )
    : null

  if (readyUrl && quote && room) {
    return (
      <>
        {receipt}
        <motion.div
          id="book"
          className="panel mb-36 rounded-[1.6rem] p-4 sm:p-6 md:mb-0"
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 26 }}
        >
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-ink">Ready to send</p>
        <h2 className="mt-2 font-display text-2xl font-medium leading-tight md:text-3xl">
          {whatsappReady() ? "Tap Open WhatsApp and send this message." : "Copy this booking message."}
        </h2>
        <p className="mt-2 text-base text-muted">Nothing is paid on this page. Pay after we confirm the room.</p>
        <dl className="mt-5 space-y-3 text-base">
          <div>
            <dt className="text-sm text-muted">Day and time</dt>
            <dd className="font-semibold">
              {quote.startLabel} to {quote.endLabel}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Room</dt>
            <dd className="font-semibold">
              {room.name}, {draft.guests} {draft.guests === "1" ? "adult" : "adults"}
            </dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt>{quote.soupQty > 0 ? `${quote.soupQty}× ${quote.soupName}` : "No pepper soup"}</dt>
            <dd>{formatNaira(quote.foodTotal)}</dd>
          </div>
          <div className="flex items-end justify-between gap-3 border-t border-ink/10 pt-3">
            <dt className="font-semibold">Total before any tax</dt>
            <dd data-testid="booking-total" className="font-display text-3xl leading-none">
              {formatNaira(quote.total)}
            </dd>
          </div>
        </dl>
        <p className="mt-3 text-sm text-muted">This is a sample price, not a final quote. Beer is not in this message.</p>
        {whatsappReady() ? (
          <a ref={sendRef} data-testid="booking-wa-link" href={readyUrl} target="_blank" rel="noopener noreferrer" className={`btn-motion ${sendClass} mt-4`}>
            Open WhatsApp
          </a>
        ) : (
          <CopyMessage message={readyMessage} actionId="booking-copy" hideActionOnPhone />
        )}
        <button
          type="button"
          className="mt-3 min-h-12 w-full text-base font-semibold text-forest underline"
          onClick={() => {
            setReadyUrl("")
            setReadyMessage("")
            setBarCopied(false)
          }}
        >
          Change the booking
        </button>
        {whatsappReady() ? null : (
          <div
            className="fixed inset-x-0 z-30 border-t border-ink/15 bg-paper px-3 py-2 md:hidden"
            style={{ bottom: `calc(${orderCount > 0 ? "7rem" : "3.5rem"} + env(safe-area-inset-bottom))` }}
          >
            <button
              type="button"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-ink px-5 text-center text-sm font-semibold uppercase tracking-[0.14em] text-paper"
              onClick={() => {
                void navigator.clipboard.writeText(readyMessage).then(() => setBarCopied(true)).catch(() => setBarCopied(false))
              }}
            >
              {barCopied ? "Copied" : "Copy the message"}
            </button>
          </div>
        )}
      </motion.div>
      </>
    )
  }

  const doubles = rooms.filter((item) => item.capacity > 1)
  const rest = rooms.find((item) => item.capacity === 1)
  const soupPrice = Math.min(...soups.map((item) => item.price))

  return (
    <>
      <form id="book" onSubmit={onSubmit} noValidate className="panel relative overflow-hidden rounded-[1.6rem] p-4 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-semibold text-gold-ink">
            Step {step} of {sections.length}
            <span className="font-normal text-muted"> · {onDetails ? "Almost done" : "Tap one of the two"}</span>
          </p>
          {stack.length > 1 ? (
            <button type="button" onClick={goBack} className="-my-2 inline-flex min-h-11 items-center gap-1 rounded-full px-3 text-sm font-semibold text-forest md:hidden">
              <span aria-hidden="true">←</span> Back
            </button>
          ) : null}
        </div>
        <div className="mt-2 grid grid-cols-6 gap-1" aria-hidden="true">
          {sections.map((name, index) => (
            <span key={name} className="h-1.5 overflow-hidden rounded-full bg-ink/10">
              <motion.span
                className="block h-full origin-left rounded-full bg-forest"
                initial={false}
                animate={{ scaleX: index < step ? 1 : 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 30, delay: index < step ? 0.06 : 0 }}
              />
            </span>
          ))}
        </div>
        <h2 id="book-question" tabIndex={-1} className="mt-1 font-display text-[1.7rem] font-medium leading-tight outline-none md:text-3xl">
          {askTitle(ask)}
        </h2>
        <div className="mt-3 flex items-baseline justify-between gap-3 rounded-2xl bg-cream/70 px-4 py-2.5">
          <p className="text-sm text-muted">
            <span className="font-semibold text-gold-ink">Sample total</span>
            <span className="hidden sm:inline">
              {" · "}
              {quote?.endLabel && draft.date && draft.start ? `You leave at ${quote.endLabel.split(", ").at(-1)}` : "Updates as you choose"}
            </span>
          </p>
          <p data-testid="booking-total" className="font-display text-2xl leading-none md:text-3xl">
            {priceValue === null ? priceLine : <CountNaira value={priceValue} />}
          </p>
        </div>

        {answers.length > 0 ? (
          <ul className={`mt-3 flex flex-wrap gap-1.5 ${receiptNode ? "lg:hidden" : ""}`} aria-label="Your answers so far">
            <AnimatePresence initial={false}>
            {answers.map((answer) => (
              <motion.li
                key={answer.section}
                layout
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
                transition={{ type: "spring", stiffness: 500, damping: 28 }}
              >
                <button
                  type="button"
                  onClick={() => jumpTo(answer.section)}
                  aria-label={`Change ${answer.section.toLowerCase()}: ${answer.label}`}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-ink/15 bg-cream/60 px-3 text-sm font-medium text-ink"
                >
                  {answer.label}
                  <span aria-hidden="true" className="text-xs text-muted">✎</span>
                </button>
              </motion.li>
            ))}
            </AnimatePresence>
          </ul>
        ) : null}
        {preset && !chosenLine.includes(preset.name) ? <p className="mt-1 text-sm text-muted">This booking is for {preset.name}.</p> : null}

        <AnimatePresence initial={false} mode="popLayout" custom={direction}>
        <motion.div
          className="mt-4"
          id="book-choices"
          key={`${ask.id}-${stack.length}`}
          custom={direction}
          variants={stepSlide}
          initial="enter"
          animate="center"
          exit="leave"
          transition={{ x: { type: "spring", stiffness: 380, damping: 34 }, opacity: { duration: 0.2 } }}
        >
          {!today || !clock ? (
            <div className="grid gap-3 sm:grid-cols-2" aria-busy="true">
              <span className="sr-only">Loading the days…</span>
              {[
                ["Today", "\u00a0"],
                ["Another day", "Tomorrow or later"],
              ].map(([title, detail]) => (
                <div key={title} aria-hidden="true" className="flex min-h-24 w-full items-center gap-4 rounded-[1.35rem] border border-ink/10 bg-paper px-4 py-3.5 text-ink shadow-[0_8px_18px_rgba(23,23,23,0.04)] sm:px-5">
                  <span className="h-12 w-12 shrink-0 rounded-full bg-forest/[0.07]" />
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[1.45rem] leading-tight sm:text-2xl">{title}</span>
                    <span className="mt-1 block text-[0.95rem] leading-snug text-muted">{detail}</span>
                  </span>
                  <span className="h-8 w-8 shrink-0 rounded-full bg-ink/[0.05]" />
                </div>
              ))}
            </div>
          ) : null}

          {today && clock && ask.id === "day" ? (
            startsFor(today, clock).length > 0 ? (
              <ChoicePair
                left={{ title: "Today", icon: "sun", detail: formatStayDate(today), onClick: () => pickDate(today) }}
                right={{ title: "Another day", icon: "calendar", detail: "Tomorrow or later", onClick: () => advance({ id: "tomorrow" }, {}) }}
              />
            ) : (
              <>
                <p className="mb-3 text-base text-ink">Today is fully past opening hours.</p>
                <ChoicePair
                  left={{ title: "Tomorrow", icon: "calendar", detail: formatStayDate(addDays(today, 1)), onClick: () => pickDate(addDays(today, 1)) }}
                  right={{ title: "A later day", icon: "calendar", detail: "In the next week", onClick: () => pickDates(laterDates(today)) }}
                />
              </>
            )
          ) : null}

          {today && ask.id === "tomorrow" ? (
            <ChoicePair
              left={{ title: "Tomorrow", icon: "calendar", detail: formatStayDate(addDays(today, 1)), onClick: () => pickDate(addDays(today, 1)) }}
              right={{
                title: "A later day",
                icon: "calendar",
                detail: `${dayChip(laterDates(today)[0], today)} to ${dayChip(laterDates(today).at(-1) ?? "", today)}`,
                onClick: () => pickDates(laterDates(today)),
              }}
            />
          ) : null}

          {today && ask.id === "dates" ? (
            <>
              <DateChoices dates={ask.dates} today={today} onPick={pickDates} />
              {ask.dates.length === laterDates(today).length ? (
                <p className="mt-3 text-sm text-muted">
                  Further ahead?{" "}
                  {whatsappReady() ? (
                    <a href={whatsappHref(enquiryMessage("a room more than a week ahead"))} target="_blank" rel="noopener noreferrer" className="font-semibold text-forest underline">
                      Ask us on WhatsApp
                    </a>
                  ) : (
                    <a href="/location" className="font-semibold text-forest underline">
                      Ask us
                    </a>
                  )}
                  .
                </p>
              ) : null}
            </>
          ) : null}

          {ask.id === "time" ? (
            ask.times.length === 0 ? (
              <div>
                <p className="text-base text-ink">No start time is left today. Choose another day.</p>
                <div className="mt-3">
                  <ChoicePair
                    left={{ title: "Tomorrow", icon: "calendar", detail: today ? formatStayDate(addDays(today, 1)) : "", onClick: () => today && pickDate(addDays(today, 1)) }}
                    right={{ title: "Another day", icon: "calendar", detail: "Go back and choose again", onClick: () => setStack([{ ask: { id: "day" }, draft: { ...draft, date: "", start: "" } }]) }}
                  />
                </div>
              </div>
            ) : ask.times.length === 1 ? (
              <ChoicePair
                left={{ title: formatClock12(ask.times[0]), icon: "clock", detail: "Arrive at this time", onClick: () => pickTimes(ask.times) }}
                right={{ title: "Another day", icon: "calendar", detail: "Go back and choose again", onClick: () => setStack([{ ask: { id: "day" }, draft: { ...draft, date: "", start: "" } }]) }}
              />
            ) : (
              <TimeChoices times={ask.times} soonest={ask.soonest} onPick={pickTimes} />
            )
          ) : null}

          {ask.id === "length" ? (
            <ChoicePair
              left={{
                title: "3 hours",
                icon: "hourglass",
                detail: `A short rest. ${room ? formatNaira(room.rates[3]) : `From ${formatNaira(Math.min(...rooms.map((item) => item.rates[3])))}`}`,
                onClick: () => pickDuration(3),
              }}
              right={{
                title: "Longer than 3 hours",
                icon: "plus",
                detail: "6 hours or 24 hours",
                onClick: () => advance({ id: "longer" }, {}),
              }}
            />
          ) : null}

          {ask.id === "longer" ? (
            <ChoicePair
              left={{
                title: "6 hours",
                icon: "hourglass",
                detail: `Half a day. ${room ? formatNaira(room.rates[6]) : `From ${formatNaira(Math.min(...rooms.map((item) => item.rates[6])))}`}`,
                onClick: () => pickDuration(6),
              }}
              right={{
                title: "24 hours",
                icon: "moon",
                detail: `A full day and night. ${room ? formatNaira(room.rates[24]) : `From ${formatNaira(Math.min(...rooms.map((item) => item.rates[24])))}`}`,
                onClick: () => pickDuration(24),
              }}
            />
          ) : null}

          {ask.id === "adults" ? (
            <ChoicePair
              left={{
                title: "1 adult",
                icon: "person",
                detail: room ? `This room is for up to ${room.capacity}.` : "A room for one, or a double.",
                onClick: () => {
                  const next = { ...draft, guests: "1" }
                  advance(afterAdults(next), { guests: "1" })
                },
              }}
              right={{
                title: "2 adults",
                icon: "people",
                detail: room?.capacity === 1 ? "This room is for 1 adult only." : "A double room.",
                onClick: () => {
                  if (room?.capacity === 1) {
                    setClockErrors({ guests: "This room is for 1 adult only. Choose 1 adult." })
                    return
                  }
                  const next = { ...draft, guests: "2" }
                  advance(afterAdults(next), { guests: "2" })
                },
              }}
            />
          ) : null}
          {visible.guests && ask.id === "adults" ? (
            <p role="alert" className="mt-2 text-base font-medium text-clay">
              {visible.guests}
            </p>
          ) : null}

          {ask.id === "room-one" && rest ? (
            <ChoicePair
              left={{
                title: rest.name,
                image: roomPhoto(rest.slug).src,
                detail: `For 1 adult. ${hours ? formatNaira(rest.rates[hours]) : ""}`,
                onClick: () => advance({ id: "soup" }, { roomSlug: rest.slug, guests: "1" }),
              }}
              right={{
                title: "A room for two",
                image: roomPhoto(doubles[0].slug).src,
                detail: `Private Double or Corner Room. From ${formatNaira(Math.min(...doubles.map((item) => (hours ? item.rates[hours] : item.rates[3]))))}`,
                onClick: () => advance({ id: "doubles" }, { guests: "1" }),
              }}
            />
          ) : null}

          {ask.id === "doubles" && doubles.length >= 2 ? (
            <ChoicePair
              left={{
                title: doubles[0].name,
                image: roomPhoto(doubles[0].slug).src,
                detail: `${doubles[0].summary} ${hours ? formatNaira(doubles[0].rates[hours]) : ""}`,
                onClick: () => advance({ id: "soup" }, { roomSlug: doubles[0].slug }),
              }}
              right={{
                title: doubles[1].name,
                image: roomPhoto(doubles[1].slug).src,
                detail: `${doubles[1].summary} ${hours ? formatNaira(doubles[1].rates[hours]) : ""}`,
                onClick: () => advance({ id: "soup" }, { roomSlug: doubles[1].slug }),
              }}
            />
          ) : null}

          {ask.id === "soup" ? (
            <ChoicePair
              left={{ title: "No food", icon: "none", detail: "₦0. You can order later.", onClick: () => advance({ id: "details" }, { soupId: "", soupQty: "1" }) }}
              right={{ title: "Yes, pepper soup", image: menuPhoto(soups[1].id)?.src, detail: `From ${formatNaira(soupPrice)} a bowl`, onClick: () => advance({ id: "soup-group" }, {}) }}
            />
          ) : null}

          {ask.id === "soup-group" && soups.length >= 4 ? (
            <ChoicePair
              left={{
                title: "Goat or catfish",
                image: menuPhoto(soups[1].id)?.src,
                detail: `${soups[0].name} or ${soups[1].name}`,
                onClick: () => advance({ id: "soup-pick", ids: [soups[0].id, soups[1].id] }, {}),
              }}
              right={{
                title: "Chicken or assorted",
                image: menuPhoto(soups[2].id)?.src,
                detail: `${soups[2].name} or ${soups[3].name}`,
                onClick: () => advance({ id: "soup-pick", ids: [soups[2].id, soups[3].id] }, {}),
              }}
            />
          ) : null}

          {ask.id === "soup-pick" ? <SoupChoices ids={ask.ids} soups={soups} onPick={(id) => advance({ id: "bowls", count: 1 }, { soupId: id, soupQty: "1" })} /> : null}

          {ask.id === "bowls" ? (
            ask.count >= 5 ? (
              <ChoicePair
                left={{ title: "5 bowls", icon: "bowl", detail: "Five bowls of this soup", onClick: () => advance({ id: "details" }, { soupQty: "5" }) }}
                right={{ title: "6 bowls", icon: "bowl", detail: "Six bowls of this soup", onClick: () => advance({ id: "details" }, { soupQty: "6" }) }}
              />
            ) : (
              <ChoicePair
                left={{
                  title: `${ask.count} ${ask.count === 1 ? "bowl" : "bowls"}`,
                  icon: "bowl",
                  detail: ask.count === 1 ? "One bowl" : `${ask.count} bowls`,
                  onClick: () => advance({ id: "details" }, { soupQty: String(ask.count) }),
                }}
                right={{
                  title: `More than ${ask.count}`,
                  icon: "plus",
                  detail: "Choose a higher number next",
                  onClick: () => advance({ id: "bowls", count: ask.count + 1 }, {}),
                }}
              />
            )
          ) : null}

          {ask.id === "details" ? (
            <section aria-labelledby="book-question">
              <div className="grid gap-4">
                <Field label="Your name" error={visible.name}>
                  <input id="book-name" className={fieldClass} autoComplete="name" value={draft.name} onChange={(event) => update("name", event.target.value)} />
                </Field>
                <Field
                  label="Your phone number"
                  error={visible.phone}
                  hint={phoneReady && quote?.phone ? `We will reply on WhatsApp to ${quote.phone}.` : "Use the number you open WhatsApp with."}
                >
                  <input
                    id="book-phone"
                    className={fieldClass}
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="0803 123 4567"
                    value={draft.phone}
                    onBlur={() => setPhoneTouched(true)}
                    onChange={(event) => update("phone", event.target.value)}
                  />
                </Field>
                {showNote ? (
                  <Field label="A note, if you want" error={visible.notes} hint="Optional. For example, a late arrival.">
                    <textarea id="book-notes" className={`${fieldClass} min-h-20 py-3`} value={draft.notes} onChange={(event) => update("notes", event.target.value)} />
                  </Field>
                ) : (
                  <button type="button" className="min-h-12 text-left text-base font-semibold text-forest underline" onClick={() => setShowNote(true)}>
                    Add a note
                  </button>
                )}
              </div>

              {quote && room && draft.date && draft.start ? (
                <div className="mt-5 text-base">
                  <p className="font-semibold">Please check this before you send it</p>
                  <p className="mt-2">
                    {formatStayDate(draft.date)}, arrive {formatClock12(draft.start)}, leave {quote.endLabel.split(", ").at(-1)}
                  </p>
                  <p>
                    {room.name}, {draft.guests} {draft.guests === "1" ? "adult" : "adults"}
                  </p>
                  <p>{quote.soupQty > 0 ? `${quote.soupQty}× ${quote.soupName}` : "No pepper soup"}</p>
                  <p className="mt-2 font-display text-3xl">{formatNaira(quote.total)}</p>
                  <p className="mt-1 text-sm text-muted">{site.pricingNote}</p>
                </div>
              ) : null}

              <div className="mt-5" id="book-rules" tabIndex={-1}>
                <p className="text-base font-semibold">Are you 18 or older, and do you accept the house rules?</p>
                <p className="mt-1 text-sm text-muted">You bring a photo ID to the room. The website does not ask for a copy.</p>
                <div className="mt-3">
                  <ChoicePair
                    left={{
                      title: "Yes, I agree",
                      icon: "check",
                      detail: draft.rules ? "You agreed." : "I am 18 or older. I accept the house rules.",
                      pressed: draft.rules,
                      onClick: () => update("rules", true),
                    }}
                    right={{
                      title: "Not yet",
                      icon: "book",
                      detail: "Read the house rules first",
                      onClick: () => update("rules", false),
                    }}
                  />
                </div>
                <a href="/policies" className="mt-3 inline-block text-base font-semibold text-forest underline">
                  Read the house rules
                </a>
                {visible.rules ? (
                  <p role="alert" className="mt-2 text-base font-medium text-clay">
                    {visible.rules}
                  </p>
                ) : null}
              </div>
            </section>
          ) : null}
        </motion.div>
        </AnimatePresence>

        {submitted && Object.keys({ ...errors, ...clockErrors }).length > 0 ? (
          <p role="alert" className="mt-4 text-base font-medium text-clay">
            Please finish the item marked above. The message is not sent yet.
          </p>
        ) : null}

        <div className="mt-5 hidden gap-3 md:flex">
          {stack.length > 1 ? (
            <Button type="button" variant="ghost" className="min-w-28" onClick={goBack}>
              Back
            </Button>
          ) : null}
          {onDetails ? (
            <Button type="submit" className="flex-1">
              See my booking
            </Button>
          ) : null}
        </div>
      </form>

      {receipt}

      {onDetails ? (
        <div
          className="fixed inset-x-0 z-30 flex items-center gap-2 border-t border-ink/15 bg-paper px-3 py-2 md:hidden"
          style={{ bottom: `calc(${orderCount > 0 ? "7rem" : "3.5rem"} + env(safe-area-inset-bottom))` }}
        >
          {stack.length > 1 ? (
            <button type="button" className="min-h-12 px-2 text-base font-semibold" onClick={goBack}>
              Back
            </button>
          ) : null}
          <p className="min-w-0 flex-1 font-display text-2xl leading-none">{quote && draft.date ? formatNaira(quote.total) : "Book"}</p>
          {onDetails ? (
            <button type="submit" form="book" className="min-h-12 rounded-full bg-ink px-4 text-sm font-semibold uppercase tracking-[0.14em] text-paper">
              See booking
            </button>
          ) : null}
        </div>
      ) : null}

      <div data-book-end className={onDetails ? "h-40 md:hidden" : "h-3 md:hidden"} aria-hidden="true" />
    </>
  )
}

function DateChoices({ dates, today, onPick }: { dates: string[]; today: string; onPick: (dates: string[]) => void }) {
  const [left, right] = dates.length === 2 ? [[dates[0]], [dates[1]]] : split(dates)
  return (
    <ChoicePair
      left={{
        title: rangeTitle(left, today),
        icon: "calendar",
        detail: left.length === 1 ? formatStayDate(left[0]) : `${left.length} days. Pick the day next.`,
        onClick: () => onPick(left),
      }}
      right={{
        title: rangeTitle(right, today),
        icon: "calendar",
        detail: right.length === 1 ? formatStayDate(right[0]) : `${right.length} days. Pick the day next.`,
        onClick: () => onPick(right),
      }}
    />
  )
}

function TimeChoices({ times, soonest, onPick }: { times: string[]; soonest?: boolean; onPick: (times: string[]) => void }) {
  if (soonest) {
    const [first, ...rest] = times
    return (
      <ChoicePair
        left={{ title: "As soon as I can", icon: "bolt", detail: `Arrive at ${formatClock12(first)}`, onClick: () => onPick([first]) }}
        right={{ title: "Later today", icon: "clock", detail: timeTitle(rest), onClick: () => onPick(rest) }}
      />
    )
  }
  const [left, right] = times.length === 2 ? [[times[0]], [times[1]]] : split(times)
  const detail = (group: string[]) => (group.length === 1 ? "Arrive at this time" : `${partsOfDay(group)}. Pick the time next.`)
  return (
    <ChoicePair
      left={{ title: timeTitle(left), icon: "clock", detail: detail(left), onClick: () => onPick(left) }}
      right={{ title: timeTitle(right), icon: "clock", detail: detail(right), onClick: () => onPick(right) }}
    />
  )
}

function SoupChoices({ ids, soups, onPick }: { ids: [string, string]; soups: MenuItem[]; onPick: (id: string) => void }) {
  const left = soups.find((item) => item.id === ids[0])
  const right = soups.find((item) => item.id === ids[1])
  if (!left || !right) return null
  return (
    <ChoicePair
      left={{ title: left.name, image: menuPhoto(left.id)?.src, detail: `${left.spice}. ${formatNaira(left.price)}`, onClick: () => onPick(left.id) }}
      right={{ title: right.name, image: menuPhoto(right.id)?.src, detail: `${right.spice}. ${formatNaira(right.price)}`, onClick: () => onPick(right.id) }}
    />
  )
}

function ChoicePair({
  left,
  right,
}: {
  left: Choice
  right: Choice
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2" role="group">
      <ChoiceButton {...left} />
      <ChoiceButton {...right} />
    </div>
  )
}

function Receipt({
  rows,
  photo,
  total,
  onChange,
}: {
  rows: { section: Section; label: string; value: string }[]
  photo?: string
  total: string
  onChange: (section: Section) => void
}) {
  return (
    <div className="overflow-hidden rounded-[1.6rem] border border-ink/10 bg-paper shadow-[0_18px_40px_rgba(23,23,23,0.08)]">
      <div className="relative aspect-[16/9] bg-sand">
        {photo ? (
          <Image key={photo} src={photo} alt="" fill sizes="420px" className="choice-arrive object-cover" />
        ) : (
          <div className="grid h-full place-items-center text-center text-muted">
            <span>
              <ChoiceIcon name="calendar" className="mx-auto h-8 w-8 text-forest/60" />
              <span className="mt-2 block text-sm">Your room appears here when you choose it.</span>
            </span>
          </div>
        )}
        <p className="absolute left-3 top-3 rounded-full bg-paper/95 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-gold-ink">Your booking</p>
      </div>
      <dl className="divide-y divide-ink/10 px-5">
        {rows.map((row) => (
          <div key={row.label} className="flex min-h-11 items-center justify-between gap-4 text-sm">
            <dt className="text-muted">{row.label}</dt>
            <dd className={row.value ? "text-right font-semibold text-ink" : "text-right text-muted"}>
              {row.value ? (
                <button
                  key={row.value}
                  type="button"
                  onClick={() => onChange(row.section)}
                  aria-label={`Change ${row.label.toLowerCase()}: ${row.value}`}
                  className="choice-arrive inline-flex min-h-9 items-center gap-1.5 rounded-full px-2 hover:bg-cream"
                >
                  <ChoiceIcon name="check" className="h-4 w-4 text-forest" />
                  {row.value}
                  <span aria-hidden="true" className="text-xs font-normal text-muted">
                    ✎
                  </span>
                </button>
              ) : (
                "Not chosen yet"
              )}
            </dd>
          </div>
        ))}
      </dl>
      <div className="flex items-baseline justify-between gap-3 border-t border-ink/10 bg-cream/60 px-5 py-4">
        <p className="text-sm font-semibold text-gold-ink">Sample total</p>
        <p className="font-display text-3xl leading-none">{total}</p>
      </div>
      <p className="px-5 py-3 text-xs text-muted">Nothing is paid on this page. We confirm on WhatsApp first.</p>
    </div>
  )
}

type Choice = { title: string; detail: string; onClick: () => void; pressed?: boolean; icon?: ChoiceIconName; image?: string }

function ChoiceButton({ title, detail, onClick, pressed, icon, image }: Choice) {
  const [armed, setArmed] = useState(false)
  useEffect(() => {
    const timer = window.setTimeout(() => setArmed(true), 320)
    return () => window.clearTimeout(timer)
  }, [])
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={() => {
        if (armed) onClick()
      }}
      className={`group flex min-h-24 w-full items-center gap-4 rounded-[1.35rem] border px-4 py-3.5 text-left motion-safe:transition sm:px-5 ${pressed ? "border-forest bg-forest text-paper" : "border-ink/10 bg-paper text-ink shadow-[0_8px_18px_rgba(23,23,23,0.04)] hover:border-gold"}`}
    >
      {image ? (
        <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-sand sm:h-[4.5rem] sm:w-[4.5rem]">
          <Image src={image} alt="" fill sizes="72px" className="object-cover" />
        </span>
      ) : icon ? (
        <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full ${pressed ? "bg-paper/15 text-gold" : "bg-forest/[0.07] text-forest"}`}>
          <ChoiceIcon name={icon} className="h-6 w-6" />
        </span>
      ) : null}
      <span className="min-w-0 flex-1">
        <span className="block font-display text-[1.45rem] leading-tight sm:text-2xl">{title}</span>
        <span className={`mt-1 block text-[0.95rem] leading-snug ${pressed ? "text-cream" : "text-muted"}`}>{detail}</span>
      </span>
      <span
        aria-hidden="true"
        className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-lg motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 ${pressed ? "bg-paper/15" : "bg-ink/[0.05] text-ink/70"}`}
      >
        {pressed ? "✓" : "›"}
      </span>
    </button>
  )
}
