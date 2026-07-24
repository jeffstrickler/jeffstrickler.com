import type { Media } from '@/payload-types'

type MediaField = number | Media | null | undefined

/** Resolve a Payload upload relation to its URL (returns null if unpopulated). */
export const mediaUrl = (m: MediaField): string | null => {
  if (m && typeof m === 'object' && 'url' in m && m.url) return m.url
  return null
}

export const mediaAlt = (m: MediaField, fallback = ''): string => {
  if (m && typeof m === 'object' && 'alt' in m && m.alt) return m.alt
  return fallback
}
