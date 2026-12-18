import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { GoogleTagManager } from '@/components/GoogleTagManager'
import '../(frontend)/globals.css'

// Root layout for standalone client gift pages (e.g. /arkosegifts). Same
// fonts, styles and analytics as the main site, but no Kocreators header,
// footer or chat widget, so the page reads as the client's own.
const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.kocreators.com'),
  robots: { index: false, follow: false },
}

export default function GiftsLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <GoogleTagManager />
        <main>{children}</main>
      </body>
    </html>
  )
}
