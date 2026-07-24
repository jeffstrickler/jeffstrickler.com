export const dynamic = 'force-dynamic'

import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'
import type { Metadata } from 'next'
import { getPayloadClient } from '@/lib/payload'
import { mediaUrl, mediaAlt } from '@/lib/media'
import { formatDate } from '@/lib/format'
import { RichText } from '@/components/RichText'

async function getPost(slug: string) {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'posts',
    where: { slug: { equals: slug } },
    depth: 2,
    limit: 1,
    overrideAccess: false,
  })
  return docs[0] ?? null
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) return { title: 'Not Found' }
  return {
    title: post.title,
    description: post.excerpt ?? undefined,
  }
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()

  const cover = mediaUrl(post.featuredImage)

  return (
    <section className="section">
      <div className="container">
        <article className="article">
          <Link className="back-link" href="/thoughts">
            ← All thoughts
          </Link>
          <h1>{post.title}</h1>
          {post.publishedDate && (
            <p className="article-meta">{formatDate(post.publishedDate)}</p>
          )}
          {cover && (
            <img className="article-cover" src={cover} alt={mediaAlt(post.featuredImage, post.title)} />
          )}
          <RichText data={post.content} />
        </article>
      </div>
    </section>
  )
}