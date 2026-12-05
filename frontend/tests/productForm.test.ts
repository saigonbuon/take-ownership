import { describe, expect, it } from 'vitest'
import { toFields, toInput, wholeNumber } from '../src/productForm'

describe('product form', () => {
  it('accepts only whole numbers in range', () => {
    const battery = wholeNumber('Battery', 100)
    expect(battery('0')).toBe(true)
    expect(battery('100')).toBe(true)
    for (const bad of ['', '101', '-1', '5.5', 'abc']) expect(battery(bad)).not.toBe(true)
  })

  it('gives accessories no battery and no photo when none is chosen', () => {
    const input = toInput({ ...toFields(), name: ' Cable ', category: 'phu-kien', battery: '50', price: '90000', stock: '3' })
    expect(input).toMatchObject({ name: 'Cable', battery: null, price: 90000, stock: 3, image: null })
  })
})
