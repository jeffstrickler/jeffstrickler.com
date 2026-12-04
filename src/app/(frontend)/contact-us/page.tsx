import React from 'react'
import type { Metadata } from 'next'
import { site } from '@/content/site'
import { contact } from '@/content/pages'
import { ContactForm } from '@/components/ContactForm'
import { SocialIcons } from '@/components/SocialIcons'
import { PageHero } from '@/components/PageHero'

export const metadata: Metadata = { title: 'Connect' }

export default function ContactUsPage() {
  return (
    <>
      <PageHero title={contact.heading} subtitle={contact.subheading} />

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <div>
              <p className="contact-detail">
                <strong>Phone:</strong>{' '}
                <a href={`tel:${site.phone.replace(/[^0-9+]/g, '')}`}>{site.phone}</a>
              </p>
              <p className="contact-detail">
                <strong>Email:</strong> <a href={`mailto:${site.email}`}>{site.email}</a>
              </p>
              <div style={{ marginTop: '1rem' }}>
                <SocialIcons social={site.social} />
              </div>
            </div>

            <ContactForm submitLabel={contact.submitLabel} successMessage={contact.successMessage} />
          </div>
        </div>
      </section>
    </>
  )
}
