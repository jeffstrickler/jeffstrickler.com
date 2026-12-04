import Link from 'next/link'
import React from 'react'
import type { Site } from '@/content/site'
import { SocialIcons } from './SocialIcons'
import { CurrentYear } from './CurrentYear'

const fallbackFooterLinks = [
  { label: 'Home', href: '/' },
  { label: 'Thoughts', href: '/thoughts' },
  { label: 'Community', href: '/community' },
  { label: 'Work', href: '/work' },
]

export function Footer({ settings }: { settings: Site }) {
  const links =
    settings.footerLinks && settings.footerLinks.length > 0
      ? settings.footerLinks
      : fallbackFooterLinks

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-col">
          <p className="footer-heading">Get in touch</p>
          {settings.phone && (
            <p>
              <a href={`tel:${settings.phone.replace(/[^0-9+]/g, '')}`}>{settings.phone}</a>
            </p>
          )}
          {settings.email && (
            <p>
              <a href={`mailto:${settings.email}`}>{settings.email}</a>
            </p>
          )}
          <SocialIcons social={settings.social} />
        </div>

        <div className="footer-col">
          <p className="footer-heading">All the Things</p>
          <ul className="footer-links">
            {links.map((item) => (
              <li key={`${item.label}-${item.href}`}>
                <Link href={item.href ?? '/'}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>{settings.tagline ?? 'Made in Cascadia'}</span>
        <span>
          © <CurrentYear /> {settings.siteTitle ?? 'Jeff Strickler'}
        </span>
      </div>
    </footer>
  )
}
