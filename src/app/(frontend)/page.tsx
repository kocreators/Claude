import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getCachedPayload } from '@/lib/getCachedPayload'
import { RenderBlocks } from '@/blocks/RenderBlocks'

// Homepage is just the Pages doc with slug "home" — same rendering path as
// every other page, so editors build it entirely from the block layout.
export const revalidate = 60

async function getHomePage() {
  const payload = await getCachedPayload()
  const result = await payload.find({ collection: 'pages', where: { slug: { equals: 'home' } }, limit: 1 })
  return result.docs[0]
}

// Uses the SEO title/description entered on the "home" page in the admin when
// they're filled in; otherwise the site-wide defaults from the layout apply.
export async function generateMetadata(): Promise<Metadata> {
  const page = await getHomePage()
  const metadata: Metadata = {}
  if (page?.meta?.title) metadata.title = { absolute: page.meta.title }
  if (page?.meta?.description) metadata.description = page.meta.description
  return metadata
}

export default async function HomePage() {
  const page = await getHomePage()

  if (!page) notFound()

  return <RenderBlocks blocks={page.layout as any[]} />
}
