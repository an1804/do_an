'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import MockQr from '@/components/order/MockQr'
import { formatCartPrice } from '@/lib/cart'
import { fetchOrderByCode, type OrderResponse } from '@/lib/orders'
import { paymentMethodLabel, SHOP_BANK } from '@/lib/payment'

export default function OrderConfirmation({ code }: { code: string }) {
  const [order, setOrder] = useState<OrderResponse | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let alive = true
    setLoading(true)
    void fetchOrderByCode(code).then((result) => {
      if (!alive) return
      setOrder(result)
      setLoading(false)
    })
    return () => {
      alive = false
    }
  }, [code])

  if (loading) {
    return <p className="mt-6 rounded-2xl bg-white p-6 text-[#667085]">Đang tải đơn hàng...</p>
  }

  if (!order) {
    return (
      <div className="mt-6 rounded-2xl bg-white p-6 text-center">
        <p className="font-header text-[18px] font-bold">Không tìm thấy đơn hàng</p>
        <Link href="/products" className="mt-4 inline-flex h-11 items-center rounded-lg bg-buy-link px-5 font-medium text-white">
          Tiếp tục mua sắm
        </Link>
      </div>
    )
  }

  const honorific = order.customerTitle === 'chi' ? 'Chị' : 'Anh'
  const isQr = order.paymentMethod === 'QR_TRANSFER' || (!order.paymentMethod && order.deliveryType !== 'STORE')

  return (
    <div className="mt-6 flex flex-col gap-4">
      <section className="rounded-2xl bg-white p-6">
        <p className="text-buy-link">Đặt hàng thành công</p>
        <h1 className="mt-1 font-header text-[24px] font-bold">Mã đơn {order.code}</h1>
        <p className="mt-2 text-[#667085]">
          Cảm ơn {honorific} {order.customerName}. Shop sẽ liên hệ {order.customerPhone} để xác nhận.
        </p>
        <p className="mt-1 text-[13px] text-[#667085]">
          {order.deliveryType === 'STORE' ? 'Nhận tại siêu thị' : 'Giao tận nơi'}: {order.address}
          {order.district ? `, ${order.district}` : ''}, {order.city}
        </p>
        <p className="mt-2 font-medium text-[#252A31]">Thanh toán: {paymentMethodLabel(order.paymentMethod)}</p>
      </section>

      {isQr ? (
        <section className="rounded-2xl bg-white p-5">
          <h2 className="font-header text-[16px] font-bold">Thanh toán QR chuyển khoản</h2>
          <p className="mt-1 text-[13px] text-[#667085]">
            Quét mã hoặc chuyển khoản đúng số tiền, nội dung ghi mã đơn <strong>{order.code}</strong>
          </p>
          <div className="mt-4 flex flex-col items-center gap-4 sm:flex-row sm:items-start">
            <div className="size-[220px] shrink-0 rounded-xl border border-[#E5E7EB] bg-white p-3">
              <MockQr seed={`${order.code}-${order.total}`} label="QR demo (mock)" />
            </div>
            <div className="w-full text-[14px] text-[#344054]">
              <p>
                Ngân hàng: <strong>{SHOP_BANK.bankName}</strong>
              </p>
              <p className="mt-1">
                Chủ TK: <strong>{SHOP_BANK.accountName}</strong>
              </p>
              <p className="mt-1">
                Số TK: <strong>{SHOP_BANK.accountNumber}</strong>
              </p>
              <p className="mt-1">
                Số tiền: <strong className="text-[#D92D20]">{formatCartPrice(order.total)}</strong>
              </p>
              <p className="mt-1">
                Nội dung: <strong>Thanh toan don {order.code}</strong>
              </p>
              <p className="mt-3 text-[13px] text-[#667085]">
                Sau khi chuyển khoản, shop sẽ xác nhận và {order.deliveryType === 'STORE' ? 'chuẩn bị hàng tại siêu thị' : 'tiến hành giao hàng'}.
              </p>
            </div>
          </div>
        </section>
      ) : (
        <section className="rounded-2xl border border-[#FC7600]/40 bg-[#FFF7ED] p-5">
          <h2 className="font-header text-[16px] font-bold text-[#9A3412]">Thanh toán tại cửa hàng</h2>
          <p className="mt-2 text-[14px] text-[#9A3412]">
            Mang mã đơn <strong>{order.code}</strong> đến siêu thị để nhận hàng và thanh toán trực tiếp.
          </p>
          <p className="mt-1 text-[13px] text-[#C2410C]">Số tiền cần thanh toán: {formatCartPrice(order.total)}</p>
        </section>
      )}

      <section className="rounded-2xl bg-white p-4">
        <h2 className="font-header text-[16px] font-bold">Sản phẩm đã đặt</h2>
        <ul className="mt-3 flex flex-col gap-3">
          {order.items.map((item) => (
            <li key={`${item.productId}-${item.storage}-${item.color}`} className="flex gap-3 border-b border-[#E5E7EB] pb-3 last:border-b-0">
              <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-[#F2F4F7]">
                <Image src={item.productImage} alt="" width={64} height={64} className="size-16 object-contain" unoptimized />
              </div>
              <div className="min-w-0 flex-1">
                <p className="line-clamp-2 font-medium">{item.productName}</p>
                <p className="text-[13px] text-[#667085]">
                  {[item.storage, item.colorName].filter(Boolean).join('/')} · SL: {item.quantity}
                </p>
                <p className="font-medium text-[#D92D20]">{formatCartPrice(item.lineTotal)}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl bg-white p-4">
        <h2 className="font-header text-[16px] font-bold">Chi tiết thanh toán</h2>
        <div className="mt-3 flex flex-col gap-2 text-[#667085]">
          <p className="flex justify-between">
            <span>Tổng tiền hàng</span>
            <span>{formatCartPrice(order.subtotal)}</span>
          </p>
          {order.voucherDiscount > 0 ? (
            <p className="flex justify-between">
              <span>Mã giảm {order.voucherCode ? `(${order.voucherCode})` : ''}</span>
              <span className="text-[#D92D20]">−{formatCartPrice(order.voucherDiscount)}</span>
            </p>
          ) : null}
          {order.pointsDiscount > 0 ? (
            <p className="flex justify-between">
              <span>Điểm Quà Tặng VIP</span>
              <span className="text-[#D92D20]">−{formatCartPrice(order.pointsDiscount)}</span>
            </p>
          ) : null}
          <p className="flex justify-between border-t border-[#E5E7EB] pt-2 font-bold text-[#252A31]">
            <span>Tổng thanh toán</span>
            <span className="text-[#D92D20]">{formatCartPrice(order.total)}</span>
          </p>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href="/" className="inline-flex h-11 items-center rounded-lg bg-buy-link px-5 font-medium text-white">
            Về trang chủ
          </Link>
          <Link href="/products" className="inline-flex h-11 items-center rounded-lg border border-[#E5E7EB] px-5 font-medium">
            Mua tiếp
          </Link>
        </div>
      </section>
    </div>
  )
}
