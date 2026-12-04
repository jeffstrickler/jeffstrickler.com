import Link from 'next/link'
import React from 'react'
import type { Metadata } from 'next'
import { getEntries } from '@/lib/entries'
import { formatDate } from '@/lib/format'
import { PageHero } from '@/components/PageHero'

export const metadata: Metadata = { title: 'Projects' }

export default function ProjectsPage() {
  const projects = getEntries('projects')

  return (
    <>
      <PageHero eyebrow="Passions & Experiments" title="Projects" />

      <section className="section">
        <div className="container">
          {projects.length === 0 ? (
            <div className="empty-state">No projects yet.</div>
          ) : (
            <div className="card-grid">
              {projects.map((project) => (
                <Link className="card" key={project.slug} href={`/projects/${project.slug}`}>
                  {project.cover && (
                    <img className="card-media" src={project.cover} alt={project.coverAlt} />
                  )}
                  <div className="card-body">
                    {project.date && <span className="card-date">{formatDate(project.date)}</span>}
                    <h3>{project.title}</h3>
                    {project.summary && <p>{project.summary}</p>}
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
