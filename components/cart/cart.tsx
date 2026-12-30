"use client"

import { AnimatePresence, motion } from "motion/react"
import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore, type FormEvent, type KeyboardEvent as ReactKeyboardEvent } from "react"
import { Button } from "@/components/ui/button"
import { fieldClass, Field } from "@/components/ui/field"
import { getMenuItem } from "@/lib/data"
import { validateOrder } from "@/lib/forms"
import { formatNaira, formatPrice } from "@/lib/format"
import { formatNgPhone } from "@/lib/validation"
import { buildOrderMessage, fulfillmentLabel } from "@/lib/messages"
import { CopyMessage } from "@/components/ui/copy-message"
import { whatsappHref, whatsappReady } from "@/lib/whatsapp"
import type { CartLine, Fulfillment } from "@/lib/types"

const KEY = "backyard-joint-cart"
const listeners = new Set<() => void>()

function readCart(): string {
  try {
    return window.localStorage.getItem(KEY) ?? "[]"
  } catch {
    return "[]"
  }
}

function emitCart() {
  for (const listener of listeners) listener()
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  const onStorage = (event: StorageEvent) => {
    if (event.key === KEY) listener()
  }
  window.addEventListener("storage", onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener("storage", onStorage)
  }
}

function parseCart(raw: string): CartLine[] {
  try {
    const data = JSON.parse(raw) as unknown
    if (!Array.isArray(data)) return []
    const lines: CartLine[] = []
    for (const row of data) {
      if (!row || typeof row !== "object") continue
      const id = (row as { id?: unknown }).id
      const qty = (row as { qty?: unknown }).qty
      if (typeof id !== "string" || typeof qty !== "number" || !Number.isFinite(qty)) continue
      const nextQty = Math.min(20, Math.round(qty))
      if (nextQty < 1) continue
      const existing = lines.find((line) => line.id === id)
      if (existing) existing.qty = Math.min(20, existing.qty + nextQty)
      else lines.push({ id, qty: nextQty })
    }
    return lines
  } catch {
    return []
  }
}

function writeCart(lines: CartLine[]) {
  window.localStorage.setItem(KEY, JSON.stringify(lines))
  emitCart()
}

function useCartLines(): CartLine[] {
  const raw = useSyncExternalStore(subscribe, readCart, () => "[]")
  return useMemo(() => parseCart(raw), [raw])
}

export function useCart() {
  const lines = useCartLines()
  const detailed = lines.flatMap((line) => {
    const item = getMenuItem(line.id)
    return item ? [{ item, qty: line.qty, lineTotal: item.price * line.qty }] : []
  })
  const count = detailed.reduce((sum, line) => sum + line.qty, 0)
  const total = detailed.reduce((sum, line) => sum + line.lineTotal, 0)

  function add(id: string) {
    const current = parseCart(readCart())
    const existing = current.find((line) => line.id === id)
    if (existing) existing.qty = Math.min(20, existing.qty + 1)
    else current.push({ id, qty: 1 })
    writeCart(current)
  }

  function setQty(id: string, qty: number) {
    const current = parseCart(readCart()).filter((line) => line.id !== id)
    if (qty > 0) current.push({ id, qty: Math.min(20, qty) })
    writeCart(current)
  }

  function clear() {
    writeCart([])
  }

  return { lines: detailed, count, total, add, setQty, clear }
}

export function qtyFor(lines: { item: { id: string }; qty: number }[], id: string): number {
  return lines.find((line) => line.item.id === id)?.qty ?? 0
}

export function CartButton() {
  const { count, setOpen } = useCartDrawer()
  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      aria-label={count > 0 ? `Open your order, ${count} items` : "Open your order"}
      className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-ink/20 px-3 text-sm font-semibold"
    >
      <TrayIcon />
      <span>Order</span>
      {count > 0 ? (
        <motion.span
          key={count}
          initial={{ scale: 1.7, rotate: -12 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 520, damping: 14 }}
          className="inline-flex h-6 min-w-6 items-center justify-center bg-gold px-1.5 text-xs font-bold text-ink"
        >
          {count}
        </motion.span>
      ) : null}
    </button>
  )
}

const drawerListeners = new Set<(open: boolean) => void>()
let drawerOpen = false

function subscribeDrawer(listener: () => void) {
  const wrapped = () => listener()
  drawerListeners.add(wrapped)
  return () => drawerListeners.delete(wrapped)
}

function setDrawerOpen(open: boolean) {
  drawerOpen = open
  for (const listener of drawerListeners) listener(open)
}

function useCartDrawer() {
  const open = useSyncExternalStore(subscribeDrawer, () => drawerOpen, () => false)
  return { open, setOpen: setDrawerOpen, ...useCart() }
}

export function CartDrawer() {
  const { open, setOpen, lines, total, count, setQty, clear } = useCartDrawer()
  const titleId = useId()
  const closeRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLElement>(null)
  const orderLinkRef = useRef<HTMLAnchorElement>(null)
  const phoneRef = useRef<HTMLInputElement>(null)
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [notes, setNotes] = useState("")
  const [fulfillment, setFulfillment] = useState<Fulfillment>("dine-in")
  const [roomNumber, setRoomNumber] = useState("")
  const [location, setLocation] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [readyUrl, setReadyUrl] = useState("")
  const [readyMessage, setReadyMessage] = useState("")

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    document.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = previous
      document.removeEventListener("keydown", onKey)
    }
  }, [open, setOpen])

  useEffect(() => {
    if (!readyUrl) return
    phoneRef.current?.scrollIntoView({ block: "nearest" })
  }, [readyUrl])

  function edit(commit: () => void) {
    commit()
    setReadyUrl("")
  }

  const errors = submitted
    ? validateOrder({ name, phone, notes, fulfillment, roomNumber, location }, count)
    : {}

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    setSubmitted(true)
    const nextErrors = validateOrder({ name, phone, notes, fulfillment, roomNumber, location }, count)
    if (Object.keys(nextErrors).length) return
    const where = fulfillmentLabel({ fulfillment, roomNumber, location })
    const message = buildOrderMessage({
      lines: lines.map((line) => ({ name: line.item.name, qty: line.qty, lineTotal: line.lineTotal })),
      total,
      where,
      name,
      phone: formatNgPhone(phone) ?? phone,
      notes,
    })
    setReadyMessage(message)
    setReadyUrl(whatsappHref(message))
  }

  return (
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-50">
          <motion.button
            type="button"
            aria-label="Close order tray"
            className="absolute inset-0 bg-deep/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
          <motion.aside
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-paper shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 380, damping: 38 }}
            onKeyDown={(event) => trapTab(event, panelRef.current)}
          >
            <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
              <h2 id={titleId} className="font-display text-2xl">
                Your order
              </h2>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/20"
              >
                <span className="sr-only">Close</span>
                <span aria-hidden="true">×</span>
              </button>
            </div>
            <div className="min-h-0 flex-1 scroll-pb-4 overflow-y-auto px-5 py-4">
              {lines.length === 0 ? (
                <p className="text-muted">
                  Your order is empty.{" "}
                  <a href="/menu" className="font-semibold text-forest underline">
                    Open the menu and tap Add
                  </a>
                  .
                </p>
              ) : (
                <ul className="space-y-4">
                  {lines.map((line) => (
                    <li key={line.item.id} className="flex gap-3 border-b border-line pb-4">
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold">{line.item.name}</p>
                        <p className="text-sm text-clay">
                          {line.item.priceLow ? `${formatPrice(line.item)} · sample ${formatNaira(line.lineTotal)}` : formatNaira(line.lineTotal)}
                        </p>
                      </div>
                      <QtyControl
                        qty={line.qty}
                        label={line.item.name}
                        onChange={(qty) => edit(() => setQty(line.item.id, qty))}
                      />
                    </li>
                  ))}
                </ul>
              )}

              {count > 0 ? (
              <form id="food-order" className="mt-6 space-y-4" onSubmit={onSubmit} noValidate>
                <fieldset className="space-y-2">
                  <legend className="mb-1 text-sm font-semibold">Where should this go?</legend>
                  <Choice name="dine-in" current={fulfillment} onPick={(value) => edit(() => setFulfillment(value))} label="Eat at the restaurant" detail="Restaurant door" />
                  <Choice name="room" current={fulfillment} onPick={(value) => edit(() => setFulfillment(value))} label="Send it to my room" detail="Room already booked" />
                  <Choice name="takeaway" current={fulfillment} onPick={(value) => edit(() => setFulfillment(value))} label="I will pick it up" detail="Restaurant door" />
                </fieldset>
                {fulfillment === "room" ? (
                  <Field label="Room number" error={errors.roomNumber}>
                    <input className={fieldClass} value={roomNumber} onChange={(event) => edit(() => setRoomNumber(event.target.value))} inputMode="text" autoComplete="off" />
                  </Field>
                ) : null}
                {fulfillment === "takeaway" ? (
                  <Field label="When you will pick it up" error={errors.location} hint="A time, or the restaurant door.">
                    <input className={fieldClass} value={location} onChange={(event) => edit(() => setLocation(event.target.value))} autoComplete="off" />
                  </Field>
                ) : null}
                <Field label="Name" error={errors.name}>
                  <input className={fieldClass} value={name} onChange={(event) => edit(() => setName(event.target.value))} autoComplete="name" />
                </Field>
                <Field label="Phone" error={errors.phone}>
                  <input ref={phoneRef} className={fieldClass} value={phone} onChange={(event) => edit(() => setPhone(event.target.value))} type="tel" inputMode="tel" autoComplete="tel" />
                </Field>
                <Field label="Notes" error={errors.notes} hint="Optional. Spice level, a table name, anything we should know.">
                  <textarea className={`${fieldClass} min-h-24 py-3`} value={notes} onChange={(event) => edit(() => setNotes(event.target.value))} />
                </Field>
                {errors.cart ? (
                  <p role="alert" className="text-sm font-medium text-clay">
                    {errors.cart}
                  </p>
                ) : null}
                {count > 0 ? (
                  <button type="button" onClick={() => edit(clear)} className="w-full text-sm font-semibold text-muted underline">
                    Clear order
                  </button>
                ) : null}
                <div className="h-16" aria-hidden="true" />
              </form>
              ) : null}
            </div>
            {count > 0 ? (
              <div className="border-t border-gold bg-sand px-5 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
                <p className="text-sm text-muted">Sample total</p>
                <p className="font-display text-3xl" data-testid="cart-total">
                  {formatNaira(total)}
                </p>
                <p className="mt-1 text-sm text-muted">Drink samples use the top of the guide range. Nothing is charged here.</p>
                {readyUrl && whatsappReady() ? (
                  <a ref={orderLinkRef} data-testid="order-wa-link" href={readyUrl} target="_blank" rel="noopener noreferrer" className="btn-motion mt-3 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-ink px-5 text-center text-sm font-semibold uppercase tracking-[0.14em] text-paper">
                    Open WhatsApp
                  </a>
                ) : readyUrl ? (
                  <CopyMessage message={readyMessage} />
                ) : (
                  <Button type="submit" form="food-order" variant="primary" className="mt-3 w-full">
                    {whatsappReady() ? "Send on WhatsApp" : "Prepare the order"}
                  </Button>
                )}
                {readyUrl ? (
                  <button
                    type="button"
                    onClick={() => {
                      setReadyUrl("")
                      setReadyMessage("")
                    }}
                    className="mt-2 w-full text-sm font-semibold text-forest underline"
                  >
                    Change the order
                  </button>
                ) : null}
              </div>
            ) : null}
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  )
}

export function OrderBar() {
  const { count, total, setOpen } = useCartDrawer()
  if (count < 1) return null
  return (
    <button type="button" onClick={() => setOpen(true)} className="flex min-h-14 w-full items-center justify-between gap-3 bg-ink px-4 text-left text-paper md:hidden">
      <span className="text-sm font-semibold">
        Your order · {count} {count === 1 ? "item" : "items"}
      </span>
      <span className="text-sm font-semibold">{formatNaira(total)} · Review</span>
    </button>
  )
}

function Choice({
  name,
  label,
  detail,
  current,
  onPick,
}: {
  name: Fulfillment
  label: string
  detail: string
  current: Fulfillment
  onPick: (value: Fulfillment) => void
}) {
  const selected = current === name
  return (
    <label className={`flex min-h-16 cursor-pointer items-start gap-3 rounded-[1.2rem] border px-3 py-3 ${selected ? "border-forest bg-forest text-cream" : "border-ink/15 bg-white"}`}>
      <input className="mt-1" type="radio" name="fulfillment" value={name} checked={selected} onChange={() => onPick(name)} />
      <span>
        <span className="block font-semibold">{label}</span>
        <span className={`mt-0.5 block text-sm ${selected ? "text-cream/85" : "text-muted"}`}>{detail}</span>
      </span>
    </label>
  )
}

export function QtyControl({ qty, label, onChange }: { qty: number; label: string; onChange: (qty: number) => void }) {
  return (
    <div className="inline-flex items-center overflow-hidden rounded-full border border-ink/20 bg-white">
      <button type="button" className="h-11 w-11 text-lg" aria-label={`Decrease ${label}`} onClick={() => onChange(qty - 1)}>
        −
      </button>
      <span className="min-w-6 text-center text-sm font-semibold" aria-live="polite">
        {qty}
      </span>
      <button type="button" className="h-11 w-11 text-lg" aria-label={`Increase ${label}`} onClick={() => onChange(Math.min(20, qty + 1))}>
        +
      </button>
    </div>
  )
}

function TrayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M4 8h16l-1.2 10.2a2 2 0 0 1-2 1.8H7.2a2 2 0 0 1-2-1.8L4 8z" />
      <path d="M8 8V7a4 4 0 0 1 8 0v1" />
    </svg>
  )
}

function trapTab(event: ReactKeyboardEvent<HTMLElement>, root: HTMLElement | null) {
  if (event.key !== "Tab" || !root) return
  const nodes = [...root.querySelectorAll<HTMLElement>("a, button, input, textarea, select")].filter(
    (node) => !node.hasAttribute("disabled"),
  )
  const first = nodes[0]
  const last = nodes.at(-1)
  if (!first || !last) return
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}
