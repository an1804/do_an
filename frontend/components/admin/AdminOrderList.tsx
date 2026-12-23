'use client'

import Image from 'next/image'
import { useCallback, useEffect, useState } from 'react'
import {
  adminOpsError,
  formatAdminOpsPrice,
  listAdminOrders,
  updateAdminOrderStatus,
} from '@/lib/admin-ops'
import type { OrderResponse } from '@/lib/orders'
import { CATEGORIES } from '@/lib/products'
import {
  sellerOrderNextActionLabel,
  sellerOrderNextStatus,
  sellerOrderStatusLabel,
} from '@/lib/seller'

function paymentLabel(method: string) {
  return method === 'STORE_CASH' ? 'Tiền mặt tại siêu thị' : 'QR chuyển khoản'
}

function deliveryLabel(type: string) {
  return type === 'SHIP' ? 'Giao tận nơi' : 'Nhận tại siêu thị'
}

export default function AdminOrderList() {
  const [orders, setOrders] = useState<OrderResponse[]>([])
  const [status, setStatus] = useState('')
  const [deliveryType, setDeliveryType] = useState('')
  const [category, setCategory] = useState('')
  const [q, setQ] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [busyCode, setBusyCode] = useState<string | null>(null)
  const [openCode, setOpenCode] = useState<string | null>(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      setOrders(
        await listAdminOrders({
          status: status || undefined,
          deliveryType: deliveryType || undefined,
          q: q.trim() || undefined,
          category: category || undefined,
        }),
      )
    } catch (err) {
      setError(adminOpsError(err))
    } finally {
      setLoading(false)
    }
  }, [category, deliveryType, q, status])

  useEffect(() => {
    const timer = window.setTimeout(() => void load(), 250)
    return () => window.clearTimeout(timer)
  }, [load])

  const advance = async (order: OrderResponse) => {
    const next = sellerOrderNextStatus(order)
    if (!next) return
    setBusyCode(order.code)
    try {
      await updateAdminOrderStatus(order.code, next)
      await load()
    } catch (err) {
      setError(adminOpsError(err))
    } finally {
      setBusyCode(null)
    }
  }

  return (
    <div className="rounded-2xl bg-white p-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-header text-[18px] font-bold">Đơn hàng toàn hệ thống</h2>
          <p className="mt-1 text-[#667085]">Online + POS · xem chi tiết · can thiệp trạng thái</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Mã / tên / SĐT"
            className="rounded-lg border px-3 py-2 outline-none focus:border-buy-link"
          />
          <select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-lg border px-3 py-2">
            <option value="">Tất cả TT</option>
            <option value="WAITING">Chờ xử lý</option>
            <option value="SHIPPING">Đang giao</option>
            <option value="READY_FOR_PICKUP">Sẵn sàng nhận</option>
            <option value="COMPLETED">Hoàn tất</option>
            <option value="CANCELLED">Đã hủy</option>
          </select>
          <select
            value={deliveryType}
            onChange={(e) => setDeliveryType(e.target.value)}
            className="rounded-lg border px-3 py-2"
          >
            <option value="">Tất cả HT</option>
            <option value="SHIP">Giao tận nơi</option>
            <option value="STORE">Nhận tại siêu thị</option>
          </select>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-lg border px-3 py-2"
          >
            <option value="">Mọi loại SP</option>
            {CATEGORIES.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      {error ? <p className="mt-3 text-[13px] text-[#D92D20]">{error}</p> : null}
      {loading ? (
        <p className="mt-6 text-[#667085]">Đang tải...</p>
      ) : orders.length === 0 ? (
        <p className="mt-6 text-[#667085]">Không có đơn phù hợp.</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {orders.map((order) => {
            const next = sellerOrderNextStatus(order)
            const expanded = openCode === order.code
            return (
              <li key={order.code} className="rounded-xl border px-4 py-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-mono font-semibold text-buy-link">
                      {order.code}{' '}
                      <span className="ml-1 rounded-full bg-[#F2F4F7] px-2 py-0.5 font-sans text-[12px] font-medium text-[#344054]">
                        {sellerOrderStatusLabel(order.status)}
                      </span>
                    </p>
                    <p className="mt-1 text-[13px] text-[#667085]">
                      {order.customerTitle === 'chi' ? 'Chị' : 'Anh'} {order.customerName} · {order.customerPhone}
                    </p>
                    <p className="text-[13px] font-medium">{formatAdminOpsPrice(order.total)}</p>
                    <p className="mt-0.5 text-[12px] text-[#98A2B3]">
                      {new Date(order.createdAt).toLocaleString('vi-VN')} · {deliveryLabel(order.deliveryType)}
                      {order.paymentMethod === 'QR_TRANSFER' && order.paid !== true && order.status === 'PENDING'
                        ? ' · chờ thanh toán'
                        : ''}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setOpenCode(expanded ? null : order.code)}
                      className="cursor-pointer rounded-lg border border-[#E5E7EB] px-3 py-2 text-[13px] font-medium hover:bg-[#F8FAFC]"
                    >
                      {expanded ? 'Thu gọn' : 'Chi tiết'}
                    </button>
                    {next ? (
                      <button
                        type="button"
                        disabled={busyCode === order.code}
                        onClick={() => void advance(order)}
                        className="cursor-pointer rounded-lg bg-buy-link px-3 py-2 text-[13px] font-medium text-white disabled:opacity-40"
                      >
                        {sellerOrderNextActionLabel(next)}
                      </button>
                    ) : null}
                    {(order.status === 'PENDING' || order.status === 'PROCESSING')
                    && !(order.paymentMethod === 'QR_TRANSFER' && order.paid === true) ? (
                      <button
                        type="button"
                        disabled={busyCode === order.code}
                        onClick={() => {
                          if (!window.confirm(`Hủy đơn ${order.code}?`)) return
                          setBusyCode(order.code)
                          void updateAdminOrderStatus(order.code, 'CANCELLED')
                            .then(load)
                            .catch((err) => setError(adminOpsError(err)))
                            .finally(() => setBusyCode(null))
                        }}
                        className="cursor-pointer rounded-lg border border-[#FEE4E2] px-3 py-2 text-[13px] text-[#B42318] disabled:opacity-40"
                      >
                        Hủy
                      </button>
                    ) : null}
                  </div>
                </div>

                {expanded ? (
                  <div className="mt-3 space-y-3 border-t border-[#E5E7EB] pt-3">
                    <div className="grid gap-2 text-[13px] text-[#344054] sm:grid-cols-2">
                      <p>
                        <span className="text-[#667085]">Hình thức: </span>
                        {deliveryLabel(order.deliveryType)} · {paymentLabel(String(order.paymentMethod))}
                      </p>
                      <p>
                        <span className="text-[#667085]">Địa chỉ: </span>
                        {order.address}, {order.district}, {order.city}
                      </p>
                      {order.voucherCode ? (
                        <p>
                          <span className="text-[#667085]">Voucher: </span>
                          {order.voucherCode}
                          {order.voucherDiscount > 0
                            ? ` (−${formatAdminOpsPrice(order.voucherDiscount)})`
                            : ''}
                        </p>
                      ) : null}
                      {order.pointsDiscount > 0 ? (
                        <p>
                          <span className="text-[#667085]">Điểm: </span>−
                          {formatAdminOpsPrice(order.pointsDiscount)}
                        </p>
                      ) : null}
                      {order.soldByEmail ? (
                        <p>
                          <span className="text-[#667085]">NV bán: </span>
                          {order.soldByEmail}
                        </p>
                      ) : null}
                      <p>
                        <span className="text-[#667085]">Tạm tính: </span>
                        {formatAdminOpsPrice(order.subtotal)}
                      </p>
                      <p className="font-semibold">
                        <span className="font-normal text-[#667085]">Thanh toán: </span>
                        {formatAdminOpsPrice(order.total)}
                      </p>
                    </div>

                    <ul className="space-y-2">
                      {(order.items || []).map((item, index) => (
                        <li
                          key={`${order.code}-${item.productId}-${index}`}
                          className="flex items-center gap-3 rounded-lg bg-[#F8FAFC] px-3 py-2"
                        >
                          <div className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-white">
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
                              {item.quantity} · {formatAdminOpsPrice(item.unitPrice)}
                            </p>
                          </div>
                          <p className="text-[13px] font-medium">{formatAdminOpsPrice(item.lineTotal)}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
