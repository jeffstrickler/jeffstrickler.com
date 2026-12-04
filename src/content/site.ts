// Site-wide settings: header, footer and contact details.
//
// This file (and the rest of src/content/) replaced the Payload CMS in Dec 2026.
// Edit it, commit, push to main, and Render rebuilds the site in a minute or two.

export const site = {
  siteTitle: 'Jeff Strickler',
  tagline: 'Made in Cascadia',
  phone: '509.540.5027',
  email: 'contact@jeffstrickler.com',
  social: {
    linkedin: 'https://www.linkedin.com/in/jeffstrickler',
    facebook: 'https://www.facebook.com/jeffstrickler',
    threads: 'https://www.threads.com/@jeffstricklerww',
    bluesky: 'https://bsky.app/profile/jeffstrickler.bsky.social',
  },
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Thoughts', href: '/thoughts' },
    { label: 'Community', href: '/community' },
    { label: 'Work', href: '/work' },
    { label: 'Connect', href: '/contact-us' },
  ],
  footerLinks: [
    { label: 'Home', href: '/' },
    { label: 'Thoughts', href: '/thoughts' },
    { label: 'Community', href: '/community' },
    { label: 'Work', href: '/work' },
  ],
}

export type Site = typeof site
export type Social = Site['social']

/** An image in public/media/. */
export type Image = { src: string; alt: string }
