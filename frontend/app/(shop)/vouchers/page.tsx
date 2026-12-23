'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import ShopShell from '@/components/site/ShopShell'
import { formatSellerPrice } from '@/lib/seller'
import { listPublicActiveVouchers, voucherErrorMessage, type Voucher } from '@/lib/vouchers'

export default function VouchersPage() {
  const [vouchers, setVouchers] = useState<Voucher[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      setLoading(true)
      setError('')
      try {
        const rows = await listPublicActiveVouchers()
        if (!cancelled) setVouchers(rows)
      } catch (err) {
        if (!cancelled) setError(voucherErrorMessage(err))
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <ShopShell>
      <main className="mx-auto w-full max-w-[1200px] px-4 py-10">
        <h1 className="font-display text-2xl font-extrabold text-on-surface">Voucher đang chạy</h1>
        <p className="mt-3 text-on-surface-variant">
          Áp mã khi thanh toán online hoặc nhờ nhân viên quầy áp trên POS.
        </p>

        {error ? <p className="mt-4 text-[13px] text-[#D92D20]">{error}</p> : null}

        {loading ? (
          <p className="mt-6 text-on-surface-variant">Đang tải...</p>
        ) : vouchers.length === 0 ? (
          <p className="mt-6 text-on-surface-variant">Hiện chưa có mã giảm giá đang hoạt động.</p>
        ) : (
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {vouchers.map((voucher) => (
              <li key={voucher.id} className="rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-sm">
                <p className="font-mono text-[15px] font-semibold text-buy-link">{voucher.code}</p>
                <p className="mt-1 font-medium text-on-surface">{voucher.title}</p>
                <p className="mt-2 text-[13px] text-on-surface-variant">{voucher.summaryLabel}</p>
                <p className="mt-2 text-[12px] font-medium text-on-surface">
                  Còn lại {voucher.remainingQuantity}/{voucher.totalQuantity}
                </p>
                {voucher.minOrderAmount > 0 ? (
                  <p className="mt-1 text-[12px] text-[#98A2B3]">
                    Đơn từ {formatSellerPrice(voucher.minOrderAmount)}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        )}

        <Link
          href="/products"
          className="mt-8 inline-flex h-11 items-center rounded-md bg-sale px-5 font-display text-sm font-semibold text-on-sale"
        >
          Tiếp tục mua sắm
        </Link>
      </main>
    </ShopShell>
  )
}
