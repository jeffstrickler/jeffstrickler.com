export const dynamic = 'force-dynamic'

import React from 'react'
import { getGlobal } from '@/lib/payload'
import { mediaUrl, mediaAlt } from '@/lib/media'
import { RichText } from '@/components/RichText'
import { PageHero } from '@/components/PageHero'
import type { HomePage as HomePageType } from '@/payload-types'

export default async function HomePage() {
  const home = await getGlobal<HomePageType>('home-page')

  const photos = (home.images ?? [])
    .map((i) => ({ url: mediaUrl(i.image), alt: mediaAlt(i.image, 'Jeff Strickler') }))
    .filter((p): p is { url: string; alt: string } => Boolean(p.url))

  const banner = photos[0]
  const sidePhoto = photos[1]

  return (
    <>
      <PageHero
        size="lg"
        imageUrl={banner?.url}
        imageAlt={banner?.alt ?? 'Jeff Strickler'}
      />

      <section className="hero">
        <div className="container hero-grid">
          <div>
            {home.heading && <p className="hero-greeting">{home.heading}</p>}
            <RichText data={home.intro} />
          </div>

          {sidePhoto && (
            <div className="hero-photos hero-photos--single">
              <img src={sidePhoto.url} alt={sidePhoto.alt} />
            </div>
          )}
        </div>
      </section>
    </>
  )
}
