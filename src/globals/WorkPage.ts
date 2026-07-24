import type { GlobalConfig } from 'payload'

export const WorkPage: GlobalConfig = {
  slug: 'work-page',
  label: 'Work Page',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      defaultValue: 'Work',
    },
    {
      name: 'heroImage',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'entries',
      type: 'array',
      label: 'Work Entries',
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'title',
              type: 'text',
              required: true,
              admin: { width: '60%' },
            },
            {
              name: 'period',
              type: 'text',
              admin: { width: '40%', description: 'e.g. "2020 - Present"' },
            },
          ],
        },
        {
          name: 'body',
          type: 'richText',
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
        },
        {
          name: 'cta',
          type: 'group',
          label: 'Call to Action (optional)',
          fields: [
            { name: 'label', type: 'text' },
            { name: 'href', type: 'text' },
          ],
        },
      ],
    },
  ],
}
