import type { GlobalConfig } from 'payload'

export const ThoughtsPage: GlobalConfig = {
  slug: 'thoughts-page',
  label: 'Thoughts Page',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      defaultValue: 'Thoughts',
    },
    {
      name: 'subtitle',
      type: 'text',
      defaultValue: 'This is the place where I share my thoughts.',
    },
    {
      name: 'heroImage',
      type: 'upload',
      relationTo: 'media',
    },
  ],
}
