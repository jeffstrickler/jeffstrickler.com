// Read Markdown entries (posts, projects) from src/content/<kind>/ at build time.
// The format is described in src/content/posts/README.md.
import fs from 'node:fs'
import path from 'node:path'

export type Entry = {
  slug: string
  title: string
  date: string | null
  /** `excerpt` for posts, `tagline` for projects. */
  summary: string | null
  cover: string | null
  coverAlt: string
  body: string
}

const dirFor = (kind: 'posts' | 'projects') => path.join(process.cwd(), 'src', 'content', kind)

/** Minimal front matter: `key: value` lines between `---` fences. */
export function parseEntry(slug: string, raw: string): Entry & { draft: boolean } {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw)
  if (!m) throw new Error(`${slug}: missing front matter (--- ... ---)`)
  const meta: Record<string, string> = {}
  for (const line of m[1].split(/\r?\n/)) {
    const kv = /^([A-Za-z]+):\s*(.*)$/.exec(line.trim())
    if (kv) meta[kv[1]] = kv[2].replace(/^(['"])(.*)\1$/, '$2')
  }
  if (!meta.title) throw new Error(`${slug}: front matter needs a title`)
  return {
    slug,
    title: meta.title,
    date: meta.date || null,
    summary: meta.excerpt || meta.tagline || null,
    cover: meta.cover || null,
    coverAlt: meta.coverAlt || meta.title,
    body: m[2].trim(),
    draft: meta.draft === 'true',
  }
}

/** Published entries, newest first. */
export function getEntries(kind: 'posts' | 'projects'): Entry[] {
  const dir = dirFor(kind)
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md') && f.toLowerCase() !== 'readme.md')
    .map((f) => parseEntry(f.replace(/\.md$/, ''), fs.readFileSync(path.join(dir, f), 'utf8')))
    .filter((e) => !e.draft)
    .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''))
}

/**
 * generateStaticParams for /thoughts/[slug] and /projects/[slug].
 *
 * `output: 'export'` refuses to build a dynamic route whose params list is
 * EMPTY ("missing generateStaticParams()"), and there are no posts yet. So an
 * empty folder yields one placeholder slug, which matches no entry and renders
 * the 404 page; it disappears as soon as a real entry exists.
 */
export const NO_ENTRIES_SLUG = '_none'
export function staticParamsFor(kind: 'posts' | 'projects'): { slug: string }[] {
  const slugs = getEntries(kind).map((e) => ({ slug: e.slug }))
  return slugs.length ? slugs : [{ slug: NO_ENTRIES_SLUG }]
}

export function getEntry(kind: 'posts' | 'projects', slug: string): Entry | null {
  return getEntries(kind).find((e) => e.slug === slug) ?? null
}
