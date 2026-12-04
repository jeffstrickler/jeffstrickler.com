import Link from 'next/link'
import React from 'react'
import type { Metadata } from 'next'
import { thoughts } from '@/content/pages'
import { getEntries } from '@/lib/entries'
import { formatDate } from '@/lib/format'
import { PageHero } from '@/components/PageHero'

export const metadata: Metadata = { title: 'Thoughts' }

export default function ThoughtsPage() {
  const posts = getEntries('posts')

  return (
    <>
      <PageHero
        title={thoughts.heading}
        subtitle={thoughts.subtitle}
        imageUrl={thoughts.hero.src}
        imageAlt={thoughts.hero.alt}
      />

      <section className="section">
        <div className="container">
          {posts.length === 0 ? (
            <div className="empty-state">No posts yet — check back soon.</div>
          ) : (
            <div className="card-grid">
              {posts.map((post) => (
                <Link className="card" key={post.slug} href={`/thoughts/${post.slug}`}>
                  {post.cover && <img className="card-media" src={post.cover} alt={post.coverAlt} />}
                  <div className="card-body">
                    {post.date && <span className="card-date">{formatDate(post.date)}</span>}
                    <h3>{post.title}</h3>
                    {post.summary && <p>{post.summary}</p>}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
