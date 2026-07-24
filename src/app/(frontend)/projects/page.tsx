export const dynamic = 'force-dynamic'

import Link from 'next/link'
import React from 'react'
import type { Metadata } from 'next'
import { getPayloadClient } from '@/lib/payload'
import { mediaUrl, mediaAlt } from '@/lib/media'
import { formatDate } from '@/lib/format'
import { PageHero } from '@/components/PageHero'

export const metadata: Metadata = { title: 'Projects' }

export default async function ProjectsPage() {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'projects',
    sort: '-date',
    depth: 1,
    limit: 100,
    overrideAccess: false,
  })

  return (
    <>
      <PageHero eyebrow="Passions & Experiments" title="Projects" />

      <section className="section">
        <div className="container">
          {docs.length === 0 ? (
            <div className="empty-state">No projects yet.</div>
          ) : (
            <div className="card-grid">
              {docs.map((project) => {
                const url = mediaUrl(project.coverImage)
                return (
                  <Link className="card" key={project.id} href={`/projects/${project.slug}`}>
                    {url && (
                      <img
                        className="card-media"
                        src={url}
                        alt={mediaAlt(project.coverImage, project.title)}
                      />
                    )}
                    <div className="card-body">
                      {project.date && <span className="card-date">{formatDate(project.date)}</span>}
                      <h3>{project.title}</h3>
                      {project.tagline && <p>{project.tagline}</p>}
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
