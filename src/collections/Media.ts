import type { CollectionConfig } from 'payload'

// In production (e.g. Render) point MEDIA_DIR at a persistent disk so uploads
// survive redeploys. Locally it defaults to ./media at the project root.
const staticDir = process.env.MEDIA_DIR || undefined

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      admin: {
        description: 'Describe the image for screen readers and SEO.',
      },
    },
    {
      name: 'caption',
      type: 'text',
    },
  ],
  upload: {
    ...(staticDir ? { staticDir } : {}),
    imageSizes: [
      { name: 'thumbnail', width: 400 },
      { name: 'card', width: 768 },
      { name: 'feature', width: 1400 },
    ],
    focalPoint: true,
  },
}
