import React from 'react'
import type { SiteSetting } from '@/payload-types'

type Social = NonNullable<SiteSetting['social']>

const icons: Record<string, React.ReactNode> = {
  linkedin: (
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.64h.05c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.4c0-1.29-.02-2.95-1.8-2.95-1.8 0-2.07 1.4-2.07 2.85V21h-4V9Z" />
  ),
  facebook: (
    <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
  ),
  threads: (
    <path d="M16.7 11.2c-.09-.04-.18-.08-.28-.12-.16-3.02-1.8-4.75-4.57-4.77h-.04c-1.65 0-3.02.71-3.87 1.99l1.52 1.04c.63-.96 1.63-1.16 2.35-1.16h.03c.89 0 1.56.26 2 .77.31.37.52.89.63 1.54-.82-.14-1.7-.18-2.65-.12-2.66.15-4.37 1.7-4.26 3.85.06 1.09.6 2.03 1.53 2.64.79.52 1.8.77 2.86.72 1.4-.08 2.5-.61 3.26-1.59.58-.74.94-1.7 1.11-2.9.68.41 1.18.95 1.46 1.6.47 1.1.5 2.9-.98 4.37-1.29 1.29-2.85 1.85-5.2 1.87-2.6-.02-4.57-.85-5.85-2.47C4.8 16.4 4.19 14.2 4.17 11.5c.02-2.7.63-4.9 1.8-6.4C7.26 3.48 9.23 2.65 11.83 2.63c2.62.02 4.62.85 5.95 2.48.65.8 1.14 1.8 1.46 2.98l1.78-.47c-.39-1.45-1-2.7-1.85-3.73C17.5 1.75 14.98.68 11.84.65h-.01C8.7.67 6.22 1.75 4.55 3.85 3.06 5.73 2.3 8.34 2.27 11.49v.02c.03 3.15.79 5.76 2.28 7.64 1.67 2.1 4.15 3.18 7.29 3.2h.01c2.79-.02 4.76-.75 6.38-2.37 2.13-2.12 2.06-4.78 1.36-6.41-.5-1.17-1.46-2.12-2.78-2.75l-.12-.05.01-.02ZM12.2 15.9c-1.17.07-2.39-.46-2.45-1.6-.05-.85.6-1.79 2.52-1.9.22-.01.43-.02.64-.02.7 0 1.35.07 1.94.2-.22 2.75-1.51 3.26-2.65 3.32Z" />
  ),
  bluesky: (
    <path d="M5.77 3.42C8.2 5.25 10.82 8.96 12 10.96c1.18-2 3.8-5.71 6.23-7.54C19.97 2.1 22.5 1.11 22.5 4c0 .57-.33 4.83-.53 5.53-.68 2.41-3.14 3.03-5.33 2.65 3.83.65 4.8 2.81 2.7 4.97-3.99 4.1-5.74-1.03-6.19-2.34-.08-.24-.12-.35-.15-.26-.03-.09-.07.02-.15.26-.45 1.31-2.2 6.44-6.19 2.34-2.1-2.16-1.13-4.32 2.7-4.97-2.19.38-4.65-.24-5.33-2.65C3.83 8.83 3.5 4.57 3.5 4c0-2.89 2.53-1.9 4.27-.58Z" />
  ),
}

const labels: Record<string, string> = {
  linkedin: 'LinkedIn',
  facebook: 'Facebook',
  threads: 'Threads',
  bluesky: 'Bluesky',
}

export function SocialIcons({ social, className }: { social?: Social | null; className?: string }) {
  if (!social) return null
  const entries = (['linkedin', 'facebook', 'threads', 'bluesky'] as const)
    .map((key) => ({ key, url: social[key] }))
    .filter((e): e is { key: keyof Social; url: string } => Boolean(e.url))

  if (entries.length === 0) return null

  return (
    <ul className={`social ${className ?? ''}`.trim()}>
      {entries.map(({ key, url }) => (
        <li key={key}>
          <a href={url} target="_blank" rel="noopener noreferrer" aria-label={labels[key]}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
              {icons[key]}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  )
}
