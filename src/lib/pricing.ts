export const FREE = 100
export const VAT = 0.12
export const MAX_PAGES = 1_000_000
export const BANDS = [
  { from: 0, to: FREE, rate: 0, label: 'First 100 pages' },
  { from: FREE, to: 10_000, rate: 1.5, label: '101 to 10,000' },
  { from: 10_000, to: 100_000, rate: 1.1, label: '10,001 to 100,000' },
  { from: 100_000, to: Infinity, rate: 0.8, label: 'Over 100,000' },
]

const cents = (n: number) => Math.round(n * 100) / 100
export const num = (n: number) => n.toLocaleString('en-US')
export const peso = (n: number, digits = Number.isInteger(n) ? 0 : 2) =>
  '₱' + n.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits })

/** Pages that fall in each paid band. */
const paid = (pages: number) =>
  BANDS.filter((b) => b.rate && pages > b.from).map((b) => ({ rate: b.rate, pages: Math.min(pages, b.to) - b.from }))

export const cost = (pages: number) => cents(paid(pages).reduce((sum, b) => sum + b.pages * b.rate, 0))
export const average = (pages: number) => cents(cost(pages) / pages)

export function explain(pages: number) {
  const parts = paid(pages).map((b, i, all) => `the ${i === all.length - 1 ? 'other' : 'next'} ${num(b.pages)} cost ${peso(b.rate, 2)} each`)
  if (!parts.length) return 'The first 100 pages every month are free.'
  const last = parts.pop()
  return `The first 100 pages are free, ${parts.map((p) => p + ', ').join('')}and ${last}.`
}

export function estimate(pages: number) {
  const net = cost(pages)
  const vat = cents(net * VAT)
  return {
    rows: [
      [`First ${num(Math.min(pages, FREE))} pages`, 'Free'],
      ...paid(pages).map((b) => [`${num(b.pages)} pages at ${peso(b.rate, 2)}`, peso(cents(b.pages * b.rate), 2)]),
      ['VAT 12%', peso(vat, 2)],
    ],
    month: peso(cents(net + vat), 2),
    year: peso(cents((net + vat) * 12), 2),
  }
}

// The slider runs from 0 to 100 on a log scale: 10 pages at 0, 100 at 20, 10,000 at 60, a million at 100.
export const toPosition = (pages: number) => 20 * (Math.log10(pages) - 1)
export const toPages = (position: number) => Number((10 ** (position / 20 + 1)).toPrecision(2))

/** Reads a page count from a link, or returns null when it is not a usable number. */
export function parsePages(value: string | null) {
  const n = Number(value)
  return Number.isInteger(n) && n >= 10 && n <= MAX_PAGES ? n : null
}
