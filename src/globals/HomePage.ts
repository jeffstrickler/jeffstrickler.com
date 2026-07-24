import type { GlobalConfig } from 'payload'

export const HomePage: GlobalConfig = {
  slug: 'home-page',
  label: 'Home Page',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      defaultValue: 'Hello Friend -',
    },
    {
      name: 'intro',
      type: 'richText',
      admin: {
        description: 'The introductory "about" text on the home page.',
      },
    },
    {
      name: 'images',
      type: 'array',
      label: 'Header Photos',
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
      ],
    },
    {
      name: 'linksHeading',
      type: 'text',
      defaultValue: 'All the Things',
    },
  ],
}
