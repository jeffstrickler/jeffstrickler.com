import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'
import type { Metadata } from 'next'
import { getEntry, staticParamsFor } from '@/lib/entries'
import { formatDate } from '@/lib/format'
import { Markdown } from '@/components/Markdown'

// Static export: one page per Markdown file in src/content/posts/, nothing else.
export const dynamicParams = false
export function generateStaticParams() {
  return staticParamsFor('posts')
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const post = getEntry('posts', (await params).slug)
  if (!post) return { title: 'Not Found' }
  return { title: post.title, description: post.summary ?? undefined }
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = getEntry('posts', (await params).slug)
  if (!post) notFound()

  return (
    <section className="section">
      <div className="container">
        <article className="article">
          <Link className="back-link" href="/thoughts">
            ← All thoughts
          </Link>
          <h1>{post.title}</h1>
          {post.date && <p className="article-meta">{formatDate(post.date)}</p>}
          {post.cover && <img className="article-cover" src={post.cover} alt={post.coverAlt} />}
          <Markdown text={post.body} />
        </article>
      </div>
    </section>
  )
}
