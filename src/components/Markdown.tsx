import React from 'react'
import { marked } from 'marked'

/**
 * Render Markdown from src/content/ to HTML at build time. The output keeps the
 * `.richtext` wrapper the CMS's renderer used, so styles.css applies unchanged.
 * The Markdown is our own committed content, never visitor input.
 */
export function Markdown({ text, className }: { text?: string | null; className?: string }) {
  if (!text?.trim()) return null
  const html = marked.parse(text.trim(), { async: false }) as string
  return (
    <div
      className={`richtext ${className ?? ''}`.trim()}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
