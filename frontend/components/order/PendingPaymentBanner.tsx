'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'
import { formatCartPrice } from '@/lib/cart'
import {
  clearPendingPayment,
  PENDING_PAYMENT_EVENT,
  readPendingPayment,
  type PendingPayment,
} from '@/lib/pending-payment'

function remainLabel(expiresAt: string, now: number) {
  const end = Date.parse(expiresAt)
  if (Number.isNaN(end)) return null
  const ms = Math.max(0, end - now)
  const totalSec = Math.floor(ms / 1000)
  const mm = Math.floor(totalSec / 60)
  const ss = totalSec % 60
  return {
    expired: ms <= 0,
    text: `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`,
  }
}

export default function PendingPaymentBanner() {
  const pathname = usePathname()
  const [pending, setPending] = useState<PendingPayment | null>(null)
  const [now, setNow] = useState(() => Date.now())
  const [dismissedCode, setDismissedCode] = useState<string | null>(null)

  useEffect(() => {
    const refresh = () => setPending(readPendingPayment())
    refresh()
    window.addEventListener(PENDING_PAYMENT_EVENT, refresh)
    window.addEventListener('storage', refresh)
    window.addEventListener('focus', refresh)
    return () => {
      window.removeEventListener(PENDING_PAYMENT_EVENT, refresh)
      window.removeEventListener('storage', refresh)
      window.removeEventListener('focus', refresh)
    }
  }, [])

  // Re-check whenever user navigates to another shop page.
  useEffect(() => {
    setPending(readPendingPayment())
  }, [pathname])

  useEffect(() => {
    if (!pending) return
    const id = setInterval(() => {
      setNow(Date.now())
      const latest = readPendingPayment()
      if (!latest) {
        setPending(null)
        return
      }
      setPending(latest)
    }, 1000)
    return () => clearInterval(id)
  }, [pending?.code])

  useEffect(() => {
    if (!pending) return
    const end = Date.parse(pending.expiresAt)
    if (!Number.isNaN(end) && end <= Date.now()) {
      clearPendingPayment(pending.code)
      setPending(null)
    }
  }, [pending, now])

  const remain = useMemo(
    () => (pending ? remainLabel(pending.expiresAt, now) : null),
    [pending, now],
  )

  if (!pending || !remain || remain.expired) return null

  const orderPath = `/orders/${encodeURIComponent(pending.code)}`
  const onOrderPage =
    pathname === orderPath ||
    pathname === `/orders/${pending.code}` ||
    Boolean(pathname?.startsWith(`/orders/${pending.code}/`))

  // Still show a compact reminder on the order page? Hide full bar there.
  if (onOrderPage) return null

  if (dismissedCode && dismissedCode.toUpperCase() === pending.code.toUpperCase()) {
    return null
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[60] p-3 sm:p-4">
      <div className="pointer-events-auto mx-auto flex max-w-[720px] flex-col gap-2 rounded-2xl border border-[#F79009] bg-[#FFF7ED] px-4 py-3 text-[#9A3412] shadow-[0_8px_30px_rgba(0,0,0,0.18)] sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 text-[13px] leading-snug sm:text-[14px]">
          <p className="font-header text-[15px] font-bold text-[#B54708]">Bạn còn đơn chưa thanh toán</p>
          <p className="mt-0.5">
            Đơn{' '}
            <Link href={orderPath} className="font-bold underline underline-offset-2">
              #{pending.code}
            </Link>
            {pending.amount != null ? (
              <>
                {' '}
                · <strong>{formatCartPrice(pending.amount)}</strong>
              </>
            ) : null}
            {' '}
            — hết hạn sau <strong className="font-mono text-[#B54708]">{remain.text}</strong>
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Link
            href={orderPath}
            className="inline-flex h-10 flex-1 items-center justify-center rounded-lg bg-[#FC7600] px-4 text-[13px] font-semibold text-white sm:flex-none"
          >
            Thanh toán ngay
          </Link>
          <button
            type="button"
            onClick={() => setDismissedCode(pending.code)}
            className="inline-flex h-10 items-center rounded-lg px-3 text-[12px] font-medium text-[#B54708] hover:bg-[#FFEDD5]"
          >
            Để sau
          </button>
        </div>
      </div>
    </div>
  )
}
