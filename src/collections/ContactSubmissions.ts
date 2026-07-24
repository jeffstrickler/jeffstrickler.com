import type { CollectionConfig } from 'payload'

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

export const ContactSubmissions: CollectionConfig = {
  slug: 'contact-submissions',
  labels: {
    singular: 'Contact Submission',
    plural: 'Contact Submissions',
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'createdAt'],
    description: 'Messages submitted through the Connect form.',
  },
  access: {
    // Anyone can create (submit the form); only authenticated users can read.
    create: () => true,
    read: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => Boolean(user),
  },
  hooks: {
    afterChange: [
      async ({ doc, operation, req }) => {
        if (operation !== 'create') return
        const to = process.env.CONTACT_TO_EMAIL || 'contact@jeffstrickler.com'
        const phone = doc.phone ? escapeHtml(doc.phone) : '—'
        try {
          await req.payload.sendEmail({
            to,
            replyTo: doc.email, // reply goes straight to the sender
            subject: `New message from ${doc.name} — jeffstrickler.com`,
            html: `
              <h2 style="margin:0 0 16px">New contact form submission</h2>
              <p><strong>Name:</strong> ${escapeHtml(doc.name)}</p>
              <p><strong>Email:</strong> ${escapeHtml(doc.email)}</p>
              <p><strong>Phone:</strong> ${phone}</p>
              <p><strong>Message:</strong></p>
              <p style="white-space:pre-wrap">${escapeHtml(doc.message)}</p>
            `,
          })
          req.payload.logger.info(`Contact notification sent to ${to}`)
        } catch (err) {
          // Never fail the submission if the email can't be sent — it's saved regardless.
          req.payload.logger.error(`Failed to send contact notification: ${String(err)}`)
        }
      },
    ],
  },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', required: true, admin: { width: '50%' } },
        { name: 'email', type: 'email', required: true, admin: { width: '50%' } },
      ],
    },
    {
      name: 'phone',
      type: 'text',
    },
    {
      name: 'message',
      type: 'textarea',
      required: true,
    },
  ],
}
