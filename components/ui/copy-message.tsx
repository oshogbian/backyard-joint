"use client"

import { useState } from "react"

export function CopyMessage({
  message,
  actionId,
  hideActionOnPhone = false,
}: {
  message: string
  actionId?: string
  hideActionOnPhone?: boolean
}) {
  const [copied, setCopied] = useState(false)
  const [failed, setFailed] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(message)
      setCopied(true)
      setFailed(false)
    } catch {
      setCopied(false)
      setFailed(true)
    }
  }

  return (
    <div className="mt-4">
      <p className="text-sm text-muted">
        The WhatsApp number is not connected yet. Copy this message and keep it. Nothing has been sent, and nothing is paid.
      </p>
      <textarea
        readOnly
        value={message}
        aria-label="Message to send when WhatsApp is connected"
        className="mt-3 min-h-40 w-full rounded-[1rem] border border-ink/15 bg-white px-3 py-3 text-sm text-ink"
      />
      <div className={hideActionOnPhone ? "hidden md:block" : undefined}>
        <button
          id={actionId}
          type="button"
          onClick={copy}
          className="mt-3 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-ink px-5 text-center text-sm font-semibold uppercase tracking-[0.14em] text-paper"
        >
          {copied ? "Copied" : "Copy the message"}
        </button>
      </div>
      {failed ? <p className="mt-2 text-sm text-muted">Copy failed. Select the message and copy it yourself.</p> : null}
    </div>
  )
}
