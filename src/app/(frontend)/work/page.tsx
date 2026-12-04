import Link from 'next/link'
import React from 'react'
import type { Metadata } from 'next'
import { work } from '@/content/pages'
import { Markdown } from '@/components/Markdown'
import { PageHero } from '@/components/PageHero'

export const metadata: Metadata = { title: 'Work' }

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Experience"
        title={work.heading}
        imageUrl={work.hero.src}
        imageAlt={work.hero.alt}
      />

      <section className="section">
        <div className="container">
          {work.entries.map((entry, i) => (
            <article className={`work-entry ${i % 2 === 1 ? 'reverse' : ''}`} key={entry.title}>
              <div>
                {entry.period && <p className="work-period">{entry.period}</p>}
                <h2>{entry.title}</h2>
                <Markdown text={entry.body} />
                {entry.cta && (
                  <Link className="btn" href={entry.cta.href}>
                    {entry.cta.label}
                  </Link>
                )}
              </div>
              <div className="work-media">
                <img src={entry.image.src} alt={entry.image.alt} />
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
