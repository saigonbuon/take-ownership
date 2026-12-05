import type { CartLine } from './types'

/** Units of every line added together, shown in the header. */
export const cartCount = (lines: CartLine[]) => lines.reduce((sum, line) => sum + line.quantity, 0)

export const quantityOf = (lines: CartLine[], productId: string) =>
  lines.find((line) => line.product_id === productId)?.quantity ?? 0

/** Set a line's quantity, keeping it within 1..stock. Without stock the line goes away. */
export function setQuantity(lines: CartLine[], productId: string, quantity: number, stock: number): CartLine[] {
  if (stock <= 0) return removeLine(lines, productId)
  const next = { product_id: productId, quantity: Math.min(Math.max(Math.trunc(quantity) || 1, 1), stock) }
  return lines.some((line) => line.product_id === productId)
    ? lines.map((line) => (line.product_id === productId ? next : line))
    : [...lines, next]
}

export const addToCart = (lines: CartLine[], productId: string, quantity: number, stock: number) =>
  setQuantity(lines, productId, quantityOf(lines, productId) + quantity, stock)

export const removeLine = (lines: CartLine[], productId: string) =>
  lines.filter((line) => line.product_id !== productId)
