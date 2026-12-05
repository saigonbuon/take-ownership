import { createContext, useContext, useEffect, useState, type Dispatch, type ReactNode, type SetStateAction } from 'react'
import { parseLines } from './cartLines'
import type { CartLine } from './types'

const CartContext = createContext<{ lines: CartLine[]; setLines: Dispatch<SetStateAction<CartLine[]>> } | null>(null)

const KEY = 'take-ownership-cart'

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(() => parseLines(localStorage.getItem(KEY)))
  useEffect(() => localStorage.setItem(KEY, JSON.stringify(lines)), [lines])
  return <CartContext.Provider value={{ lines, setLines }}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)!
