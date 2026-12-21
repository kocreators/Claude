// "Know your paper" panel in the print price dialog: gotprint's paper-thickness
// image for the product plus a one-line description of each stock.

type Stock = { text: string }

const STOCKS: Record<string, Stock> = {
  '14 pt. Gloss': { text: 'Our everyday card stock. A shiny coating makes colors and photos pop.' },
  '14 pt. Uncoated': { text: 'Same thickness with a natural, uncoated feel. Easy to write or stamp on.' },
  '100 lb. Matte Cover': { text: 'A lighter card (about 10 pt) with a smooth, no-glare matte finish.' },
  '100 lb. Gloss Cover': { text: 'A lighter card (about 10 pt) with a glossy finish.' },
  '16 pt. Premium Matte': { text: 'Thicker and sturdier, with a soft, modern matte finish.' },
  '13 pt. Premium Linen': { text: 'A fine crosshatch texture you can feel. A classic, upscale look.' },
  '18 pt. Premium Kraft': { text: 'Thick natural brown kraft for a rustic, eco-friendly look.' },
  '18 pt. Ultra Premium Pearl': { text: 'Thick, with a subtle pearl shimmer that catches the light.' },
  '18 pt. Ultra Premium Smooth White': { text: 'Thick, bright white and ultra smooth for a crisp, high-end feel.' },
  '24 pt. Trifecta Green': { text: 'Three layers with a green core that shows on the edges, plus a velvety soft-touch finish.' },
  '38 pt. Trifecta Black': { text: 'Our thickest card: three layers with a black core edge and a velvety finish.' },
  '38 pt. Trifecta Blue': { text: 'Our thickest card: three layers with a blue core edge and a velvety finish.' },
  '38 pt. Trifecta Red': { text: 'Our thickest card: three layers with a red core edge and a velvety finish.' },
  '100 lb. Gloss Book': { text: 'Glossy paper, a step up from standard flyer paper. Great for photos.' },
  '80 lb. Gloss Book': { text: 'Classic glossy flyer paper. Light and economical.' },
  '80 lb. Matte Text': { text: 'Smooth, no-glare paper that is easy to read and write on.' },
  '70 lb. Opaque Smooth White': { text: 'Uncoated, like premium letterhead. Easy to write on.' },
  '9 mil Photobase Glossy': { text: 'Photo-quality poster paper with a glossy finish for rich color.' },
  '9 mil Photobase Matte': { text: 'Photo-quality poster paper with a no-glare matte finish.' },
  '4mm Corrugated Plastic': { text: 'Lightweight, weatherproof plastic sign board. The standard yard sign.' },
  '6mm Corrugated Plastic': { text: 'Thicker, stiffer plastic board that holds up better in wind.' },
  '13 oz. Glossy Vinyl': { text: 'Durable indoor/outdoor banner vinyl with a glossy finish.' },
  '13 oz. Matte Vinyl': { text: 'Durable banner vinyl with a matte finish that cuts glare under lights.' },
  '8 oz. Mesh Vinyl': { text: 'Perforated vinyl that lets wind through. Best for fences and windy spots.' },
}

// gotprint's paper-thickness image for each product (from the "Paper Thickness" popup
// on its order page), loaded from gotprint's image server. Products without one show
// the paper descriptions only.
const GP = 'https://static.gotprint.com/tl/products/generic/images/'
const PAPER_IMAGES: Record<string, string> = {
  'business-cards': GP + 'business-cards/bc_pc_rc_bookmark_collectorcard_clubflyers.jpg',
  postcards: GP + 'postcards/bc_pc_rc_bookmark_collectorcard_clubflyers.jpg',
  'rack-cards': GP + 'rack-cards/bc_pc_rc_bookmark_collectorcard_clubflyers.jpg',
  flyers: GP + 'flyers/flyer.jpg',
  brochures: GP + 'brochures/brochures.jpg',
  'door-hangers': GP + 'door-hangers/door_hangers.jpg',
  'posters-bulk': GP + 'posters/posters.jpg',
}

export function PaperGuide({ productKey, options }: { productKey: string; options: string[] }) {
  const stocks = [...new Set(options)].filter((o) => STOCKS[o]).map((o) => ({ name: o, ...STOCKS[o] }))
  const image = PAPER_IMAGES[productKey]
  if (!stocks.length && !image) return null

  return (
    <section className="mt-8 border-t border-ink/10 pt-6" aria-labelledby="paper-guide-title">
      <h3 id="paper-guide-title" className="text-2xl">Know your paper</h3>

      {image && (
        <img
          src={image}
          alt="Paper thickness comparison for this product's paper stocks"
          width={1600}
          height={1600}
          loading="lazy"
          className="mt-4 h-auto w-full max-w-md border border-ink/10"
        />
      )}

      <dl className="mt-6 grid gap-x-8 gap-y-4 md:grid-cols-2">
        {stocks.map((s) => (
          <div key={s.name}>
            <dt className="font-semibold">{s.name}</dt>
            <dd className="text-sm text-ink/70">{s.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
