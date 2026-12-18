import type { Metadata } from 'next'
import Image from 'next/image'
import { GiftForm } from './GiftForm'

// Unlisted client gift page: not in the nav or sitemap (static route, not a
// Payload page), and noindex so it stays out of search results.
export const metadata: Metadata = {
  title: 'A Gift From Arkose Labs',
  description: 'Tell us where to send your Arkose Labs jacket, backpack and wine.',
  robots: { index: false, follow: false },
}

export default function ArkoseGiftsPage() {
  return (
    <section className="grid lg:min-h-[calc(100vh-80px)] lg:grid-cols-[1.1fr_1fr]">
      {/* Left: the gift */}
      <div className="bg-[#1C1C1E] px-6 py-14 text-white md:px-12 lg:px-16 lg:py-20">
        <div className="mx-auto max-w-xl lg:sticky lg:top-24">
          <p className="mb-6 flex items-center gap-4 text-[13px] font-bold uppercase tracking-[0.18em]">
            <span className="h-[2px] w-7 bg-[#E01F26]" aria-hidden="true" />A gift from Arkose Labs
          </p>
          <h1 className="text-[2.75rem] font-black leading-[1.02] tracking-tight md:text-6xl">
            Thank you for a great year.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-white/85">
            To show our appreciation, we&rsquo;re sending you an Arkose Labs jacket and backpack, along with a
            bottle of wine to toast the year. Tell us where to send it and we&rsquo;ll ship it straight to your
            door.
          </p>

          <div className="mt-12 grid grid-cols-2 gap-4">
            <figure className="overflow-hidden rounded-md bg-white">
              <Image
                src="/images/arkose-jackets.webp"
                alt="Black Arkose Labs soft shell jackets in men's and women's fits"
                width={1800}
                height={1800}
                priority
                sizes="(min-width: 1024px) 280px, 50vw"
                className="aspect-square h-auto w-full object-cover"
              />
              <figcaption className="border-t border-neutral-200 px-4 py-3 text-sm font-semibold text-neutral-900">
                Soft shell jacket
              </figcaption>
            </figure>
            <figure className="overflow-hidden rounded-md bg-white">
              <Image
                src="/images/arkose-backpack.webp"
                alt="Black Brooks Brothers backpack with the Arkose Labs logo"
                width={958}
                height={1100}
                priority
                sizes="(min-width: 1024px) 280px, 50vw"
                className="aspect-square h-auto w-full object-contain p-3"
              />
              <figcaption className="border-t border-neutral-200 px-4 py-3 text-sm font-semibold text-neutral-900">
                Brooks Brothers backpack
              </figcaption>
            </figure>
          </div>
          <p className="mt-4 text-sm text-white/60">Plus a bottle of wine to toast the year.</p>
        </div>
      </div>

      {/* Right: the form */}
      <div className="bg-white px-6 py-14 md:px-12 lg:px-16 lg:py-20">
        <div className="mx-auto max-w-xl">
          <h2 className="text-3xl font-extrabold tracking-tight text-neutral-900 md:text-[2.1rem]">
            Where should we send your gift?
          </h2>
          <p className="mb-8 mt-2 text-neutral-600">Takes about a minute. Fields marked * are required.</p>
          <GiftForm />
        </div>
      </div>
    </section>
  )
}
