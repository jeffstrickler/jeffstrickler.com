export const dynamic = 'force-dynamic'

import Link from 'next/link'
import React from 'react'
import { getGlobal } from '@/lib/payload'
import { mediaUrl, mediaAlt } from '@/lib/media'
import { RichText } from '@/components/RichText'
import type { HomePage as HomePageType, SiteSetting } from '@/payload-types'

export default async function HomePage() {
  const [home, settings] = await Promise.all([
    getGlobal<HomePageType>('home-page'),
    getGlobal<SiteSetting>('site-settings'),
  ])

  const photos = (home.images ?? [])
    .map((i) => ({ url: mediaUrl(i.image), alt: mediaAlt(i.image, 'Jeff Strickler') }))
    .filter((p) => p.url)

  const links =
    settings.footerLinks && settings.footerLinks.length > 0
      ? settings.footerLinks
      : [
          { label: 'Home', href: '/' },
          { label: 'Projects', href: '/projects' },
          { label: 'Thoughts', href: '/thoughts' },
        ]

  return (
    <div className="hero">
      <div className="container hero-grid">
        <div>
          <p className="eyebrow">{settings.tagline ?? 'Made in Cascadia'}</p>
          <h1>{home.heading ?? 'Hello Friend -'}</h1>
          <RichText data={home.intro} className="lead-copy" />
        </div>

        <div className={`hero-photos ${photos.length <= 1 ? 'hero-photos--single' : ''}`}>
          {photos.length > 0 ? (
            photos.map((p, i) => <img key={i} src={p.url as string} alt={p.alt} />)
          ) : (
            <div className="empty-state">Add header photos in the CMS.</div>
          )}
        </div>
      </div>

      <div className="container" style={{ marginTop: '2rem' }}>
        <h2>{home.linksHeading ?? 'All the Things'}</h2>
        <div className="home-links">
          {links.map((item) => (
            <Link
              key={`${item.label}-${item.href}`}
              href={item.href ?? '/'}
              className="home-link-card"
            >
              <span>{item.label}</span>
              <span className="arrow">→</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}