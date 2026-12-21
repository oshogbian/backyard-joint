"use client"

import { useState, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { CopyMessage } from "@/components/ui/copy-message"
import { fieldClass, Field } from "@/components/ui/field"
import { validateContact } from "@/lib/forms"
import { formatNgPhone } from "@/lib/validation"
import { contactMessage } from "@/lib/messages"
import { site } from "@/config/site"
import { whatsappHref, whatsappReady } from "@/lib/whatsapp"

export function ContactForm() {
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [message, setMessage] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [readyUrl, setReadyUrl] = useState("")
  const [readyMessage, setReadyMessage] = useState("")
  const errors = submitted ? validateContact({ name, phone, message }) : {}
  const chatReady = whatsappReady()

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    setSubmitted(true)
    const next = validateContact({ name, phone, message })
    if (Object.keys(next).length) return
    const text = contactMessage({ name, phone: formatNgPhone(phone) ?? phone, message })
    const url = whatsappHref(text)
    setReadyMessage(text)
    setReadyUrl(url)
    if (chatReady) window.open(url, "_blank", "noopener,noreferrer")
  }

  return (
    <form onSubmit={onSubmit} noValidate className="panel space-y-4 rounded-[1.6rem] p-5 sm:p-6" aria-label={`Message ${site.name}`}>
      <h2 className="font-display text-2xl">Write to us</h2>
      <p className="text-sm text-muted">
        {chatReady ? "It opens WhatsApp with your note already written." : "It prepares your note. The WhatsApp line is not connected yet."}
      </p>
      <Field label="Name" error={errors.name}>
        <input className={fieldClass} autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} />
      </Field>
      <Field label="Phone" error={errors.phone}>
        <input className={fieldClass} type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={(event) => setPhone(event.target.value)} />
      </Field>
      <Field label="Message" error={errors.message}>
        <textarea className={`${fieldClass} min-h-28 py-3`} value={message} onChange={(event) => setMessage(event.target.value)} />
      </Field>
      <Button type="submit">{chatReady ? "Send on WhatsApp" : "Prepare the message"}</Button>
      {readyUrl && chatReady ? (
        <a href={readyUrl} target="_blank" rel="noopener noreferrer" className="block text-sm font-semibold text-forest underline">
          WhatsApp didn’t open? Tap here.
        </a>
      ) : null}
      {readyMessage && !chatReady ? <CopyMessage message={readyMessage} /> : null}
    </form>
  )
}
