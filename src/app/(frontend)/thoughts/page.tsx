export const dynamic = 'force-dynamic'

import Link from 'next/link'
import React from 'react'
import type { Metadata } from 'next'
import { getPayloadClient } from '@/lib/payload'
import { mediaUrl, mediaAlt } from '@/lib/media'
import { formatDate } from '@/lib/format'
import { PageHero } from '@/components/PageHero'

export const metadata: Metadata = { title: 'Thoughts' }

export default async function ThoughtsPage() {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'posts',
    sort: '-publishedDate',
    depth: 1,
    limit: 100,
    overrideAccess: false,
  })

  return (
    <>
      <PageHero
        eyebrow="The Blog"
        title="Thoughts"
        subtitle="This is the place where I share my thoughts."
      />

      <section className="section">
        <div className="container">
          {docs.length === 0 ? (
            <div className="empty-state">No posts yet — check back soon.</div>
          ) : (
            <div className="card-grid">
              {docs.map((post) => {
                const url = mediaUrl(post.featuredImage)
                return (
                  <Link className="card" key={post.id} href={`/thoughts/${post.slug}`}>
                    {url && (
                      <img
                        className="card-media"
                        src={url}
                        alt={mediaAlt(post.featuredImage, post.title)}
                      />
                    )}
                    <div className="card-body">
                      {post.publishedDate && (
                        <span className="card-date">{formatDate(post.publishedDate)}</span>
                      )}
                      <h3>{post.title}</h3>
                      {post.excerpt && <p>{post.excerpt}</p>}
                    </div>
                  </Link>
                )
              })}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
