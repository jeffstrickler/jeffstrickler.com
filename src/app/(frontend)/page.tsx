import React from 'react'
import { home } from '@/content/pages'
import { Markdown } from '@/components/Markdown'
import { PageHero } from '@/components/PageHero'

export default function HomePage() {
  return (
    <>
      <PageHero size="lg" imageUrl={home.banner.src} imageAlt={home.banner.alt} />

      <section className="hero">
        <div className="container hero-grid">
          <div>
            {home.heading && <p className="hero-greeting">{home.heading}</p>}
            <Markdown text={home.intro} />
          </div>

          <div className="hero-photos hero-photos--single">
            <img src={home.sidePhoto.src} alt={home.sidePhoto.alt} />
          </div>
        </div>
      </section>
    </>
  )
}
