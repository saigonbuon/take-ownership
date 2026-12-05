import { createContext, useContext, useState, type Dispatch, type ReactNode, type SetStateAction } from 'react'
import type { CartLine } from './types'

const CartContext = createContext<{ lines: CartLine[]; setLines: Dispatch<SetStateAction<CartLine[]>> } | null>(null)

// shortcut: the cart lives in memory, store it in localStorage if it must survive a refresh.
export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([])
  return <CartContext.Provider value={{ lines, setLines }}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)!
