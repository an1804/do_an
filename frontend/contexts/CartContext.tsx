'use client'

import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { cartLineKey, type CartItem } from '@/lib/cart'
import { fetchCartProduct, fetchProductVariants } from '@/lib/catalog'
import { listingName, variantDisplayImage } from '@/lib/products'

const STORAGE_KEY = 'tgcn-cart'

type CartContextType = {
  items: CartItem[]
  selectedKeys: string[]
  addItem: (item: Omit<CartItem, 'key' | 'qty'> & { qty?: number }) => void
  updateVariant: (key: string, next: Omit<CartItem, 'key' | 'qty'>) => void
  setQty: (key: string, qty: number) => void
  toggleSelect: (key: string) => void
  toggleSelectAll: () => void
  removeSelected: () => void
  clear: () => void
  count: number
  /** Increments on each successful add — header can animate. */
  addPulse: number
}

const CartContext = createContext<CartContextType | null>(null)

function readStoredCart(): CartItem[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as CartItem[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [selectedKeys, setSelectedKeys] = useState<string[]>([])
  const [ready, setReady] = useState(false)
  const [addPulse, setAddPulse] = useState(0)

  useEffect(() => {
    const stored = readStoredCart()
    setItems(stored)
    setSelectedKeys(stored.map((item) => item.key))
    setReady(true)
    if (stored.length === 0) return
    let alive = true
    void refreshCartPrices(stored).then((next) => {
      if (alive) setItems(next)
    })
    return () => {
      alive = false
    }
  }, [])

  useEffect(() => {
    if (!ready) return
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items, ready])

  const addItem: CartContextType['addItem'] = (item) => {
    const key = cartLineKey(item.productId, item.storage, item.color)
    const qty = item.qty ?? 1
    setItems((current) => {
      const found = current.find((line) => line.key === key)
      if (found) {
        return current.map((line) =>
          line.key === key
            ? {
                ...line,
                qty: line.qty + qty,
                category: item.category || line.category,
              }
            : line,
        )
      }
      return [...current, { ...item, key, qty }]
    })
    setSelectedKeys((current) => (current.includes(key) ? current : [...current, key]))
    setAddPulse((n) => n + 1)
  }

  const updateVariant = (key: string, next: Omit<CartItem, 'key' | 'qty'>) => {
    const nextKey = cartLineKey(next.productId, next.storage, next.color)
    setItems((current) => {
      const source = current.find((line) => line.key === key)
      if (!source) return current
      const updated: CartItem = {
        ...source,
        ...next,
        key: nextKey,
        qty: source.qty,
        category: next.category || source.category,
      }
      if (nextKey === key) {
        return current.map((line) => (line.key === key ? updated : line))
      }
      const existing = current.find((line) => line.key === nextKey)
      if (!existing) {
        return current.map((line) => (line.key === key ? updated : line))
      }
      return current
        .filter((line) => line.key !== key)
        .map((line) =>
          line.key === nextKey
            ? {
                ...existing,
                ...next,
                key: nextKey,
                qty: existing.qty + source.qty,
                category: next.category || existing.category || source.category,
              }
            : line,
        )
    })
    setSelectedKeys((current) => {
      if (nextKey === key) return current
      const keepSelected = current.includes(key) || current.includes(nextKey)
      const without = current.filter((itemKey) => itemKey !== key && itemKey !== nextKey)
      return keepSelected ? [...without, nextKey] : without
    })
  }

  const setQty = (key: string, qty: number) => {
    if (qty < 1) {
      setItems((current) => current.filter((item) => item.key !== key))
      setSelectedKeys((current) => current.filter((item) => item !== key))
      return
    }
    setItems((current) => current.map((item) => (item.key === key ? { ...item, qty } : item)))
  }

  const toggleSelect = (key: string) => {
    setSelectedKeys((current) => (current.includes(key) ? current.filter((item) => item !== key) : [...current, key]))
  }

  const toggleSelectAll = () => {
    setSelectedKeys((current) => (current.length === items.length ? [] : items.map((item) => item.key)))
  }

  const removeSelected = () => {
    setItems((current) => current.filter((item) => !selectedKeys.includes(item.key)))
    setSelectedKeys([])
  }

  const clear = () => {
    setItems([])
    setSelectedKeys([])
  }

  const value = useMemo(
    () => ({
      items,
      selectedKeys,
      addItem,
      updateVariant,
      setQty,
      toggleSelect,
      toggleSelectAll,
      removeSelected,
      clear,
      count: items.reduce((sum, item) => sum + item.qty, 0),
      addPulse,
    }),
    [items, selectedKeys, addPulse],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

async function refreshCartPrices(items: CartItem[]): Promise<CartItem[]> {
  const next: CartItem[] = []
  for (const item of items) {
    try {
      const product = await fetchCartProduct(item.slug, item.productId)
      const variants = product ? await fetchProductVariants(product.slug) : []
      const variant =
        variants.find((row) => row.storage === item.storage && row.color === item.color) ||
        variants.find((row) => row.color === item.color)
      const price = variant?.unitPrice ?? product?.price ?? item.price
      const storage = variant?.storage || item.storage
      const capacity =
        product?.category === 'phone' || product?.category === 'laptop' || product?.category === 'tablet'
      next.push({
        ...item,
        slug: product?.slug || item.slug,
        name: product ? (capacity && storage ? listingName(product, storage) : product.name) : item.name,
        image: product ? variantDisplayImage(product, variant) : item.image,
        price,
        storage,
        color: variant?.color || item.color,
        colorName: variant?.colorName || item.colorName,
        category: product?.category || item.category,
      })
    } catch {
      next.push(item)
    }
  }
  return next
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within CartProvider')
  return context
}
