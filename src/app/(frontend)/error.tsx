'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Container } from '@/components/Container'
import { reloadOnceForStaleDeploy } from '@/lib/recoverFromStaleDeploy'

// Catches errors thrown while rendering a page, so the header and footer stay
// up instead of Next.js swapping the whole document for its bare
// "Application error" text (which search engines then index).
export default function FrontendError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const [reloading, setReloading] = useState(false)

  useEffect(() => {
    if (reloadOnceForStaleDeploy(error)) {
      setReloading(true)
      return
    }
    console.error(error)
  }, [error])

  return (
    <section className="py-24 md:py-32">
      <Container>
        <p className="eyebrow mb-5">Kocreators</p>
        <h1 className="text-display max-w-3xl">
          {reloading ? 'Loading the latest version…' : 'Something went wrong loading this page.'}
        </h1>
        {!reloading && (
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <button type="button" onClick={() => reset()} className="btn-primary">
              Try again
            </button>
            <Link href="/" className="font-bold uppercase tracking-tight text-ink underline underline-offset-4">
              Go to the homepage
            </Link>
          </div>
        )}
      </Container>
    </section>
  )
}
