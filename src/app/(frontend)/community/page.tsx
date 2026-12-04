import React from 'react'
import type { Metadata } from 'next'
import { community } from '@/content/pages'
import { PageHero } from '@/components/PageHero'

export const metadata: Metadata = { title: 'Community' }

export default function CommunityPage() {
  return (
    <>
      <PageHero
        eyebrow={community.subheading}
        title={community.heading}
        imageUrl={community.hero.src}
        imageAlt={community.hero.alt}
      />

      <section className="section section--warm">
        <div className="container">
          <div className="group-grid">
            {community.groups.map((group) => {
              const linkUrl = group.link?.url
              const isExternal = linkUrl?.startsWith('http')
              return (
                <div className="group-card" key={group.title}>
                  <h3>{group.title}</h3>
                  {group.description && <p className="group-desc">{group.description}</p>}
                  {group.items.length > 0 && (
                    <ul>
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                  {linkUrl && (
                    <a
                      className="group-link"
                      href={linkUrl}
                      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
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
