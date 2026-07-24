'use client'

import Link from 'next/link'
import React, { useEffect, useState } from 'react'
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

  // Transparent over the hero at the top; solid once the user scrolls.
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`site-header ${scrolled ? 'is-solid' : 'is-transparent'}`}>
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
