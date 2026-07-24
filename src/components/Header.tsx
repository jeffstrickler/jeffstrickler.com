import Link from 'next/link'
import React from 'react'
import type { SiteSetting } from '@/payload-types'

const fallbackNav = [
  { label: 'Home', href: '/' },
  { label: 'Thoughts', href: '/thoughts' },
  { label: 'Community', href: '/community' },
  { label: 'Work', href: '/work' },
  { label: 'Connect', href: '/contact-us' },
]

export function Header({ settings }: { settings: SiteSetting }) {
  const nav = settings.nav && settings.nav.length > 0 ? settings.nav : fallbackNav

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand">
          {settings.siteTitle ?? 'Jeff Strickler'}
        </Link>
        <nav aria-label="Primary">
          <ul className="nav-list">
            {nav.map((item) => (
              <li key={`${item.label}-${item.href}`}>
                <Link href={item.href ?? '/'}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
