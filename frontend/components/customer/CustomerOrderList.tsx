'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  customerErrorMessage,
  customerOrderStatusLabel,
  customerOrderStatusTone,
  formatCustomerPrice,
  listCustomerOrders,
  type CustomerOrderStatusFilter,
} from '@/lib/customer'
const TABS: { key: CustomerOrderStatusFilter; label: string }[] = [
  { key: 'ALL', label: 'Tất cả' },
  { key: 'RECEIVING', label: 'Đang tiếp nhận' },
  { key: 'SHIPPING', label: 'Đang giao' },
  { key: 'COMPLETED', label: 'Đã giao' },
  { key: 'CANCELLED', label: 'Đã hủy' },
]

function yearRangeLabel() {
  const now = new Date()
  const end = `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()}`
  const startDate = new Date(now)
  startDate.setFullYear(now.getFullYear() - 1)
  const start = `${String(startDate.getDate()).padStart(2, '0')}/${String(startDate.getMonth() + 1).padStart(2, '0')}/${startDate.getFullYear()}`
  return `Từ ${start} - ${end}`
}

export default function CustomerOrderList() {
  const [tab, setTab] = useState<CustomerOrderStatusFilter>('ALL')
  const [orders, setOrders] = useState<OrderResponse[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const rangeLabel = useMemo(() => yearRangeLabel(), [])

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      setOrders(await listCustomerOrders(tab))
    } catch (err) {
      setError(customerErrorMessage(err))
      setOrders([])
    } finally {
      setLoading(false)
    }
  }, [tab])

  useEffect(() => {
    void load()
  }, [load])

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="font-header text-[20px] font-bold text-[#252A31]">Đơn hàng đã mua</h1>
          <p className="mt-1 text-[13px] text-[#667085]">{rangeLabel}</p>
        </div>
        <button
          type="button"
          onClick={() => void load()}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#E5E7EB] px-3 py-2 text-[13px] font-medium text-[#344054] hover:bg-[#F8FAFC]"
        >
          <CalendarIcon />
          Đổi
        </button>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {TABS.map((item) => {
          const active = tab === item.key
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key)}
              className={`cursor-pointer rounded-full border px-3 py-1.5 text-[13px] font-medium transition-colors ${
                active
                  ? 'border-buy-link bg-buy-link-bg text-buy-link'
                  : 'border-[#E5E7EB] text-[#667085] hover:border-buy-link hover:text-buy-link'
              }`}
            >
              {item.label}
            </button>
          )
        })}
      </div>

      {error ? <p className="mt-4 text-[13px] text-[#D92D20]">{error}</p> : null}

      {loading ? (
        <p className="mt-6 text-[#667085]">Đang tải đơn hàng...</p>
      ) : orders.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-[#E5E7EB] px-4 py-12 text-center">
          <p className="font-medium text-[#344054]">Chưa có đơn hàng phù hợp</p>
          <p className="mt-1 text-[13px] text-[#667085]">Đơn đặt bằng đúng SĐT tài khoản sẽ hiện tại đây.</p>
          <Link
            href="/products"
            className="mt-4 inline-flex h-10 items-center rounded-lg bg-buy-link px-4 text-[13px] font-semibold text-white"
          >
            Mua sắm ngay
          </Link>
        </div>
      ) : (
        <ul className="mt-4 space-y-3">
          {orders.map((order) => {
            const first = order.items[0]
            const extra = Math.max(0, order.items.length - 1)
            return (
              <li key={order.code} className="rounded-xl border border-[#E5E7EB] bg-[#F8FBFF] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[13px] text-[#344054]">
                    Đơn hàng:{' '}
                    <span className="font-mono font-semibold text-[#252A31]">#{order.code}</span>
                  </p>
                  <span className={`text-[13px] font-semibold ${customerOrderStatusTone(order.status)}`}>
                    {customerOrderStatusLabel(order.status)}
                  </span>
                </div>
                <div className="mt-3 flex gap-3">
                  <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-white">
                    {first?.productImage ? (
                      <Image
                        src={first.productImage}
                        alt=""
                        width={64}
                        height={64}
                        className="size-16 object-contain"
                        unoptimized
                      />
                    ) : null}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-[14px] font-medium text-[#252A31]">
                      {first?.productName || 'Sản phẩm'}
                      {extra > 0 ? ` +${extra} sản phẩm` : ''}
                    </p>
                    <p className="mt-2 text-[13px] text-[#667085]">
                      Tổng tiền hàng:{' '}
                      <span className="font-semibold text-[#D92D20]">{formatCustomerPrice(order.total)}</span>
                    </p>
                  </div>
                </div>
                <div className="mt-3 flex justify-end">
                  <Link href={`/orders/${order.code}`} className="text-[13px] font-medium text-buy-link hover:underline">
                    Xem chi tiết ›
                  </Link>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M8 3v4M16 3v4M3 10h18" />
    </svg>
  )
}
