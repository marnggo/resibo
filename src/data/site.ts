import type { ImageMetadata } from 'astro'
import pdf from '../assets/pdf.jpg'
import sheet from '../assets/sheet.jpg'
import therm from '../assets/therm.jpg'
import { to } from './routes'

export { SIGN_UP, to } from './routes'
export const API = 'https://api.resibo.example'
export const EMAIL = 'hello@resibo.example'
export const NAV = [
  { href: to('/docs'), label: 'Docs' },
  { href: to('/accuracy'), label: 'Accuracy' },
  { href: to('/pricing'), label: 'Pricing' },
]

export const KEYS = ['supplier', 'date', 'line_items', 'vat', 'total']
export const DOCUMENTS: { id: string; name: string; image: ImageMetadata; alt: string; values: string[] }[] = [
  { id: 'handwritten', name: 'Handwritten', image: sheet, alt: 'A handwritten sales invoice from Santos Hardware & Supply', values: ['Santos Hardware & Supply', '2026-11-14', '3', '747.32', '6,975.00'] },
  { id: 'receipt', name: 'Receipt', image: therm, alt: 'A printed receipt from Villamor Paint Center, photographed on a wooden table', values: ['Villamor Paint Center', '2026-11-18', '3', '265.71', '2,480.00'] },
  { id: 'pdf', name: 'PDF', image: pdf, alt: 'A PDF invoice from Reyes Electrical', values: ['Reyes Electrical', '2026-11-21', '2', '1,337.14', '12,480.00'] },
]

// Example figures. Replace them with a real test before the site goes live.
export const FIELDS = ['Total', 'Date', 'Supplier', 'VAT', 'Line items']
export const MISREADS_BY_TYPE = [
  { name: 'Handwritten invoice', image: sheet, misreads: [18, 25, 33, 55, 133] },
  { name: 'Photographed receipt', image: therm, misreads: [5, 7, 12, 15, 38] },
  { name: 'PDF', image: pdf, misreads: [1, 1, 3, 2, 6] },
]
export const MISREADS = FIELDS.map((name, i) => ({
  name,
  misreads: MISREADS_BY_TYPE.reduce((sum, t) => sum + t.misreads[i], 0) / MISREADS_BY_TYPE.length,
}))

/** Who made the site. It is a mockup, and says so. */
export const AUTHOR = { name: 'Marn', website: 'https://marn.works', github: 'https://github.com/marnggo' }
