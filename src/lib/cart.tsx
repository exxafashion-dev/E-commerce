import { createContext, useContext, useEffect, useMemo, useReducer, useState, type ReactNode } from 'react'
import type { Product } from '../data/products'

export type CartLine = { productId: string; size: string; qty: number }
type Action =
  | { type: 'add'; line: CartLine }
  | { type: 'qty'; productId: string; size: string; qty: number }
  | { type: 'clear' }

const KEY = 'exxa-cart-v1'
const same = (a: CartLine, id: string, size: string) => a.productId === id && a.size === size

function reducer(state: CartLine[], a: Action): CartLine[] {
  switch (a.type) {
    case 'add': {
      const hit = state.find((l) => same(l, a.line.productId, a.line.size))
      return hit
        ? state.map((l) => (l === hit ? { ...l, qty: l.qty + a.line.qty } : l))
        : [...state, a.line]
    }
    case 'qty':
      return state
        .map((l) => (same(l, a.productId, a.size) ? { ...l, qty: a.qty } : l))
        .filter((l) => l.qty > 0)
    case 'clear':
      return []
  }
}

type Ctx = {
  lines: CartLine[]
  count: number
  open: boolean
  setOpen: (v: boolean) => void
  add: (p: Product, size: string) => void
  setQty: (productId: string, size: string, qty: number) => void
  clear: () => void
}
const CartCtx = createContext<Ctx>(null!)
export const useCart = () => useContext(CartCtx)

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, dispatch] = useReducer(reducer, [], () => {
    try {
      return JSON.parse(localStorage.getItem(KEY) || '[]') as CartLine[]
    } catch {
      return []
    }
  })
  const [open, setOpen] = useState(false)
  useEffect(() => localStorage.setItem(KEY, JSON.stringify(lines)), [lines])

  const value = useMemo<Ctx>(
    () => ({
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      open,
      setOpen,
      add: (p, size) => {
        dispatch({ type: 'add', line: { productId: p.id, size, qty: 1 } })
        setOpen(true)
      },
      setQty: (productId, size, qty) => dispatch({ type: 'qty', productId, size, qty }),
      clear: () => dispatch({ type: 'clear' }),
    }),
    [lines, open],
  )
  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>
}
