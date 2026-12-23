'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { SalesChannelMiniChart } from '@/components/shared/SalesCharts'
import {
  formatSellerPrice,
  listSellerInventory,
  listSellerOrders,
  listSellerProducts,
  type SellerInventoryItem,
  type SellerOrder,
  type SellerProduct,
} from '@/lib/seller'

export default function SellerDashboardPage() {
  return <SellerOverview />
}

function isPosOrder(order: SellerOrder) {
  return Boolean(order.soldByEmail?.trim())
}

function completedStats(orders: SellerOrder[]) {
  const completed = orders.filter((item) => item.status === 'COMPLETED')
  const revenue = completed.reduce((sum, item) => sum + item.total, 0)
  const units = completed.reduce(
    (sum, order) => sum + order.items.reduce((lineSum, line) => lineSum + line.quantity, 0),
    0,
  )
  return {
    count: completed.length,
    revenue,
    units,
    recent: [...completed].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)).slice(0, 6),
  }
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

  const onlineOpen = orders.filter(
    (item) => !isPosOrder(item) && item.status !== 'COMPLETED' && item.status !== 'CANCELLED',
  ).length

  const sales = useMemo(() => {
    const pos = completedStats(orders.filter(isPosOrder))
    const online = completedStats(orders.filter((item) => !isPosOrder(item)))
    return {
      pos,
      online,
      totalRevenue: pos.revenue + online.revenue,
      totalCount: pos.count + online.count,
      totalUnits: pos.units + online.units,
      recent: [...pos.recent, ...online.recent]
        .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
        .slice(0, 8),
    }
  }, [orders])

  return (
    <div className="mx-auto grid max-w-6xl gap-4">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm">
          <p className="text-[#667085]">Đang bán (shop)</p>
          <p className="mt-2 font-header text-[28px] font-bold text-buy-link">{loading ? '—' : active}</p>
        </div>
        <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm">
          <p className="text-[#667085]">Sắp hết hàng (shop)</p>
          <p className="mt-2 font-header text-[28px] font-bold text-[#D92D20]">{loading ? '—' : lowStock}</p>
        </div>
        <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm">
          <p className="text-[#667085]">Đơn online chờ xử lý</p>
          <p className="mt-2 font-header text-[28px] font-bold">{loading ? '—' : onlineOpen}</p>
        </div>
        <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm">
          <p className="text-[#667085]">Doanh thu shop (onl + off)</p>
          <p className="mt-2 font-header text-[22px] font-bold text-[#027A48]">
            {loading ? '—' : formatSellerPrice(sales.totalRevenue)}
          </p>
        </div>
      </div>

      <section className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="font-header text-[18px] font-bold">Doanh số cửa hàng</h2>
            <p className="mt-1 text-[#667085]">
              Đơn hoàn tất · online + POS tại quầy · KPI cá nhân xem tại{' '}
              <Link href="/seller/staff" className="text-buy-link hover:underline">
                Tôi & KPI
              </Link>
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/seller/reports" className="rounded-lg border px-3 py-2 font-semibold hover:bg-[#F8FAFC]">
              Báo cáo
            </Link>
            <Link href="/seller/pos" className="rounded-lg bg-buy-link px-3 py-2 font-semibold text-white">
              Mở POS
            </Link>
          </div>
        </div>

        <div className="mt-4 grid gap-3 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            <div className="rounded-lg bg-[#F8FAFC] px-4 py-3">
              <p className="text-[13px] text-[#667085]">Tổng doanh thu</p>
              <p className="mt-1 font-header text-[22px] font-bold text-[#D92D20]">
                {loading ? '—' : formatSellerPrice(sales.totalRevenue)}
              </p>
              <p className="mt-1 text-[12px] text-[#98A2B3]">
                {loading ? '—' : `${sales.totalCount} đơn · ${sales.totalUnits} SP`}
              </p>
            </div>
            <div className="rounded-lg bg-[#F8FAFC] px-4 py-3">
              <p className="text-[13px] text-[#667085]">Online</p>
              <p className="mt-1 font-header text-[22px] font-bold text-buy-link">
                {loading ? '—' : formatSellerPrice(sales.online.revenue)}
              </p>
              <p className="mt-1 text-[12px] text-[#98A2B3]">
                {loading ? '—' : `${sales.online.count} đơn · ${sales.online.units} SP`}
              </p>
            </div>
            <div className="rounded-lg bg-[#F8FAFC] px-4 py-3">
              <p className="text-[13px] text-[#667085]">Offline / POS</p>
              <p className="mt-1 font-header text-[22px] font-bold text-[#027A48]">
                {loading ? '—' : formatSellerPrice(sales.pos.revenue)}
              </p>
              <p className="mt-1 text-[12px] text-[#98A2B3]">
                {loading ? '—' : `${sales.pos.count} đơn · ${sales.pos.units} SP`}
              </p>
            </div>
          </div>
          <div className="rounded-lg border border-[#E5E7EB] px-3 py-2">
            <p className="px-1 pt-1 text-[13px] font-medium text-[#344054]">Tỷ trọng kênh</p>
            {loading ? (
              <p className="py-8 text-center text-[13px] text-[#98A2B3]">Đang tải...</p>
            ) : (
              <SalesChannelMiniChart onlineTotal={sales.online.revenue} posTotal={sales.pos.revenue} />
            )}
          </div>
        </div>

        {loading ? (
          <p className="mt-4 text-[#667085]">Đang tải doanh số...</p>
        ) : sales.recent.length === 0 ? (
          <div className="mt-4 rounded-lg border border-dashed border-[#E5E7EB] px-4 py-8 text-center text-[#667085]">
            Chưa có đơn hoàn tất. Bán online hoặc tại quầy để ghi nhận doanh số.
          </div>
        ) : (
          <ul className="mt-4 divide-y divide-[#E5E7EB]">
            {sales.recent.map((order) => {
              const pos = isPosOrder(order)
              return (
                <li key={order.code} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-medium">
                      {order.code} · {order.items.map((item) => `${item.productName} ×${item.quantity}`).join(', ')}
                    </p>
                    <p className="text-[13px] text-[#667085]">
                      {pos ? `POS · ${order.soldByEmail || '—'}` : 'Online'} ·{' '}
                      {new Date(order.createdAt).toLocaleString('vi-VN')}
                    </p>
                  </div>
                  <p className="font-semibold text-[#D92D20]">{formatSellerPrice(order.total)}</p>
                </li>
              )
            })}
          </ul>
        )}
      </section>

      <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm">
        <h2 className="font-header text-[18px] font-bold">Việc cần làm</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-[#667085]">
          <li>Tổng quan gồm cả doanh số online và POS (offline)</li>
          <li>
            KPI cá nhân xem tại{' '}
            <Link href="/seller/staff" className="text-buy-link hover:underline">
              Tôi & KPI
            </Link>
          </li>
          <li>Xử lý đơn online chờ / kho → việc chung của shop</li>
        </ul>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href="/seller/pos" className="inline-flex rounded-lg bg-buy-link px-4 py-2.5 font-semibold text-white">
            Mở POS
          </Link>
          <Link
            href="/seller/orders"
            className="inline-flex rounded-lg border border-[#E5E7EB] px-4 py-2.5 font-semibold hover:bg-[#F2F4F7]"
          >
            Đơn shop
          </Link>
          <Link
            href="/seller/reports"
            className="inline-flex rounded-lg border border-[#E5E7EB] px-4 py-2.5 font-semibold hover:bg-[#F2F4F7]"
          >
            Báo cáo
          </Link>
        </div>
      </div>
    </div>
  )
}
