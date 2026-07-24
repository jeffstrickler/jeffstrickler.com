import type { GlobalConfig } from 'payload'

export const ContactPage: GlobalConfig = {
  slug: 'contact-page',
  label: 'Contact Page',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      defaultValue: "Let's Connect",
    },
    {
      name: 'subheading',
      type: 'textarea',
      defaultValue:
        'Interested in real estate, civic issues, or one of my projects? Send me a message and let’s connect.',
    },
    {
      name: 'submitLabel',
      type: 'text',
      defaultValue: 'Send',
    },
    {
      name: 'successMessage',
      type: 'text',
      defaultValue: 'Thanks for reaching out — I’ll be in touch soon.',
    },
  ],
}
