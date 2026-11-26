import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { BRAND_KEY, ORDER_PREFIX } from '../brand'
import { DISCOUNT_CODES, FREE_SHIPPING_OVER, getProduct } from '../data/products'

export interface CartLine {
  key: string
  slug: string
  option: string
  qty: number
  unitPrice: number
  /** set when the line is part of a gift box or curated setup */
  note?: string
}

export interface Order {
  id: string
  lines: CartLine[]
  total: number
  email: string
  name: string
  method: string
  placedAt: string
}

interface Store {
  cart: CartLine[]
  wishlist: string[]
  addToCart: (slug: string, option: string, qty?: number, note?: string, unitPrice?: number) => void
  setQty: (key: string, qty: number) => void
  remove: (key: string) => void
  clearCart: () => void
  toggleWish: (slug: string) => void
  isWished: (slug: string) => boolean
  count: number
  subtotal: number
  discountCode: string | null
  discount: number
  applyCode: (code: string) => boolean
  removeCode: () => void
  shippingFor: (method: 'standard' | 'express' | 'pickup') => number
  drawerOpen: boolean
  setDrawerOpen: (v: boolean) => void
  searchOpen: boolean
  setSearchOpen: (v: boolean) => void
  toast: string | null
  notify: (msg: string) => void
  lastOrder: Order | null
  placeOrder: (o: Omit<Order, 'id' | 'placedAt' | 'lines'>) => Order
}

const Ctx = createContext<Store | null>(null)

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}
function save(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage unavailable — keep in memory only */
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>(() => load(`${BRAND_KEY}.cart`, []))
  const [wishlist, setWishlist] = useState<string[]>(() => load(`${BRAND_KEY}.wish`, []))
  const [discountCode, setDiscountCode] = useState<string | null>(() => load(`${BRAND_KEY}.code`, null))
  const [lastOrder, setLastOrder] = useState<Order | null>(() => load(`${BRAND_KEY}.order`, null))
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => {
    save(`${BRAND_KEY}.cart`, cart)
  }, [cart])
  useEffect(() => {
    save(`${BRAND_KEY}.wish`, wishlist)
  }, [wishlist])
  useEffect(() => {
    save(`${BRAND_KEY}.code`, discountCode)
  }, [discountCode])
  useEffect(() => {
    save(`${BRAND_KEY}.order`, lastOrder)
  }, [lastOrder])

  const toastTimer = useRef<number | undefined>(undefined)
  const notify = useCallback((msg: string) => {
    setToast(msg)
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(null), 2600)
  }, [])

  const addToCart: Store['addToCart'] = (slug, option, qty = 1, note, unitPrice) => {
    const p = getProduct(slug)
    if (!p) return
    const opt = p.options.find((o) => o.label === option) ?? p.options[0]
    const price = unitPrice ?? p.price + (opt.delta ?? 0)
    const key = `${slug}|${opt.label}|${note ?? ''}`
    setCart((c) => {
      const existing = c.find((l) => l.key === key)
      if (existing) return c.map((l) => (l.key === key ? { ...l, qty: l.qty + qty } : l))
      return [...c, { key, slug, option: opt.label, qty, unitPrice: price, note }]
    })
  }

  const setQty = (key: string, qty: number) =>
    setCart((c) => (qty <= 0 ? c.filter((l) => l.key !== key) : c.map((l) => (l.key === key ? { ...l, qty } : l))))
  const remove = (key: string) => setCart((c) => c.filter((l) => l.key !== key))
  const clearCart = () => setCart([])

  const toggleWish = (slug: string) =>
    setWishlist((w) => {
      const has = w.includes(slug)
      notify(has ? 'Removed from wishlist' : 'Saved to wishlist')
      return has ? w.filter((s) => s !== slug) : [...w, slug]
    })

  const count = cart.reduce((n, l) => n + l.qty, 0)
  const subtotal = cart.reduce((n, l) => n + l.qty * l.unitPrice, 0)
  const discount = discountCode ? Math.round(subtotal * (DISCOUNT_CODES[discountCode] ?? 0)) : 0

  const applyCode = (code: string) => {
    const c = code.trim().toUpperCase()
    if (DISCOUNT_CODES[c]) {
      setDiscountCode(c)
      return true
    }
    return false
  }

  const shippingFor = (method: 'standard' | 'express' | 'pickup') => {
    if (method === 'pickup') return 0
    if (method === 'express') return 250
    return subtotal - discount >= FREE_SHIPPING_OVER ? 0 : 120
  }

  const placeOrder: Store['placeOrder'] = (o) => {
    const order: Order = {
      ...o,
      lines: cart,
      id: ORDER_PREFIX + Math.random().toString(36).slice(2, 8).toUpperCase(),
      placedAt: new Date().toISOString(),
    }
    setLastOrder(order)
    setCart([])
    setDiscountCode(null)
    return order
  }

  const value = useMemo<Store>(
    () => ({
      cart,
      wishlist,
      addToCart,
      setQty,
      remove,
      clearCart,
      toggleWish,
      isWished: (s) => wishlist.includes(s),
      count,
      subtotal,
      discountCode,
      discount,
      applyCode,
      removeCode: () => setDiscountCode(null),
      shippingFor,
      drawerOpen,
      setDrawerOpen,
      searchOpen,
      setSearchOpen,
      toast,
      notify,
      lastOrder,
      placeOrder,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [cart, wishlist, discountCode, drawerOpen, searchOpen, toast, lastOrder],
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useStore() {
  const s = useContext(Ctx)
  if (!s) throw new Error('useStore must be used within StoreProvider')
  return s
}
