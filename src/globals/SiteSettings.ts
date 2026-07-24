import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site Settings',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'siteTitle',
      type: 'text',
      defaultValue: 'Jeff Strickler',
    },
    {
      name: 'tagline',
      type: 'text',
      defaultValue: 'Made in Cascadia',
    },
    {
      type: 'row',
      fields: [
        {
          name: 'phone',
          type: 'text',
          admin: { width: '50%' },
        },
        {
          name: 'email',
          type: 'text',
          admin: { width: '50%' },
        },
      ],
    },
    {
      name: 'social',
      type: 'group',
      label: 'Social Links',
      fields: [
        { name: 'linkedin', type: 'text', label: 'LinkedIn URL' },
        { name: 'facebook', type: 'text', label: 'Facebook URL' },
        { name: 'threads', type: 'text', label: 'Threads URL' },
        { name: 'bluesky', type: 'text', label: 'Bluesky URL' },
      ],
    },
    {
      name: 'nav',
      type: 'array',
      label: 'Primary Navigation',
      admin: {
        description: 'Header navigation links, in order.',
      },
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'href', type: 'text', required: true },
      ],
    },
    {
      name: 'footerLinks',
      type: 'array',
      label: '"All the Things" Footer Links',
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'href', type: 'text', required: true },
      ],
    },
  ],
}
