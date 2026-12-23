'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import { CATEGORIES } from '@/lib/products'
import { SELLER_CATEGORY_FILTERS } from '@/lib/seller-filters'
import {
  formatSellerPrice,
  listSellerOrders,
  sellerErrorMessage,
  sellerOrderNextActionLabel,
  sellerOrderNextStatus,
  sellerOrderStatusLabel,
  updateSellerOrderStatus,
  type SellerOrder,
} from '@/lib/seller'

const STATUS_FILTERS = [
  { value: '', label: 'Tất cả' },
  { value: 'WAITING', label: 'Chờ xử lý' },
  { value: 'SHIPPING', label: 'Đang giao' },
  { value: 'READY_FOR_PICKUP', label: 'Sẵn sàng nhận' },
  { value: 'COMPLETED', label: 'Hoàn tất' },
  { value: 'CANCELLED', label: 'Đã hủy' },
]

const DELIVERY_FILTERS = [
  { value: '', label: 'Mọi hình thức' },
  { value: 'SHIP', label: 'Giao tận nơi' },
  { value: 'STORE', label: 'Nhận tại siêu thị' },
]

const CATEGORY_FILTERS = [
  { value: '', label: 'Mọi loại SP' },
  ...CATEGORIES.filter((item) =>
    SELLER_CATEGORY_FILTERS.includes(item.slug as (typeof SELLER_CATEGORY_FILTERS)[number]),
  ).map((item) => ({ value: item.slug, label: item.label })),
]

export default function SellerOrderList() {
  const [orders, setOrders] = useState<SellerOrder[]>([])
  const [status, setStatus] = useState('')
  const [deliveryType, setDeliveryType] = useState('')
  const [category, setCategory] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [busyCode, setBusyCode] = useState<string | null>(null)

  const load = useCallback(async (opts?: { silent?: boolean }) => {
    const silent = Boolean(opts?.silent)
    if (!silent) setLoading(true)
    setError('')
    try {
      setOrders(
        await listSellerOrders({
          status: status || undefined,
          deliveryType: deliveryType || undefined,
          category: category || undefined,
        }),
      )
    } catch (err) {
      setError(sellerErrorMessage(err))
    } finally {
      if (!silent) setLoading(false)
    }
  }, [category, deliveryType, status])

  const hasLoadedOnceRef = useRef(false)

  useEffect(() => {
    const silent = hasLoadedOnceRef.current
    void load({ silent }).finally(() => {
      hasLoadedOnceRef.current = true
    })
  }, [load])

  const advance = async (order: SellerOrder) => {
    const next = sellerOrderNextStatus(order)
    if (!next) return
    setBusyCode(order.code)
    setError('')
    try {
      await updateSellerOrderStatus(order.code, next)
      await load({ silent: true })
    } catch (err) {
      setError(sellerErrorMessage(err))
    } finally {
      setBusyCode(null)
    }
  }

  const cancel = async (order: SellerOrder) => {
    if (order.status === 'COMPLETED' || order.status === 'CANCELLED') return
    if (!window.confirm(`Hủy đơn ${order.code}?`)) return
    setBusyCode(order.code)
    setError('')
    try {
      await updateSellerOrderStatus(order.code, 'CANCELLED')
      await load({ silent: true })
    } catch (err) {
      setError(sellerErrorMessage(err))
    } finally {
      setBusyCode(null)
    }
  }

  return (
    <div className="rounded-2xl bg-white p-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-header text-[18px] font-bold">Đơn hàng online</h2>
          <p className="mt-1 text-[#667085]">Lọc, xử lý giao hàng / nhận tại siêu thị</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className="rounded-lg border border-[#E5E7EB] px-3 py-2 outline-none focus:border-buy-link"
          >
            {STATUS_FILTERS.map((item) => (
              <option key={item.value || 'all'} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
          <select
            value={deliveryType}
            onChange={(event) => setDeliveryType(event.target.value)}
            className="rounded-lg border border-[#E5E7EB] px-3 py-2 outline-none focus:border-buy-link"
          >
            {DELIVERY_FILTERS.map((item) => (
              <option key={item.value || 'all-delivery'} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="rounded-lg border border-[#E5E7EB] px-3 py-2 outline-none focus:border-buy-link"
          >
            {CATEGORY_FILTERS.map((item) => (
              <option key={item.value || 'all-cat'} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {error ? <p className="mt-3 text-[13px] text-[#D92D20]">{error}</p> : null}

      {loading ? (
        <p className="mt-6 text-[#667085]">Đang tải đơn hàng...</p>
      ) : orders.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-[#E5E7EB] px-4 py-10 text-center text-[#667085]">
          Chưa có đơn nào khớp bộ lọc.
        </div>
      ) : (
        <ul className="mt-4 space-y-4">
          {orders.map((order) => {
            const next = sellerOrderNextStatus(order)
            const paidQr = order.paymentMethod === 'QR_TRANSFER' && order.paid === true
            const canCancel = (order.status === 'PENDING' || order.status === 'PROCESSING') && !paidQr
            return (
              <li key={order.code} className="rounded-xl border border-[#E5E7EB] p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold">
                      {order.code}{' '}
                      <span className="ml-2 rounded-full bg-[#F2F4F7] px-2 py-0.5 text-[12px] font-medium text-[#344054]">
                        {sellerOrderStatusLabel(order.status)}
                      </span>
                    </p>
                    <p className="mt-1 text-[13px] text-[#667085]">
                      {order.customerTitle === 'chi' ? 'Chị' : 'Anh'} {order.customerName} · {order.customerPhone}
                    </p>
                    <p className="mt-0.5 text-[13px] text-[#667085]">
                      {order.deliveryType === 'SHIP' ? 'Giao tận nơi' : 'Nhận siêu thị'} ·{' '}
                      {order.paymentMethod === 'STORE_CASH' ? 'Tiền mặt tại siêu thị' : 'QR chuyển khoản'}
                      {order.paymentMethod === 'QR_TRANSFER' && order.paid !== true && order.status === 'PENDING'
                        ? ' · chờ thanh toán'
                        : ''}
                    </p>
                    <p className="mt-0.5 text-[13px] text-[#667085]">
                      {order.address}, {order.district}, {order.city}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-[#D92D20]">{formatSellerPrice(order.total)}</p>
                    <p className="mt-1 text-[12px] text-[#667085]">
                      {new Date(order.createdAt).toLocaleString('vi-VN')}
                    </p>
                  </div>
                </div>

                <ul className="mt-3 space-y-2 border-t border-[#E5E7EB] pt-3">
                  {order.items.map((item, index) => (
                    <li key={`${order.code}-${item.productId}-${index}`} className="flex items-center gap-3">
                      <div className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-[#F2F4F7]">
                        <Image
                          src={item.productImage}
                          alt=""
                          width={48}
                          height={48}
                          className="size-12 object-contain"
                          unoptimized
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="line-clamp-1 font-medium">{item.productName}</p>
                        <p className="text-[12px] text-[#667085]">
                          {[item.storage, item.colorName || item.color].filter(Boolean).join(' · ')} · x
                          {item.quantity}
                        </p>
                      </div>
                      <p className="text-[13px]">{formatSellerPrice(item.lineTotal)}</p>
                    </li>
                  ))}
                </ul>

                <div className="mt-3 flex flex-wrap gap-2">
                  {next ? (
                    <button
                      type="button"
                      disabled={busyCode === order.code}
                      onClick={() => void advance(order)}
                      className="cursor-pointer rounded-lg bg-buy-link px-3 py-2 font-medium text-white disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      {busyCode === order.code ? 'Đang cập nhật...' : sellerOrderNextActionLabel(next)}
                    </button>
                  ) : null}
                  {canCancel ? (
                    <button
                      type="button"
                      disabled={busyCode === order.code}
                      onClick={() => void cancel(order)}
                      className="cursor-pointer rounded-lg border border-[#E5E7EB] px-3 py-2 text-[#E12D39] hover:bg-[#FEF3F2] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Hủy đơn
                    </button>
                  ) : null}
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
