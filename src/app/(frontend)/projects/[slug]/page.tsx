export const dynamic = 'force-dynamic'

import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'
import type { Metadata } from 'next'
import { getPayloadClient } from '@/lib/payload'
import { mediaUrl, mediaAlt } from '@/lib/media'
import { formatDate } from '@/lib/format'
import { RichText } from '@/components/RichText'

async function getProject(slug: string) {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'projects',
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
  const project = await getProject(slug)
  if (!project) return { title: 'Not Found' }
  return {
    title: project.title,
    description: project.tagline ?? undefined,
  }
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = await getProject(slug)
  if (!project) notFound()

  const cover = mediaUrl(project.coverImage)

  return (
    <section className="section">
      <div className="container">
        <article className="article">
          <Link className="back-link" href="/projects">
            ← All projects
          </Link>
          <h1>{project.title}</h1>
          {project.tagline && <p className="lead">{project.tagline}</p>}
          {project.date && <p className="article-meta">{formatDate(project.date)}</p>}
          {cover && (
            <img className="article-cover" src={cover} alt={mediaAlt(project.coverImage, project.title)} />
          )}
          <RichText data={project.content} />
        </article>
      </div>
    </section>
  )
}