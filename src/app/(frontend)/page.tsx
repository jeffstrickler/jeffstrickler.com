export const dynamic = 'force-dynamic'

import Link from 'next/link'
import React from 'react'
import { getGlobal } from '@/lib/payload'
import { mediaUrl, mediaAlt } from '@/lib/media'
import { RichText } from '@/components/RichText'
import { PageHero } from '@/components/PageHero'
import type { HomePage as HomePageType, SiteSetting } from '@/payload-types'

export default async function HomePage() {
  const [home, settings] = await Promise.all([
    getGlobal<HomePageType>('home-page'),
    getGlobal<SiteSetting>('site-settings'),
  ])

  const photos = (home.images ?? [])
    .map((i) => ({ url: mediaUrl(i.image), alt: mediaAlt(i.image, 'Jeff Strickler') }))
    .filter((p): p is { url: string; alt: string } => Boolean(p.url))

  const banner = photos[0]
  const sidePhoto = photos[1]

  const links =
    settings.footerLinks && settings.footerLinks.length > 0
      ? settings.footerLinks
      : [
          { label: 'Home', href: '/' },
          { label: 'Projects', href: '/projects' },
          { label: 'Thoughts', href: '/thoughts' },
        ]

  return (
    <>
      <PageHero
        size="lg"
        eyebrow={settings.tagline ?? 'Made in Cascadia'}
        title={home.heading ?? 'Hello Friend -'}
        imageUrl={banner?.url}
        imageAlt={banner?.alt ?? 'Jeff Strickler'}
      />

      <section className="hero">
        <div className="container hero-grid">
          <div>
            <RichText data={home.intro} />
          </div>

          {sidePhoto && (
            <div className="hero-photos hero-photos--single">
              <img src={sidePhoto.url} alt={sidePhoto.alt} />
            </div>
          )}
        </div>

        <div className="container home-links-wrap">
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
      </section>
    </>
  )
}
