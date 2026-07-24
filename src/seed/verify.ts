import 'dotenv/config'
import fs from 'fs'
import { getPayload } from 'payload'
import config from '../payload.config'

/**
 * Read-only report of whatever database DATABASE_URL points at, plus the media
 * directory backing it. Safe to run against production — it never writes.
 *
 *   npm run seed:verify
 */
const payload = await getPayload({ config })

const host = (() => {
  try {
    return new URL(process.env.DATABASE_URL || '').host
  } catch {
    return 'unknown'
  }
})()

const mediaDir = process.env.MEDIA_DIR || './media'

console.log('\n─────────── content report ───────────')
console.log(`database : ${host}`)
console.log(`mediaDir : ${mediaDir}`)

const collections = ['media', 'posts', 'projects', 'users', 'contact-submissions'] as const
for (const slug of collections) {
  try {
    const { totalDocs } = await payload.count({ collection: slug as never })
    console.log(`  ${slug.padEnd(20)} ${totalDocs}`)
  } catch {
    console.log(`  ${slug.padEnd(20)} (unavailable)`)
  }
}

const globals = [
  'site-settings',
  'home-page',
  'community-page',
  'work-page',
  'thoughts-page',
  'contact-page',
] as const
console.log('  globals:')
for (const slug of globals) {
  try {
    const doc = (await payload.findGlobal({ slug: slug as never, depth: 0 })) as Record<
      string,
      unknown
    >
    const label = (doc.heading as string) ?? (doc.siteTitle as string) ?? '(set)'
    console.log(`    ${slug.padEnd(18)} ${label}`)
  } catch {
    console.log(`    ${slug.padEnd(18)} (missing)`)
  }
}

// Every media doc needs its file present on disk, or the site renders broken images.
const { docs } = await payload.find({ collection: 'media', limit: 500, depth: 0 })
const missing = docs.filter((d) => {
  const f = (d as { filename?: string }).filename
  return !f || !fs.existsSync(`${mediaDir}/${f}`)
})
console.log(`  media files on disk: ${docs.length - missing.length}/${docs.length}`)
if (missing.length) {
  console.log('  ⚠ MISSING FILES (re-run the seed on the machine that owns this disk):')
  for (const d of missing) console.log(`      ${(d as { filename?: string }).filename}`)
}
console.log('──────────────────────────────────────\n')

process.exit(missing.length ? 1 : 0)
