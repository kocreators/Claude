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

// On desktop the page is sized to the window below the 80px site header, and
// the heading, photos and padding scale with the window height, so the whole
// thing fits on one screen without scrolling.
export default function ArkoseGiftsPage() {
  return (
    <section className="grid lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[1fr_1.15fr]">
      {/* Left: the gift */}
      <div className="flex items-center bg-[#1C1C1E] px-6 py-10 text-white md:px-10 lg:px-12 lg:py-[3vh]">
        <div className="mx-auto w-full max-w-xl">
          <p className="mb-[2.2vh] flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em]">
            <span className="h-[2px] w-6 bg-[#E01F26]" aria-hidden="true" />A gift from Arkose Labs
          </p>
          <h1 className="text-[2.25rem] normal-case leading-[1.02] tracking-tight lg:text-[clamp(2rem,5.6vh,3.25rem)]">
            Thank you for a great year.
          </h1>
          <p className="mt-[2.2vh] text-base leading-relaxed text-white/85 lg:text-[clamp(0.9rem,1.9vh,1.0625rem)]">
            To show our appreciation, we&rsquo;re sending you an Arkose Labs jacket and backpack, along with a
            bottle of wine to toast the year. Tell us where to send it and we&rsquo;ll ship it straight to your
            door.
          </p>

          <div className="mt-[3.5vh] grid grid-cols-2 gap-3">
            <figure className="overflow-hidden rounded-md bg-white">
              <div className="relative aspect-square w-full lg:aspect-auto lg:h-[clamp(140px,30vh,300px)]">
                <Image
                  src="/images/arkose-jackets.webp"
                  alt="Black Arkose Labs soft shell jackets in men's and women's fits"
                  fill
                  priority
                  sizes="(min-width: 1024px) 280px, 50vw"
                  className="object-contain"
                />
              </div>
              <figcaption className="border-t border-neutral-200 px-3 py-2 text-[13px] font-semibold text-neutral-900">
                Soft shell jacket
              </figcaption>
            </figure>
            <figure className="overflow-hidden rounded-md bg-white">
              <div className="relative aspect-square w-full lg:aspect-auto lg:h-[clamp(140px,30vh,300px)]">
                <Image
                  src="/images/arkose-backpack.webp"
                  alt="Black Brooks Brothers backpack with the Arkose Labs logo"
                  fill
                  priority
                  sizes="(min-width: 1024px) 280px, 50vw"
                  className="object-contain p-2"
                />
              </div>
              <figcaption className="border-t border-neutral-200 px-3 py-2 text-[13px] font-semibold text-neutral-900">
                Brooks Brothers backpack
              </figcaption>
            </figure>
          </div>
          <p className="mt-3 text-sm text-white/60">Plus a bottle of wine to toast the year.</p>
        </div>
      </div>

      {/* Right: the form */}
      <div className="flex items-center bg-white px-6 py-10 md:px-10 lg:px-12 lg:py-[3vh]">
        <div className="mx-auto w-full max-w-2xl">
          <h2 className="text-2xl font-extrabold normal-case tracking-tight text-neutral-900 md:text-[1.75rem]">
            Where should we send your gift?
          </h2>
          <p className="mb-5 mt-1 text-sm text-neutral-600">Takes about a minute. Fields marked * are required.</p>
          <GiftForm />
        </div>
      </div>
    </section>
  )
}
