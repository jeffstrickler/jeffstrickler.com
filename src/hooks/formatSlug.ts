import type { FieldHook } from 'payload'

export const slugify = (val: string): string =>
  val
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

/**
 * Generates a URL slug from `fallbackField` (e.g. the title) when the slug
 * is empty. If a slug is provided manually, it is normalized but preserved.
 */
export const formatSlugHook =
  (fallbackField: string): FieldHook =>
  ({ value, originalDoc, data }) => {
    if (typeof value === 'string' && value.length > 0) {
      return slugify(value)
    }
    const fallback = data?.[fallbackField] || originalDoc?.[fallbackField]
    if (typeof fallback === 'string' && fallback.length > 0) {
      return slugify(fallback)
    }
    return value
  }
