'use client'

import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { cartLineKey, type CartItem } from '@/lib/cart'

const STORAGE_KEY = 'tgcn-cart'

type CartContextType = {
  items: CartItem[]
  selectedKeys: string[]
  addItem: (item: Omit<CartItem, 'key' | 'qty'> & { qty?: number }) => void
  setQty: (key: string, qty: number) => void
  toggleSelect: (key: string) => void
  toggleSelectAll: () => void
  removeSelected: () => void
  clear: () => void
  count: number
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

  useEffect(() => {
    const stored = readStoredCart()
    setItems(stored)
    setSelectedKeys(stored.map((item) => item.key))
    setReady(true)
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
        return current.map((line) => (line.key === key ? { ...line, qty: line.qty + qty } : line))
      }
      return [...current, { ...item, key, qty }]
    })
    setSelectedKeys((current) => (current.includes(key) ? current : [...current, key]))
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
      setQty,
      toggleSelect,
      toggleSelectAll,
      removeSelected,
      clear,
      count: items.reduce((sum, item) => sum + item.qty, 0),
    }),
    [items, selectedKeys],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within CartProvider')
  return context
}
