'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { formatCartPrice } from '@/lib/cart'
import { fetchOrderByCode, readRememberedOrderPhone, type OrderResponse } from '@/lib/orders'
import { fetchOrderPayment, paymentMethodLabel, type OrderPaymentInfo } from '@/lib/payment'
import { clearPendingPayment, syncPendingPaymentFromOrder } from '@/lib/pending-payment'

function useCountdown(expiresAt: string | null | undefined, active: boolean) {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (!active || !expiresAt) return
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [active, expiresAt])

  return useMemo(() => {
    if (!expiresAt) return null
    const end = Date.parse(expiresAt)
    if (Number.isNaN(end)) return null
    const remainMs = Math.max(0, end - now)
    const totalSec = Math.floor(remainMs / 1000)
    const mm = Math.floor(totalSec / 60)
    const ss = totalSec % 60
    return {
      expired: remainMs <= 0,
      label: `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`,
      digits: `${String(mm).padStart(2, '0')}${String(ss).padStart(2, '0')}`,
    }
  }, [expiresAt, now])
}

function DigitPair({ value }: { value: string }) {
  return (
    <span className="inline-flex gap-0.5">
      {value.split('').map((d, i) => (
        <span
          key={`${d}-${i}`}
          className="inline-flex h-8 min-w-7 items-center justify-center rounded bg-[#1F2937] px-1.5 font-mono text-[16px] font-bold text-white"
        >
          {d}
        </span>
      ))}
    </span>
  )
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}

export default function OrderConfirmation({ code }: { code: string }) {
  const [order, setOrder] = useState<OrderResponse | null>(null)
  const [payment, setPayment] = useState<OrderPaymentInfo | null>(null)
  const [loading, setLoading] = useState(true)
  const [copied, setCopied] = useState<string | null>(null)
  const [detailsOpen, setDetailsOpen] = useState(false)

  useEffect(() => {
    let alive = true
    let timer: ReturnType<typeof setInterval> | undefined

    const load = async () => {
      const result = await fetchOrderByCode(code)
      if (!alive) return
      setOrder(result)
      let pay: OrderPaymentInfo | null = null
      if (result?.paymentMethod === 'QR_TRANSFER') {
        pay = await fetchOrderPayment(code, result.customerPhone || readRememberedOrderPhone(code))
        if (!alive) return
        setPayment(pay)
      } else {
        setPayment(null)
      }
      if (result) {
        syncPendingPaymentFromOrder({
          code: result.code,
          paymentMethod: String(result.paymentMethod || ''),
          paid: Boolean(result.paid || pay?.paid),
          status: result.status,
          expiresAt: pay?.expiresAt,
          amount: pay?.amount ?? result.total,
        })
      }
      setLoading(false)
    }

    void load()
    timer = setInterval(() => {
      void load()
    }, 5000)

    return () => {
      alive = false
      if (timer) clearInterval(timer)
    }
  }, [code])

  const status = (order?.status || '').toUpperCase()
  const isQrPayment = order?.paymentMethod === 'QR_TRANSFER'
  const paid = Boolean(order?.paid || payment?.paid)
  const awaitingPayment =
    Boolean(isQrPayment) && !paid && status !== 'CANCELLED' && status !== 'COMPLETED'
  const countdown = useCountdown(payment?.expiresAt, awaitingPayment)

  useEffect(() => {
    if (countdown?.expired && order?.code) {
      clearPendingPayment(order.code)
    }
  }, [countdown?.expired, order?.code])

  const onCopy = async (key: string, value: string) => {
    const ok = await copyText(value)
    if (ok) {
      setCopied(key)
      setTimeout(() => setCopied(null), 1500)
    }
  }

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
  const isStoreCash = order.paymentMethod === 'STORE_CASH'
  const showQrPay = awaitingPayment && !(countdown?.expired)
  const showExpired = awaitingPayment && Boolean(countdown?.expired)
  const showPaidQr = Boolean(isQrPayment) && paid
  const showStorePayHint = isStoreCash && !paid && status !== 'COMPLETED' && status !== 'CANCELLED'

  const headline = status === 'CANCELLED' || showExpired
    ? 'Đơn hàng đã hủy / hết hạn thanh toán'
    : status === 'COMPLETED'
      ? 'Đơn hàng thành công'
      : showPaidQr
        ? 'Đã nhận thanh toán'
        : awaitingPayment
          ? 'Đơn hàng chờ thanh toán'
          : status === 'SHIPPING' || status === 'READY_FOR_PICKUP'
            ? 'Đơn hàng đang xử lý'
            : 'Đặt hàng thành công'

  const bankName = payment?.bankName || '—'
  const accountName = payment?.accountName || '—'
  const accountNumber = payment?.accountNumber || '—'
  const transferContent = payment?.transferContent || order.code
  const qrImageUrl = payment?.qrImageUrl || ''
  const amount = payment?.amount ?? order.total

  return (
    <div className="mt-4 flex flex-col gap-4 pb-8">
      {/* Hero status */}
      <section className="rounded-2xl bg-white px-5 py-6 text-center">
        <div
          className={`mx-auto flex size-20 items-center justify-center rounded-full font-header text-[28px] font-bold ${
            showPaidQr || status === 'COMPLETED'
              ? 'bg-emerald-100 text-emerald-700'
              : status === 'CANCELLED' || showExpired
                ? 'bg-[#FEE4E2] text-[#D92D20]'
                : 'bg-[#FFF4E5] text-[#FC7600]'
          }`}
          aria-hidden
        >
          {showPaidQr || status === 'COMPLETED' ? 'OK' : awaitingPayment && !showExpired ? 'QR' : '!'}
        </div>
        <h1
          className={`mt-3 font-header text-[22px] font-bold ${
            showPaidQr || status === 'COMPLETED'
              ? 'text-emerald-600'
              : status === 'CANCELLED' || showExpired
                ? 'text-[#D92D20]'
                : 'text-[#FC7600]'
          }`}
        >
          {headline}
        </h1>
        <p className="mt-2 text-[14px] text-[#667085]">
          {awaitingPayment && !showExpired
            ? `${honorific} ${order.customerName} vui lòng quét QR SePay để hoàn tất đơn.`
            : showExpired
              ? 'Phiên QR đã hết hạn. Đơn sẽ hủy và hoàn tồn khi hệ thống đồng bộ.'
              : `Cảm ơn ${honorific} ${order.customerName}. Hotline: ${order.customerPhone}.`}
        </p>
      </section>

      {/* QR pay card — TGDD-like */}
      {showQrPay ? (
        <section id="pay-qr" className="overflow-hidden rounded-2xl border border-[#FEC84B]/60 bg-white shadow-sm">
          <div className="border-b border-[#FEEE95] bg-[#FFFBEB] px-4 py-3 text-center">
            <p className="font-header text-[15px] font-bold text-[#92400E]">Quét mã QR để chuyển khoản</p>
            <p className="mt-0.5 text-[12px] text-[#B54708]">Chỉ có giá trị thanh toán 1 lần · SePay VietQR</p>
          </div>

          <div className="flex flex-col items-center px-4 py-5">
            {countdown ? (
              <p className="mb-3 flex items-center gap-2 text-[13px] text-[#344054]">
                <span>Hết hạn sau:</span>
                <DigitPair value={countdown.digits.slice(0, 2)} />
                <span className="font-bold text-[#1F2937]">:</span>
                <DigitPair value={countdown.digits.slice(2)} />
              </p>
            ) : null}

            <div className="size-[240px] overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white p-2 shadow-sm">
              {qrImageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={qrImageUrl} alt={`QR thanh toán ${order.code}`} className="size-full object-contain" />
              ) : (
                <div className="flex size-full items-center justify-center text-[12px] text-[#98A2B3]">Đang tải mã QR…</div>
              )}
            </div>

            <p className="mt-4 font-header text-[28px] font-bold tracking-tight text-[#111827]">
              {formatCartPrice(amount)}
            </p>

            <div className="mt-4 w-full max-w-md space-y-2 rounded-xl bg-[#F9FAFB] p-4 text-[13px] text-[#344054]">
              <Row label="Ngân hàng" value={bankName} />
              <Row label="Chủ TK" value={accountName} />
              <Row
                label="Số TK"
                value={accountNumber}
                onCopy={() => void onCopy('stk', accountNumber)}
                copied={copied === 'stk'}
              />
              <Row
                label="Nội dung"
                value={transferContent}
                emphasize
                onCopy={() => void onCopy('nd', transferContent)}
                copied={copied === 'nd'}
              />
            </div>

            <p className="mt-3 text-center text-[12px] text-[#667085]">
              Chuyển đúng số tiền và nội dung. Trang tự cập nhật khi SePay xác nhận (mỗi 5 giây).
            </p>
          </div>
        </section>
      ) : null}

      {showExpired ? (
        <section className="rounded-2xl border border-[#FECDCA] bg-[#FEF3F2] p-5 text-center">
          <p className="font-header text-[16px] font-bold text-[#B42318]">Hết hạn thanh toán QR</p>
          <p className="mt-2 text-[13px] text-[#912018]">
            Vui lòng đặt lại đơn nếu vẫn muốn mua. Mã đơn: <strong>{order.code}</strong>
          </p>
        </section>
      ) : null}

      {showPaidQr ? (
        <section className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-center">
          <p className="font-header text-[16px] font-bold text-emerald-800">Đã thanh toán QR SePay</p>
          <p className="mt-2 text-[14px] text-emerald-800">
            Đơn <strong>{order.code}</strong> đã được xác nhận. Shop sẽ tiếp tục xử lý.
          </p>
        </section>
      ) : null}

      {showStorePayHint ? (
        <section className="rounded-2xl border border-[#FC7600]/40 bg-[#FFF7ED] p-5">
          <h2 className="font-header text-[16px] font-bold text-[#9A3412]">Thanh toán tại cửa hàng</h2>
          <p className="mt-2 text-[14px] text-[#9A3412]">
            Mang mã đơn <strong>{order.code}</strong> đến siêu thị để nhận hàng và thanh toán.
          </p>
          <p className="mt-1 text-[13px] text-[#C2410C]">Số tiền: {formatCartPrice(order.total)}</p>
        </section>
      ) : null}

      {/* Note */}
      <section className="rounded-xl border border-[#FEC84B]/50 bg-[#FFFBEB] px-4 py-3 text-[13px] text-[#92400E]">
        <p className="font-semibold">Lưu ý</p>
        <p className="mt-1 leading-relaxed">
          Chỉ chuyển khoản đúng số TK / QR trên trang này. Không chuyển cho người lạ hay click link lạ từ shipper.
        </p>
      </section>

      {/* Order summary */}
      <section className="rounded-2xl bg-white p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <p className="text-[13px] text-[#667085]">Mã đơn hàng</p>
            <button
              type="button"
              onClick={() => void onCopy('code', order.code)}
              className="mt-0.5 inline-flex items-center gap-2 font-header text-[16px] font-bold text-[#111827]"
            >
              #{order.code}
              <span className="text-[12px] font-medium text-buy-link">{copied === 'code' ? 'Đã chép' : 'Sao chép'}</span>
            </button>
          </div>
          <p className="text-[12px] text-[#667085]">{paymentMethodLabel(order.paymentMethod)}</p>
        </div>

        <div className="mt-3 space-y-1 border-t border-[#E5E7EB] pt-3 text-[13px] text-[#344054]">
          <p>
            <span className="text-[#667085]">Khách:</span> {honorific} {order.customerName}, {order.customerPhone}
          </p>
          <p>
            <span className="text-[#667085]">
              {order.deliveryType === 'STORE' ? 'Nhận tại CH:' : 'Giao tới:'}
            </span>{' '}
            {order.address}
            {order.district ? `, ${order.district}` : ''}, {order.city}
          </p>
          <p className="pt-1 font-header text-[18px] font-bold text-[#D92D20]">
            Tổng thanh toán: {formatCartPrice(order.total)}
          </p>
        </div>

        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={() => {
              setDetailsOpen(true)
              requestAnimationFrame(() => {
                document.getElementById('order-details')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              })
            }}
            className="flex h-11 flex-1 cursor-pointer items-center justify-center rounded-lg border border-buy-link bg-white font-medium text-buy-link"
          >
            Xem chi tiết đơn
          </button>
          <Link
            href="/customer/dashboard"
            className="flex h-11 flex-1 items-center justify-center rounded-lg bg-buy-link font-medium text-white"
          >
            Quản lý đơn hàng
          </Link>
        </div>
      </section>

      {/* Products — click header to expand/collapse */}
      <section id="order-details" className="scroll-mt-28 overflow-hidden rounded-2xl bg-white">
        <button
          type="button"
          onClick={() => setDetailsOpen((open) => !open)}
          className="flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-4 text-left hover:bg-[#F9FAFB]"
          aria-expanded={detailsOpen}
        >
          <span className="font-header text-[16px] font-bold text-[#111827]">Chi tiết đơn hàng</span>
          <span className="flex items-center gap-2 text-[13px] font-medium text-buy-link">
            {detailsOpen ? 'Thu gọn' : 'Xem'}
            <span aria-hidden className={`inline-block transition-transform ${detailsOpen ? 'rotate-180' : ''}`}>
              ▾
            </span>
          </span>
        </button>

        {detailsOpen ? (
          <div className="border-t border-[#E5E7EB] px-5 pb-5 pt-3">
            <ul className="flex flex-col gap-3">
              {order.items.map((item) => {
                const href = item.productSlug ? `/products/${encodeURIComponent(item.productSlug)}` : null
                const meta = (
                  <>
                    <p className="mt-0.5 text-[13px] text-[#667085]">
                      {[item.storage, item.colorName || item.color].filter(Boolean).join(' / ') || 'Mặc định'} · SL:{' '}
                      {item.quantity}
                    </p>
                    <p className="mt-1 font-medium text-[#D92D20]">{formatCartPrice(item.lineTotal)}</p>
                  </>
                )
                return (
                  <li key={`${item.productId}-${item.storage}-${item.color}`} className="rounded-xl border border-[#E5E7EB] p-3">
                    {href ? (
                      <Link href={href} className="flex gap-3 outline-none hover:opacity-90">
                        <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-[#F2F4F7]">
                          <Image
                            src={item.productImage || '/products/placeholder.png'}
                            alt=""
                            fill
                            className="object-contain p-1"
                            sizes="64px"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="line-clamp-2 font-medium text-buy-link underline-offset-2 hover:underline">
                            {item.productName}
                          </p>
                          {meta}
                          <p className="mt-1 text-[12px] font-medium text-buy-link">Xem sản phẩm →</p>
                        </div>
                      </Link>
                    ) : (
                      <div className="flex gap-3">
                        <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-[#F2F4F7]">
                          <Image
                            src={item.productImage || '/products/placeholder.png'}
                            alt=""
                            fill
                            className="object-contain p-1"
                            sizes="64px"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="line-clamp-2 font-medium">{item.productName}</p>
                          {meta}
                        </div>
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>
            <div className="mt-4 space-y-1 border-t border-[#E5E7EB] pt-3 text-[14px]">
              <div className="flex justify-between">
                <span>Tạm tính</span>
                <span>{formatCartPrice(order.subtotal)}</span>
              </div>
              {order.voucherDiscount > 0 ? (
                <div className="flex justify-between text-emerald-700">
                  <span>Giảm voucher</span>
                  <span>-{formatCartPrice(order.voucherDiscount)}</span>
                </div>
              ) : null}
              {order.pointsDiscount > 0 ? (
                <div className="flex justify-between text-emerald-700">
                  <span>Giảm điểm</span>
                  <span>-{formatCartPrice(order.pointsDiscount)}</span>
                </div>
              ) : null}
              <div className="flex justify-between font-header text-[16px] font-bold">
                <span>Tổng cộng</span>
                <span className="text-[#D92D20]">{formatCartPrice(order.total)}</span>
              </div>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setDetailsOpen(true)}
            className="w-full cursor-pointer border-t border-[#E5E7EB] px-5 py-3 text-left text-[13px] text-[#667085] hover:bg-[#F9FAFB]"
          >
            {order.items.length} sản phẩm · Tổng {formatCartPrice(order.total)} — bấm để xem chi tiết
          </button>
        )}
      </section>

      <div className="flex gap-3">
        <Link
          href="/"
          className="inline-flex h-11 flex-1 items-center justify-center rounded-lg border border-buy-link bg-white font-medium text-buy-link"
        >
          Trang chủ
        </Link>
        <Link
          href={showQrPay ? '#pay-qr' : '/products'}
          className={`inline-flex h-11 flex-1 items-center justify-center rounded-lg font-medium ${
            showQrPay ? 'bg-[#B2DDFF] text-[#1849A9]' : 'bg-buy-link text-white'
          }`}
        >
          {showQrPay ? 'Thanh toán' : 'Tiếp tục mua sắm'}
        </Link>
      </div>
    </div>
  )
}

function Row({
  label,
  value,
  emphasize,
  onCopy,
  copied,
}: {
  label: string
  value: string
  emphasize?: boolean
  onCopy?: () => void
  copied?: boolean
}) {
  return (
    <div className="flex items-start justify-between gap-3">
      <span className="shrink-0 text-[#667085]">{label}</span>
      <span className="min-w-0 text-right">
        <span className={emphasize ? 'font-bold text-[#FC7600]' : 'font-semibold text-[#111827]'}>{value}</span>
        {onCopy ? (
          <button type="button" onClick={onCopy} className="ml-2 text-[11px] font-medium text-buy-link">
            {copied ? 'Đã chép' : 'Copy'}
          </button>
        ) : null}
      </span>
    </div>
  )
}
