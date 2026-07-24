export const dynamic = 'force-dynamic'

import React from 'react'
import type { Metadata } from 'next'
import { getGlobal } from '@/lib/payload'
import { ContactForm } from '@/components/ContactForm'
import { SocialIcons } from '@/components/SocialIcons'
import type { ContactPage as ContactPageType, SiteSetting } from '@/payload-types'

export const metadata: Metadata = { title: 'Connect' }

export default async function ContactUsPage() {
  const [contact, settings] = await Promise.all([
    getGlobal<ContactPageType>('contact-page'),
    getGlobal<SiteSetting>('site-settings'),
  ])

  return (
    <section className="section">
      <div className="container">
        <p className="eyebrow">{settings.tagline ?? 'Made in Cascadia'}</p>
        <h1>{contact.heading ?? "Let's Connect"}</h1>
        {contact.subheading && (
          <p className="lead" style={{ maxWidth: '55ch' }}>
            {contact.subheading}
          </p>
        )}

        <div className="contact-grid" style={{ marginTop: '2rem' }}>
          <div>
            {settings.phone && (
              <p className="contact-detail">
                <strong>Phone:</strong>{' '}
                <a href={`tel:${settings.phone.replace(/[^0-9+]/g, '')}`}>{settings.phone}</a>
              </p>
            )}
            {settings.email && (
              <p className="contact-detail">
                <strong>Email:</strong> <a href={`mailto:${settings.email}`}>{settings.email}</a>
              </p>
            )}
            <div style={{ marginTop: '1rem' }}>
              <SocialIcons social={settings.social} />
            </div>
          </div>

          <ContactForm submitLabel={contact.submitLabel ?? 'Send'} />
        </div>
      </div>
    </section>
  )
}