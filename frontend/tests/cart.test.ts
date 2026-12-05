import { describe, expect, it } from 'vitest'
import { addToCart, cartCount, removeLine, setQuantity } from '../src/cartLines'

describe('cart', () => {
  it('counts every unit', () => {
    const lines = addToCart(addToCart([], 'd09', 2, 30), 'd01', 1, 4)
    expect(cartCount(lines)).toBe(3)
  })

  it('never holds more than the stock, also when adding twice', () => {
    const lines = addToCart(addToCart([], 'd04', 2, 3), 'd04', 2, 3)
    expect(lines).toEqual([{ product_id: 'd04', quantity: 3 }])
  })

  it('keeps a quantity of at least one and refuses sold-out devices', () => {
    expect(setQuantity([], 'd01', 0, 4)).toEqual([{ product_id: 'd01', quantity: 1 }])
    expect(addToCart([], 'd03', 1, 0)).toEqual([])
  })

  it('removes a line', () => {
    expect(removeLine([{ product_id: 'd01', quantity: 1 }], 'd01')).toEqual([])
  })
})
