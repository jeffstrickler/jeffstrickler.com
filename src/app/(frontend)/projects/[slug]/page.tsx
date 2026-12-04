import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'
import type { Metadata } from 'next'
import { getEntry, staticParamsFor } from '@/lib/entries'
import { formatDate } from '@/lib/format'
import { Markdown } from '@/components/Markdown'

// Static export: one page per Markdown file in src/content/projects/.
export const dynamicParams = false
export function generateStaticParams() {
  return staticParamsFor('projects')
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const project = getEntry('projects', (await params).slug)
  if (!project) return { title: 'Not Found' }
  return { title: project.title, description: project.summary ?? undefined }
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const project = getEntry('projects', (await params).slug)
  if (!project) notFound()

  return (
    <section className="section">
      <div className="container">
        <article className="article">
          <Link className="back-link" href="/projects">
            ← All projects
          </Link>
          <h1>{project.title}</h1>
          {project.summary && <p className="lead">{project.summary}</p>}
          {project.date && <p className="article-meta">{formatDate(project.date)}</p>}
          {project.cover && (
            <img className="article-cover" src={project.cover} alt={project.coverAlt} />
          )}
          <Markdown text={project.body} />
        </article>
      </div>
    </section>
  )
}
