// "Know your paper" panel in the print price dialog: how thick each stock is and
// what it's like. Our own chart and wording (not gotprint's artwork). Thicknesses
// are approximate, in points (1 pt = 1/1000 inch).

type Stock = { pt?: number; text: string }

const STOCKS: Record<string, Stock> = {
  '14 pt. Gloss': { pt: 14, text: 'Our everyday card stock. A shiny coating makes colors and photos pop.' },
  '14 pt. Uncoated': { pt: 14, text: 'Same thickness with a natural, uncoated feel. Easy to write or stamp on.' },
  '100 lb. Matte Cover': { pt: 10, text: 'A lighter card (about 10 pt) with a smooth, no-glare matte finish.' },
  '100 lb. Gloss Cover': { pt: 10, text: 'A lighter card (about 10 pt) with a glossy finish.' },
  '16 pt. Premium Matte': { pt: 16, text: 'Thicker and sturdier, with a soft, modern matte finish.' },
  '13 pt. Premium Linen': { pt: 13, text: 'A fine crosshatch texture you can feel. A classic, upscale look.' },
  '18 pt. Premium Kraft': { pt: 18, text: 'Thick natural brown kraft for a rustic, eco-friendly look.' },
  '18 pt. Ultra Premium Pearl': { pt: 18, text: 'Thick, with a subtle pearl shimmer that catches the light.' },
  '18 pt. Ultra Premium Smooth White': { pt: 18, text: 'Thick, bright white and ultra smooth for a crisp, high-end feel.' },
  '24 pt. Trifecta Green': { pt: 24, text: 'Three layers with a green core that shows on the edges, plus a velvety soft-touch finish.' },
  '38 pt. Trifecta Black': { pt: 38, text: 'Our thickest card: three layers with a black core edge and a velvety finish.' },
  '38 pt. Trifecta Blue': { pt: 38, text: 'Our thickest card: three layers with a blue core edge and a velvety finish.' },
  '38 pt. Trifecta Red': { pt: 38, text: 'Our thickest card: three layers with a red core edge and a velvety finish.' },
  '100 lb. Gloss Book': { pt: 5, text: 'Glossy paper, a step up from standard flyer paper. Great for photos.' },
  '80 lb. Gloss Book': { pt: 4, text: 'Classic glossy flyer paper. Light and economical.' },
  '80 lb. Matte Text': { pt: 5, text: 'Smooth, no-glare paper that is easy to read and write on.' },
  '70 lb. Opaque Smooth White': { pt: 5, text: 'Uncoated, like premium letterhead. Easy to write on.' },
  '9 mil Photobase Glossy': { text: 'Photo-quality poster paper with a glossy finish for rich color.' },
  '9 mil Photobase Matte': { text: 'Photo-quality poster paper with a no-glare matte finish.' },
  '4mm Corrugated Plastic': { text: 'Lightweight, weatherproof plastic sign board. The standard yard sign.' },
  '6mm Corrugated Plastic': { text: 'Thicker, stiffer plastic board that holds up better in wind.' },
  '13 oz. Glossy Vinyl': { text: 'Durable indoor/outdoor banner vinyl with a glossy finish.' },
  '13 oz. Matte Vinyl': { text: 'Durable banner vinyl with a matte finish that cuts glare under lights.' },
  '8 oz. Mesh Vinyl': { text: 'Perforated vinyl that lets wind through. Best for fences and windy spots.' },
}

const REFERENCES = [
  { label: 'Copy paper', pt: 4 },
  { label: 'Credit card', pt: 30 },
]

export function PaperGuide({ options }: { options: string[] }) {
  const stocks = [...new Set(options)].filter((o) => STOCKS[o]).map((o) => ({ name: o, ...STOCKS[o] }))
  if (!stocks.length) return null
  const bars = [
    ...stocks.filter((s) => s.pt).map((s) => ({ label: s.name, pt: s.pt as number, ref: false })),
    ...(stocks.some((s) => s.pt) ? REFERENCES.map((r) => ({ ...r, ref: true })) : []),
  ].sort((a, b) => a.pt - b.pt)
  const max = Math.max(...bars.map((b) => b.pt), 1)

  return (
    <section className="mt-8 border-t border-ink/10 pt-6" aria-labelledby="paper-guide-title">
      <h3 id="paper-guide-title" className="text-2xl">Know your paper</h3>

      {bars.length > 0 && (
        <div className="mt-4">
          <p className="label mb-3 text-ink/60">Thickness (approx., in points)</p>
          <ul className="space-y-2">
            {bars.map((b) => (
              <li key={b.label} className="grid grid-cols-[minmax(0,11rem)_1fr] items-center gap-3 text-sm md:grid-cols-[14rem_1fr]">
                <span className={b.ref ? 'italic text-ink/50' : 'font-semibold'}>{b.label}</span>
                <span className="flex items-center gap-2">
                  <span
                    className={`block h-3 ${b.ref ? 'border border-dashed border-ink/40 bg-transparent' : 'bg-brand'}`}
                    style={{ width: `${Math.max(4, (b.pt / max) * 100)}%` }}
                  />
                  <span className="whitespace-nowrap text-xs text-ink/60">{b.pt} pt</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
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
