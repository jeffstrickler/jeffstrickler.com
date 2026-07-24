import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../payload.config'

/**
 * Surgical, idempotent update: sets ONLY the site-settings footerLinks field,
 * leaving every other setting (tagline, nav, contact, etc.) untouched.
 * Run with: npm run payload -- run src/seed/update-footer-links.ts
 */
const payload = await getPayload({ config })

await payload.updateGlobal({
  slug: 'site-settings',
  data: {
    footerLinks: [
      { label: 'Home', href: '/' },
      { label: 'Thoughts', href: '/thoughts' },
      { label: 'Community', href: '/community' },
      { label: 'Work', href: '/work' },
    ],
  },
})

payload.logger.info('Updated site-settings footerLinks.')
process.exit(0)
