'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import AuthGate from '@/components/auth/AuthGate'
import SellerShell from '@/components/seller/SellerShell'
import {
  listSellerInventory,
  listSellerOrders,
  listSellerProducts,
  type SellerInventoryItem,
  type SellerOrder,
  type SellerProduct,
} from '@/lib/seller'

export default function SellerDashboardPage() {
  return (
    <AuthGate roles={['SELLER']}>
      <SellerShell>
        <SellerOverview />
      </SellerShell>
    </AuthGate>
  )
}

function SellerOverview() {
  const [products, setProducts] = useState<SellerProduct[]>([])
  const [inventory, setInventory] = useState<SellerInventoryItem[]>([])
  const [orders, setOrders] = useState<SellerOrder[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let alive = true
    void Promise.all([listSellerProducts(), listSellerInventory(), listSellerOrders()])
      .then(([productItems, inventoryItems, orderItems]) => {
        if (!alive) return
        setProducts(productItems)
        setInventory(inventoryItems)
        setOrders(orderItems)
      })
      .catch(() => {
        if (!alive) return
        setProducts([])
        setInventory([])
        setOrders([])
      })
      .finally(() => {
        if (alive) setLoading(false)
      })
    return () => {
      alive = false
    }
  }, [])

  const active = products.filter((item) => item.status === 'ACTIVE').length
  const lowStock = inventory.filter((item) => item.lowStock).length
  const openOrders = orders.filter((item) => item.status !== 'COMPLETED' && item.status !== 'CANCELLED').length

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <div className="rounded-2xl bg-white p-5">
        <p className="text-[#667085]">Đang bán</p>
        <p className="mt-2 font-header text-[28px] font-bold text-buy-link">{loading ? '—' : active}</p>
      </div>
      <div className="rounded-2xl bg-white p-5">
        <p className="text-[#667085]">Biến thể sắp hết</p>
        <p className="mt-2 font-header text-[28px] font-bold text-[#D92D20]">{loading ? '—' : lowStock}</p>
      </div>
      <div className="rounded-2xl bg-white p-5">
        <p className="text-[#667085]">Đơn đang xử lý</p>
        <p className="mt-2 font-header text-[28px] font-bold">{loading ? '—' : openOrders}</p>
      </div>
      <div className="rounded-2xl bg-white p-5 sm:col-span-3">
        <h2 className="font-header text-[18px] font-bold">Việc cần làm</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-[#667085]">
          <li>Bán tại quầy trên mục POS (thu tiền / QR, trừ tồn ngay)</li>
          <li>Cập nhật tồn kho biến thể trên mục Kho</li>
          <li>Xử lý đơn giao tận nơi / nhận siêu thị trên mục Đơn hàng</li>
        </ul>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href="/seller/pos" className="inline-flex rounded-xl bg-buy-link px-4 py-2.5 font-semibold text-white">
            Mở POS
          </Link>
          <Link
            href="/seller/orders"
            className="inline-flex rounded-xl border border-[#E5E7EB] px-4 py-2.5 font-semibold hover:bg-[#F2F4F7]"
          >
            Xử lý đơn
          </Link>
        </div>
      </div>
    </div>
  )
}
