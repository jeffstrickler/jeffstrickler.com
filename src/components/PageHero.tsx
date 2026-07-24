import React from 'react'

/**
 * Full-bleed hero band shown at the very top of a page. The image (when
 * provided) spans the full width with a dark gradient over it, and the
 * eyebrow / title / subtitle are overlaid on top. With no image it falls back
 * to a brand-blue gradient so every page has a consistent hero.
 */
export function PageHero({
  title,
  eyebrow,
  subtitle,
  imageUrl,
  imageAlt = '',
  size = 'md',
}: {
  title?: string | null
  eyebrow?: string | null
  subtitle?: string | null
  imageUrl?: string | null
  imageAlt?: string
  size?: 'md' | 'lg'
}) {
  return (
    <header className={`page-hero page-hero--${size} ${imageUrl ? 'has-image' : 'no-image'}`}>
      {imageUrl && <img className="page-hero-img" src={imageUrl} alt={imageAlt} />}
      <div className="page-hero-scrim" aria-hidden="true" />
      <div className="container page-hero-content">
        {eyebrow && <p className="eyebrow page-hero-eyebrow">{eyebrow}</p>}
        {title && <h1>{title}</h1>}
        {subtitle && <p className="page-hero-subtitle">{subtitle}</p>}
      </div>
    </header>
  )
}
