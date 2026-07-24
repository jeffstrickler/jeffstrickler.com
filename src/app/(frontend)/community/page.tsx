export const dynamic = 'force-dynamic'

import React from 'react'
import type { Metadata } from 'next'
import { getGlobal } from '@/lib/payload'
import { mediaUrl, mediaAlt } from '@/lib/media'
import type { CommunityPage as CommunityPageType } from '@/payload-types'

export const metadata: Metadata = { title: 'Community' }

export default async function CommunityPage() {
  const data = await getGlobal<CommunityPageType>('community-page')
  const heroUrl = mediaUrl(data.heroImage)

  return (
    <>
      <section className="page-header">
        <div className="container">
          <p className="eyebrow">{data.subheading ?? 'Ways I Support My Community'}</p>
          <h1>{data.heading ?? 'Community'}</h1>
          {heroUrl && (
            <img className="hero-image" src={heroUrl} alt={mediaAlt(data.heroImage, 'Community')} />
          )}
        </div>
      </section>

      <section className="section section--warm">
        <div className="container">
          <div className="group-grid">
            {(data.groups ?? []).map((group, gi) => (
              <div className="group-card" key={gi}>
                <h3>{group.title}</h3>
                <ul>
                  {(group.items ?? []).map((item, ii) => (
                    <li key={ii}>{item.role}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}