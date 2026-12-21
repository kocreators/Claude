// Print & signage prices for /services/print-signage.
//
// The prices come from KodaFlow (our internal app), the same numbers our reps
// quote from: gotprint.com's listed price + our 12% markup. KodaFlow is the one
// place they're kept; this site just shows them. The fetch is cached for about a
// month, so a price change in KodaFlow shows up here within 30 days (or right
// away after a redeploy).

// Bump FEED_VERSION when the feed's shape changes, so the month-long cache starts fresh.
const FEED_VERSION = '2'
const PRINT_PRICES_URL =
  (process.env.PRINT_PRICES_URL || 'https://kodaflow.kocreators.com/api/users?action=print-prices') + `&v=${FEED_VERSION}`

const ONE_MONTH = 60 * 60 * 24 * 30

export type PriceRow = {
  option: string
  side: string
  tier: 'Economy' | 'Value' | 'Premium' | null
  regular: Record<string, number | null>
  rush: Record<string, number | null> | null
  days?: { standard: string | null; rush: string | null }
}

export type PrintProduct = {
  key: string
  label: string
  base: string
  note: string
  optionLabel: string
  hasTiers: boolean
  qtys: number[]
  rows: PriceRow[]
}

export type PrintPrices = { updated: string; note: string; productionNote?: string; products: PrintProduct[] }

export async function getPrintPrices(): Promise<PrintPrices | null> {
  try {
    const res = await fetch(PRINT_PRICES_URL, { next: { revalidate: ONE_MONTH } })
    if (!res.ok) return null
    const data = (await res.json()) as PrintPrices
    return Array.isArray(data?.products) && data.products.length ? data : null
  } catch (err) {
    console.error('[print-prices]', err)
    return null // the page still renders; the tiles just aren't clickable
  }
}

// Which price sheets each tile on the Print & Signage page opens. Matched on the
// tile's label (edited in Payload), so renaming a tile there means updating this.
const TILE_PRODUCTS: Record<string, string[]> = {
  'business cards': ['business-cards'],
  postcards: ['postcards'],
  flyers: ['flyers'],
  brochures: ['brochures'],
  'rack cards': ['rack-cards'],
  'door hangers': ['door-hangers'],
  'presentation folders': ['folders'],
  folders: ['folders'],
  notepads: ['notepads'],
  posters: ['posters-bulk', 'posters-large-format', 'posters-large-format-matte'],
  'yard signs': ['yard-signs'],
  banners: ['banners', 'banners-materials'],
  'retractable banners': ['retractable-banners'],
  'retractable banner stands': ['retractable-banners'],
}

export function productsForTile(label: string, prices: PrintPrices): string[] {
  const keys = TILE_PRODUCTS[String(label || '').trim().toLowerCase()] || []
  return keys.filter((k) => prices.products.some((p) => p.key === k))
}
