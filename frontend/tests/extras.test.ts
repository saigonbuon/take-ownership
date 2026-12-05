import { describe, expect, it } from 'vitest'
import seed from '../../seed/seed-products.json'
import { parseLines } from '../src/cartLines'
import { sortProducts } from '../src/filter'
import type { Product } from '../src/types'
import { emailAddress, phoneNumber } from '../src/validate'

const products = seed.products as Product[]

describe('sorting', () => {
  it('sorts by price and keeps devices without a battery last', () => {
    expect(sortProducts(products, 'price-asc')[0].id).toBe('d09')
    expect(sortProducts(products, 'price-desc')[0].id).toBe('d01')
    for (const sort of ['battery-asc', 'battery-desc'] as const) {
      expect(sortProducts(products, sort).slice(-2).map((p) => p.battery)).toEqual([null, null])
    }
    expect(sortProducts(products, 'battery-desc')[0].id).toBe('d07')
  })
})

describe('stored cart', () => {
  it('reads valid lines and ignores anything else', () => {
    expect(parseLines('[{"product_id":"d01","quantity":2},{"quantity":1},null]')).toEqual([{ product_id: 'd01', quantity: 2 }])
    expect(parseLines('not json')).toEqual([])
    expect(parseLines(null)).toEqual([])
  })
})

describe('contact checks', () => {
  it('accepts a valid phone number and email', () => {
    expect(phoneNumber('0901234567')).toBe(true)
    expect(emailAddress('name@domain.com')).toBe(true)
  })

  it('rejects invalid ones', () => {
    for (const bad of ['', '090123456', '1901234567', '090123456a']) expect(phoneNumber(bad)).not.toBe(true)
    for (const bad of ['', 'name@domain', 'name domain.com', '@domain.com']) expect(emailAddress(bad)).not.toBe(true)
  })
})
