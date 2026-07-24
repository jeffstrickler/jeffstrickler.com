export const dynamic = 'force-dynamic'

import Link from 'next/link'
import React from 'react'
import type { Metadata } from 'next'
import { getGlobal } from '@/lib/payload'
import { mediaUrl, mediaAlt } from '@/lib/media'
import { RichText } from '@/components/RichText'
import type { WorkPage as WorkPageType } from '@/payload-types'

export const metadata: Metadata = { title: 'Work' }

export default async function WorkPage() {
  const data = await getGlobal<WorkPageType>('work-page')
  const heroUrl = mediaUrl(data.heroImage)

  return (
    <>
      <section className="page-header">
        <div className="container">
          <p className="eyebrow">Experience</p>
          <h1>{data.heading ?? 'Work'}</h1>
          {heroUrl && (
            <img className="hero-image" src={heroUrl} alt={mediaAlt(data.heroImage, 'Jeff Strickler at work')} />
          )}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          {(data.entries ?? []).map((entry, i) => {
            const url = mediaUrl(entry.image)
            const hasCta = entry.cta?.label && entry.cta?.href
            return (
              <article className={`work-entry ${i % 2 === 1 ? 'reverse' : ''}`} key={i}>
                <div>
                  {entry.period && <p className="work-period">{entry.period}</p>}
                  <h2>{entry.title}</h2>
                  <RichText data={entry.body} />
                  {hasCta && (
                    <Link className="btn" href={entry.cta!.href!}>
                      {entry.cta!.label}
                    </Link>
                  )}
                </div>
                {url && (
                  <div className="work-media">
                    <img src={url} alt={mediaAlt(entry.image, entry.title ?? 'Work')} />
                  </div>
                )}
              </article>
            )
          })}
        </div>
      </section>
    </>
  )
}