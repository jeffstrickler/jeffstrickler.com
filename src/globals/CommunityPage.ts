import type { GlobalConfig } from 'payload'

export const CommunityPage: GlobalConfig = {
  slug: 'community-page',
  label: 'Community Page',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      defaultValue: 'Community',
    },
    {
      name: 'subheading',
      type: 'text',
      defaultValue: 'Ways I Support My Community',
    },
    {
      name: 'heroImage',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'groups',
      type: 'array',
      label: 'Involvement Groups',
      admin: {
        description: 'Each group is a titled list of roles or memberships.',
      },
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
          admin: {
            description: 'Optional intro text for the box (shown above any list).',
          },
        },
        {
          name: 'items',
          type: 'array',
          fields: [
            {
              name: 'role',
              type: 'text',
              required: true,
            },
          ],
        },
        {
          name: 'link',
          type: 'group',
          label: 'Optional Link',
          fields: [
            { name: 'label', type: 'text' },
            { name: 'url', type: 'text' },
          ],
        },
      ],
    },
  ],
}
