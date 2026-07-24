export const dynamic = 'force-dynamic'

import React from 'react'
import type { Metadata } from 'next'
import { getGlobal } from '@/lib/payload'
import { mediaUrl, mediaAlt } from '@/lib/media'
import { PageHero } from '@/components/PageHero'
import type { CommunityPage as CommunityPageType } from '@/payload-types'

export const metadata: Metadata = { title: 'Community' }

export default async function CommunityPage() {
  const data = await getGlobal<CommunityPageType>('community-page')

  return (
    <>
      <PageHero
        eyebrow={data.subheading ?? 'Ways I Support My Community'}
        title={data.heading ?? 'Community'}
        imageUrl={mediaUrl(data.heroImage)}
        imageAlt={mediaAlt(data.heroImage, 'Community')}
      />

      <section className="section section--warm">
        <div className="container">
          <div className="group-grid">
            {(data.groups ?? []).map((group, gi) => {
              const items = group.items ?? []
              const linkUrl = group.link?.url
              const isExternal = linkUrl?.startsWith('http')
              return (
                <div className="group-card" key={gi}>
                  <h3>{group.title}</h3>
                  {group.description && <p className="group-desc">{group.description}</p>}
                  {items.length > 0 && (
                    <ul>
                      {items.map((item, ii) => (
                        <li key={ii}>{item.role}</li>
                      ))}
                    </ul>
                  )}
                  {linkUrl && (
                    <a
                      className="group-link"
                      href={linkUrl}
                      {...(isExternal
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                    >
                      {group.link?.label || 'Learn more'} →
                    </a>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
