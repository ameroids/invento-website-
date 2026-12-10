import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { CartItem } from '../data/products'

interface Ctx {
  items: CartItem[]
  count: number
  units: number
  toast: string
  drawerOpen: boolean
  openDrawer: () => void
  closeDrawer: () => void
  add: (productId: string, qty: number, variant?: string, packSize?: string) => void
  setQty: (key: string, qty: number) => void
  remove: (key: string) => void
  clear: () => void
}

const C = createContext<Ctx>(null as unknown as Ctx)
export const useCart = () => useContext(C)

const KEY = 'invento-cart'
const load = (): CartItem[] => {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || '[]')
    return Array.isArray(v) ? v : []
  } catch {
    return []
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(load)
  const [toast, setToast] = useState('')
  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(items))
    } catch {
      /* storage unavailable */
    }
  }, [items])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 2200)
    return () => clearTimeout(t)
  }, [toast])

  const add: Ctx['add'] = (productId, qty, variant, packSize) => {
    const key = [productId, variant ?? '', packSize ?? ''].join('|')
    const q = Math.max(1, qty)
    setItems((cur) =>
      cur.some((i) => i.key === key)
        ? cur.map((i) => (i.key === key ? { ...i, quantity: i.quantity + q } : i))
        : [...cur, { key, productId, variant, packSize, quantity: q }]
    )
    setToast('Added to your selection')
  }

  const setQty = (key: string, qty: number) => {
    if (qty <= 0) {
      setItems((cur) => cur.filter((i) => i.key !== key))
      return
    }
    setItems((cur) => cur.map((i) => (i.key === key ? { ...i, quantity: qty } : i)))
  }

  const remove = (key: string) => setItems((cur) => cur.filter((i) => i.key !== key))

  return (
    <C.Provider
      value={{
        items,
        count: items.length,
        units: items.reduce((s, i) => s + i.quantity, 0),
        toast,
        drawerOpen,
        openDrawer: () => setDrawerOpen(true),
        closeDrawer: () => setDrawerOpen(false),
        add,
        setQty,
        remove,
        clear: () => setItems([]),
      }}
    >
      {children}
    </C.Provider>
  )
}
