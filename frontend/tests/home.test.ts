import { describe, expect, it } from 'vitest'
import { filterProducts } from '../src/filter'
import { money } from '../src/format'
import type { Product } from '../src/types'
import seed from '../../seed/seed-products.json'

const products = seed.products as Product[]
const ids = (list: Product[]) => list.map((p) => p.id)

describe('money', () => {
  it('formats dong with dot separators', () => {
    expect(money(190000)).toBe('190.000 ₫')
    expect(money(14900000)).toBe('14.900.000 ₫')
    expect(money(0)).toBe('0 ₫')
  })
})

describe('filterProducts', () => {
  const none = { search: '', category: '', grade: '' } as const

  it('keeps all ten sample devices without filters', () => {
    expect(filterProducts(products, none)).toHaveLength(10)
  })

  it('searches names ignoring case, including Vietnamese letters', () => {
    expect(ids(filterProducts(products, { ...none, search: 'IPHONE' }))).toEqual(['d04'])
    expect(ids(filterProducts(products, { ...none, search: 'SẠC' }))).toEqual(['d09'])
  })

  it('filters by category and grade together', () => {
    expect(ids(filterProducts(products, { ...none, category: 'laptop' }))).toEqual(['d01', 'd02', 'd03'])
    expect(ids(filterProducts(products, { ...none, category: 'laptop', grade: 'B' }))).toEqual(['d02'])
    expect(ids(filterProducts(products, { ...none, grade: 'Parts' }))).toEqual(['d06'])
  })
})
