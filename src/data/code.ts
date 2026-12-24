import { API } from './site'

// Text between « and » is highlighted.
export const CURL = `curl -F file=@invoice.jpg \\
  -H «"X-Api-Key: $RESIBO_KEY"» \\
  ${API}/v1/read`

export const NODE = `import { openAsBlob } from «'node:fs'»

const file = await openAsBlob(«'invoice.jpg'»)
const body = new FormData()
body.set(«'file'», file, «'invoice.jpg'»)
const url = «'${API}/v1/read'»
const res = await fetch(url, {
  method: «'POST'», body,
  headers: { «'X-Api-Key'»: process.env.RESIBO_KEY },
})
const invoice = await res.json()`

export const PYTHON = `import os, requests

key = os.environ[«"RESIBO_KEY"»]
with open(«"invoice.jpg"», «"rb"») as file:
    res = requests.post(
        «"${API}/v1/read"»,
        headers={«"X-Api-Key"»: key},
        files={«"file"»: file},
    )
invoice = res.json()`

export const RESPONSE = `{
  «"supplier"»: "Santos Hardware & Supply",
  «"date"»: "2026-11-14",
  «"currency"»: "PHP",
  «"line_items"»: [
    { «"quantity"»: 12,¦6 «"item"»: "Portland cement 40 kg",
      «"unit_price"»: 245.00,¦6 «"amount"»: 2940.00 },
    { «"quantity"»: 20,¦6 «"item"»: "Deformed bar 10 mm",
      «"unit_price"»: 178.00,¦6 «"amount"»: 3560.00 },
    { «"quantity"»: 5,¦6 «"item"»: "Tie wire 1 kg",
      «"unit_price"»: 95.00,¦6 «"amount"»: 475.00 }
  ],
  «"vatable_sales"»: 6227.68,
  «"vat"»: 747.32,
  «"total"»: 6975.00,
  «"confidence"»: {
    «"supplier"»: 0.98, «"date"»: 0.99,
    «"line_items"»: [0.96, 0.95, 0.97],
    «"vatable_sales"»: 0.98,¦4 «"vat"»: 0.97, «"total"»: 0.99
  }
}`

export const SET_KEY = 'export RESIBO_KEY=«"rsb_7Kq2vXb9"»'
export const SHORT_RESPONSE = `{
  «"supplier"»: "Santos Hardware & Supply",
  «"date"»: "2026-11-14",
  «"vat"»: 747.32,
  «"total"»: 6975.00
}`
export const CHECK = `const { confidence } = invoice

if (confidence.total < «0.95») {
  sendToReview(invoice)
} else {
  postToLedger(invoice)
}`
