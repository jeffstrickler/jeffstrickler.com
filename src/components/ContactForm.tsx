'use client'

import React from 'react'
import { useActionState } from 'react'
import { submitContact, type ContactState } from '@/app/(frontend)/contact-us/actions'

const initialState: ContactState = { status: 'idle' }

export function ContactForm({ submitLabel = 'Send' }: { submitLabel?: string }) {
  const [state, formAction, pending] = useActionState(submitContact, initialState)

  if (state.status === 'success') {
    return (
      <div className="form-status success" role="status">
        {state.message}
      </div>
    )
  }

  return (
    <form className="form" action={formAction}>
      {state.status === 'error' && (
        <div className="form-status error" role="alert">
          {state.message}
        </div>
      )}
      <label>
        Name
        <input type="text" name="name" required autoComplete="name" />
      </label>
      <label>
        Email
        <input type="email" name="email" required autoComplete="email" />
      </label>
      <label>
        Phone (optional)
        <input type="tel" name="phone" autoComplete="tel" />
      </label>
      <label>
        Message
        <textarea name="message" rows={5} required />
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
