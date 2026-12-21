'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { productsForTile, type PrintPrices, type PrintProduct } from '@/lib/printPrices'
import { PaperGuide } from '@/components/PaperGuide'

// The product tiles on /services/print-signage. A tile with a price sheet opens it
// in a dialog; any other tile behaves as before (links out if it has a URL).

const TIERS = ['Economy', 'Value', 'Premium'] as const
const money = (n: number) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const each = (n: number) => (n < 1 ? '$' + n.toFixed(3) : money(n)) + '/pc'

// Production business days across a product's stocks, e.g. "2–6 business days"
function dayRange(rows: PrintProduct['rows'], which: 'standard' | 'rush') {
  const nums = rows.map((r) => r.days?.[which]).filter(Boolean).flatMap((d) => String(d).split('-').map(Number))
  if (!nums.length) return null
  const lo = Math.min(...nums)
  const hi = Math.max(...nums)
  return lo === hi ? String(lo) : `${lo}–${hi}`
}
const daysText = (d?: string | null) => (d ? `${d.replace('-', '–')} business day${d === '1' ? '' : 's'}` : null)

const tileClass =
  'group block w-full border border-ink/10 bg-canvas-light p-3 text-left transition-shadow duration-300 hover:shadow-[0_12px_28px_rgba(17,17,17,0.08)] md:p-4'

function TileBody({ item, cta }: { item: any; cta?: string }) {
  return (
    <>
      <div className="relative mb-4 aspect-square overflow-hidden bg-canvas">
        {typeof item.image === 'object' && item.image?.url ? (
          <Image
            src={item.image.url}
            alt={item.image.alt || item.label}
            fill
            sizes="25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 bg-ink-soft" />
        )}
      </div>
      {cta ? (
        <div className="border-t border-ink/10 pt-3">
          <span className="label block text-ink">{item.label}</span>
          <span className="label mt-1 block text-brand group-hover:underline">{cta}</span>
        </div>
      ) : (
        <div className="flex items-center justify-between gap-2 border-t border-ink/10 pt-3">
          <span className="label text-ink">{item.label}</span>
          {item.url && <span className="text-brand opacity-0 transition-opacity duration-300 group-hover:opacity-100">→</span>}
        </div>
      )}
    </>
  )
}

export function PrintPriceTiles({ items, prices }: { items: any[]; prices: PrintPrices }) {
  const [open, setOpen] = useState<{ title: string; keys: string[] } | null>(null)
  const allKeys = prices.products.map((p) => p.key)

  return (
    <>
      <div className="grid grid-cols-2 gap-5 md:grid-cols-4 md:gap-6">
        {items.map((item, i) => {
          const keys = productsForTile(item.label, prices)
          if (keys.length) {
            return (
              <button
                key={i}
                type="button"
                onClick={() => setOpen({ title: item.label, keys })}
                className={tileClass}
                aria-haspopup="dialog"
              >
                <TileBody item={item} cta="View prices →" />
              </button>
            )
          }
          const Tag = item.url ? 'a' : 'div'
          const linkProps = item.url ? { href: item.url, target: '_blank', rel: 'noopener noreferrer' } : {}
          return (
            <Tag key={i} {...linkProps} className={tileClass}>
              <TileBody item={item} />
            </Tag>
          )
        })}
      </div>

      <div className="mt-8 flex justify-center">
        <button type="button" className="btn-outline" onClick={() => setOpen({ title: 'Print & signage prices', keys: allKeys })}>
          See all print &amp; signage prices
        </button>
      </div>

      {open && <PriceDialog title={open.title} keys={open.keys} prices={prices} onClose={() => setOpen(null)} />}
    </>
  )
}

function PriceDialog({ title, keys, prices, onClose }: { title: string; keys: string[]; prices: PrintPrices; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const products = keys.map((k) => prices.products.find((p) => p.key === k)).filter(Boolean) as PrintProduct[]
  const [key, setKey] = useState(products[0]?.key)
  const product = products.find((p) => p.key === key) || products[0]

  useEffect(() => {
    const d = ref.current
    if (d && !d.open) d.showModal()
    const close = () => onClose()
    d?.addEventListener('close', close)
    return () => d?.removeEventListener('close', close)
  }, [onClose])

  return (
    <dialog
      ref={ref}
      aria-labelledby="print-prices-title"
      className="m-auto max-h-[90vh] w-[min(1000px,94vw)] overflow-hidden bg-canvas-light p-0 text-ink backdrop:bg-ink/60"
      onClick={(e) => e.target === ref.current && ref.current?.close()}
    >
      <div className="flex max-h-[90vh] flex-col">
        <div className="flex items-start justify-between gap-4 border-b border-ink/10 px-5 py-4 md:px-8 md:py-6">
          <div>
            <p className="label mb-1 text-brand">Print &amp; signage prices</p>
            <h2 id="print-prices-title" className="text-3xl md:text-4xl">{title}</h2>
          </div>
          <button type="button" onClick={() => ref.current?.close()} className="label border border-ink/20 px-3 py-2 hover:border-ink" aria-label="Close prices">
            Close ✕
          </button>
        </div>

        {products.length > 1 && (
          <div className="flex flex-wrap gap-2 border-b border-ink/10 px-5 py-3 md:px-8" role="tablist">
            {products.map((p) => (
              <button
                key={p.key}
                type="button"
                role="tab"
                aria-selected={p.key === product.key}
                onClick={() => setKey(p.key)}
                className={`label border px-3 py-2 ${p.key === product.key ? 'border-ink bg-ink text-canvas-light' : 'border-ink/20 hover:border-ink'}`}
              >
                {p.label}
              </button>
            ))}
          </div>
        )}

        <div className="overflow-y-auto px-5 py-5 md:px-8">
          <p className="mb-5 border-l-4 border-brand bg-canvas px-4 py-3 text-sm">
            <strong>Shipping is not included.</strong> Prices are for printing only. Shipping depends on your
            location, order size and how fast you need it, and we quote it with your order. Production times
            below don&apos;t include shipping transit time.
          </p>
          {product && <PriceTable key={product.key} product={product} />}
          <p className="mt-6 text-sm text-ink/70">
            Prices do not include shipping or sales tax. Final pricing is confirmed with your proof. Prices updated {prices.updated}.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 px-5 py-4 md:px-8">
          <p className="text-sm text-ink/70">Need a different size, stock or quantity? We&apos;ll quote it.</p>
          <Link href="/start" className="btn-primary">Start a project</Link>
        </div>
      </div>
    </dialog>
  )
}

function PriceTable({ product }: { product: PrintProduct }) {
  const [tier, setTier] = useState<string>('All')
  const [rush, setRush] = useState(false)
  const hasRush = product.rows.some((r) => r.rush && Object.values(r.rush).some((v) => v != null))
  const rows = useMemo(
    () => product.rows.filter((r) => tier === 'All' || r.tier === tier),
    [product, tier],
  )
  const showSides = new Set(product.rows.map((r) => r.side)).size > 1

  return (
    <div>
      <p className="text-ink/80">
        <strong>{product.base}</strong>
        {product.note ? <span className="text-ink/60"> · {product.note}</span> : null}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
        {product.hasTiers && (
          <div className="flex flex-wrap gap-2" aria-label="Filter by tier">
            {['All', ...TIERS].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTier(t)}
                aria-pressed={tier === t}
                className={`label border px-3 py-2 ${tier === t ? 'border-brand bg-brand text-canvas-light' : 'border-ink/20 hover:border-ink'}`}
              >
                {t}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Standard vs rush: two buttons side by side so it's obvious which prices are showing */}
      <div className="mt-5">
        <p className="label mb-2 text-ink/60">Production time</p>
        <div className="grid max-w-xl grid-cols-2 border border-ink" role="group" aria-label="Production time">
          <button
            type="button"
            onClick={() => setRush(false)}
            aria-pressed={!rush}
            className={`px-4 py-3 text-left ${!rush ? 'bg-ink text-canvas-light' : 'bg-canvas-light hover:bg-canvas'}`}
          >
            <span className="label block">Standard production</span>
            <span className="block text-sm font-semibold">{daysText(dayRange(product.rows, 'standard')) || 'Regular turnaround'}</span>
          </button>
          <button
            type="button"
            onClick={() => setRush(true)}
            aria-pressed={rush}
            disabled={!hasRush}
            className={`border-l border-ink px-4 py-3 text-left disabled:cursor-not-allowed disabled:opacity-40 ${rush ? 'bg-brand text-canvas-light' : 'bg-canvas-light hover:bg-canvas'}`}
          >
            <span className="label block">Rush production ⚡</span>
            <span className="block text-sm font-semibold">
              {hasRush ? daysText(dayRange(product.rows, 'rush')) || 'Faster turnaround' : 'Not available for this product'}
            </span>
          </button>
        </div>
      </div>

      <p className="mt-3 text-xs text-ink/60">
        Production time is counted in business days after you approve your proof. It does not include shipping
        transit time from our production facilities in California, Texas and Kentucky. Exact days depend on the
        paper, shown on each row below.
      </p>

      {rush && (
        <p className="mt-4 border-l-4 border-brand bg-canvas px-4 py-2 text-sm">
          <strong>You&apos;re viewing rush production prices.</strong> Choose Standard production to see regular prices.
        </p>
      )}

      <p className="mt-4 text-xs text-ink/60">Price per piece, with the order total underneath. Shipping not included.</p>
      <div className="mt-2 overflow-x-auto border border-ink/10">
        <table className="w-full min-w-[720px] border-collapse text-sm">
          <thead className="bg-canvas">
            <tr className="text-left">
              <th className="label px-3 py-3">{product.optionLabel}</th>
              {product.hasTiers && <th className="label px-3 py-3">Tier</th>}
              {showSides && <th className="label px-3 py-3">Printing</th>}
              <th className="label px-3 py-3">Production</th>
              {product.qtys.map((q) => (
                <th key={q} className="label whitespace-nowrap px-3 py-3 text-right">
                  {q.toLocaleString('en-US')} {q === 1 ? 'pc' : 'pcs'}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => {
              const set = rush ? r.rush : r.regular
              return (
                <tr key={i} className="border-t border-ink/10">
                  <td className="whitespace-nowrap px-3 py-3 font-semibold">{r.option}</td>
                  {product.hasTiers && <td className="px-3 py-3 text-ink/70">{r.tier}</td>}
                  {showSides && <td className="whitespace-nowrap px-3 py-3 text-ink/70">{r.side}</td>}
                  <td className="whitespace-nowrap px-3 py-3 text-ink/70">
                    {daysText(rush ? r.days?.rush : r.days?.standard) || '—'}
                  </td>
                  {product.qtys.map((q) => {
                    const v = set?.[String(q)]
                    return (
                      <td key={q} className="whitespace-nowrap px-3 py-3 text-right align-top">
                        {v == null ? (
                          <span className="text-ink/40">{rush ? 'No rush' : '—'}</span>
                        ) : (
                          q > 1 ? (
                            <>
                              <span className="font-semibold">{each(v / q)}</span>
                              <span className="block text-xs text-ink/55">{money(v)} total</span>
                            </>
                          ) : (
                            <span className="font-semibold">{money(v)}</span>
                          )
                        )}
                      </td>
                    )
                  })}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <PaperGuide productKey={product.key} options={product.rows.map((r) => r.option)} />
    </div>
  )
}
