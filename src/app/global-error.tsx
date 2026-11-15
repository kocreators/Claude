'use client'

import { useEffect } from 'react'
import { reloadOnceForStaleDeploy } from '@/lib/recoverFromStaleDeploy'

// Last-resort boundary for errors in a root layout (header, footer, scripts).
// It replaces the whole document, so it carries its own <html> and <body> and
// the site's name and description, rather than Next.js's bare
// "Application error" text.
export default function GlobalError({ error }: { error: Error & { digest?: string } }) {
  useEffect(() => {
    if (!reloadOnceForStaleDeploy(error)) console.error(error)
  }, [error])

  return (
    <html lang="en">
      <head>
        <title>Kocreators — Custom Team Apparel &amp; Merchandise</title>
      </head>
      <body style={{ fontFamily: 'system-ui, sans-serif', margin: 0, padding: '4rem 1.5rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '1.75rem', marginBottom: '0.75rem' }}>Kocreators</h1>
        <p style={{ maxWidth: '32rem', margin: '0 auto 1.5rem', lineHeight: 1.5 }}>
          Custom team apparel, promotional merchandise, and brand stores. This page didn&apos;t load correctly.
        </p>
        <a href="/" style={{ fontWeight: 700 }}>
          Reload Kocreators
        </a>
      </body>
    </html>
  )
}
