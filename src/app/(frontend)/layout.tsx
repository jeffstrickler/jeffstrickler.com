import React from 'react'
import { Poppins } from 'next/font/google'
import type { Metadata } from 'next'
import './styles.css'

import { site } from '@/content/site'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-poppins',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.jeffstrickler.com'),
  title: {
    default: 'Jeff Strickler',
    template: '%s — Jeff Strickler',
  },
  description:
    'Jeff Strickler — realtor, civic leader, and lifelong tinkerer based in Walla Walla, Washington. Made in Cascadia.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>
        <Header settings={site} />
        <main className="site-main">{children}</main>
        <Footer settings={site} />
      </body>
    </html>
  )
}
