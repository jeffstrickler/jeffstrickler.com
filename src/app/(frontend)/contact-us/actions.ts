'use server'

import { getPayloadClient } from '@/lib/payload'

export type ContactState = {
  status: 'idle' | 'success' | 'error'
  message?: string
}

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const name = (formData.get('name') as string | null)?.trim() ?? ''
  const email = (formData.get('email') as string | null)?.trim() ?? ''
  const phone = (formData.get('phone') as string | null)?.trim() ?? ''
  const message = (formData.get('message') as string | null)?.trim() ?? ''
  // Honeypot field — bots fill it, humans never see it.
  const website = (formData.get('website') as string | null)?.trim() ?? ''

  if (website) {
    // Silently accept to avoid tipping off bots.
    return { status: 'success', message: 'Thanks for reaching out!' }
  }

  if (!name || !email || !message) {
    return { status: 'error', message: 'Please fill in your name, email, and a message.' }
  }
  if (!isEmail(email)) {
    return { status: 'error', message: 'Please enter a valid email address.' }
  }

  try {
    const payload = await getPayloadClient()
    await payload.create({
      collection: 'contact-submissions',
      data: { name, email, phone, message },
    })
    return { status: 'success', message: 'Thanks for reaching out — I’ll be in touch soon.' }
  } catch (err) {
    payloadError(err)
    return { status: 'error', message: 'Something went wrong. Please try again or email me directly.' }
  }
}

function payloadError(err: unknown) {
  console.error('[contact] submission failed:', err)
}
