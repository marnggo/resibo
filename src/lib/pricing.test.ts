import assert from 'node:assert/strict'
import { test } from 'node:test'
import { average, cost, estimate, explain, parsePages, toPages, toPosition } from './pricing.ts'

test('each rate applies only to the pages inside its band', () => {
  assert.deepEqual([10, 100, 101, 5_000, 10_000, 50_000, 100_000, 250_000].map(cost), [0, 0, 1.5, 7_350, 14_850, 58_850, 113_850, 233_850])
  assert.equal(average(250_000), 0.94)
})

test('the estimate adds VAT and a year', () => {
  assert.deepEqual(estimate(5_000), {
    rows: [['First 100 pages', 'Free'], ['4,900 pages at ₱1.50', '₱7,350.00'], ['VAT 12%', '₱882.00']],
    month: '₱8,232.00',
    year: '₱98,784.00',
  })
})

test('the sentence names every band in use', () => {
  assert.equal(explain(80), 'The first 100 pages every month are free.')
  assert.equal(explain(5_000), 'The first 100 pages are free, and the other 4,900 cost ₱1.50 each.')
  assert.equal(explain(50_000), 'The first 100 pages are free, the next 9,900 cost ₱1.50 each, and the other 40,000 cost ₱1.10 each.')
})

test('the slider reaches round numbers, and links are checked', () => {
  assert.deepEqual([0, 20, 54, 60, 80, 100].map(toPages), [10, 100, 5_000, 10_000, 100_000, 1_000_000])
  assert.equal(Math.round(toPosition(5_000)), 54)
  assert.deepEqual(['5000', '', null, 'abc', '-5', '2.5', '1e9'].map(parsePages), [5_000, null, null, null, null, null, null])
})
