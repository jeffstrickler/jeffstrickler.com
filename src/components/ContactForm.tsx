'use client'

import React, { useState } from 'react'

// A static site cannot send email, so the form posts to emily-api, which emails
// contact@jeffstrickler.com (Reply-To the visitor) and keeps a copy in the CRM.
// See emily/contact_form.ts. Posted urlencoded on purpose: that is a "simple"
// cross-origin request with no preflight, and the route allows only this
// site's origins. Overridable at BUILD time (NEXT_PUBLIC_* is inlined).
const CONTACT_URL =
  process.env.NEXT_PUBLIC_CONTACT_URL ||
  'https://emily-api-plzp.onrender.com/contact/jeffstrickler'

type State = { status: 'idle' | 'sending' | 'success' | 'error'; message?: string }

const FALLBACK = 'Something went wrong. Please try again or email me directly.'

export function ContactForm({
  submitLabel = 'Send',
  successMessage = 'Thanks for reaching out — I’ll be in touch soon.',
}: {
  submitLabel?: string
  successMessage?: string
}) {
  const [state, setState] = useState<State>({ status: 'idle' })

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setState({ status: 'sending' })
    try {
      const res = await fetch(CONTACT_URL, {
        method: 'POST',
        body: new URLSearchParams(new FormData(e.currentTarget) as unknown as Record<string, string>),
      })
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string }
      if (res.ok && data.ok) return setState({ status: 'success', message: successMessage })
      if (res.status === 429) {
        return setState({ status: 'error', message: 'Too many messages from here — please try again later or email me directly.' })
      }
      setState({ status: 'error', message: data.error || FALLBACK })
    } catch {
      setState({ status: 'error', message: FALLBACK })
    }
  }

  if (state.status === 'success') {
    return (
      <div className="form-status success" role="status">
        {state.message}
      </div>
    )
  }

  const pending = state.status === 'sending'
  return (
    <form className="form" onSubmit={onSubmit}>
      {state.status === 'error' && (
        <div className="form-status error" role="alert">
          {state.message}
        </div>
      )}
      <label>
        Name
        <input type="text" name="name" required autoComplete="name" maxLength={200} />
      </label>
      <label>
        Email
        <input type="email" name="email" required autoComplete="email" maxLength={254} />
      </label>
      <label>
        Phone (optional)
        <input type="tel" name="phone" autoComplete="tel" maxLength={50} />
      </label>
      <label>
        Message
        <textarea name="message" rows={5} required maxLength={5000} />
      </label>
      {/* Honeypot: hidden from users, catches bots */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: 'absolute', left: '-9999px', width: 1, height: 1 }}
      />
      <button type="submit" disabled={pending}>
        {pending ? 'Sending…' : submitLabel}
      </button>
    </form>
  )
}
