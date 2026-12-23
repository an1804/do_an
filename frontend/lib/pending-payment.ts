export type PendingPayment = {
  code: string
  expiresAt: string
  amount?: number
  savedAt: number
}

const STORAGE_KEY = 'techstore-pending-qr-payment'
export const PENDING_PAYMENT_EVENT = 'techstore-pending-payment-changed'

/** Fallback window when server expiresAt chưa có (khớp app.sepay.payment-expiration-seconds=300). */
export const PENDING_PAYMENT_WINDOW_MS = 5 * 60 * 1000

function canUseStorage() {
  return typeof window !== 'undefined'
}

function notifyChanged() {
  if (!canUseStorage()) return
  window.dispatchEvent(new Event(PENDING_PAYMENT_EVENT))
}

function isValid(entry: PendingPayment | null): entry is PendingPayment {
  if (!entry || typeof entry.code !== 'string' || !entry.code.trim()) return false
  if (typeof entry.expiresAt !== 'string' || !entry.expiresAt.trim()) return false
  const end = Date.parse(entry.expiresAt)
  return !Number.isNaN(end) && end > Date.now()
}

export function readPendingPayment(): PendingPayment | null {
  if (!canUseStorage()) return null
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as PendingPayment
    if (!isValid(parsed)) {
      window.localStorage.removeItem(STORAGE_KEY)
      return null
    }
    return parsed
  } catch {
    return null
  }
}

export function savePendingPayment(input: {
  code: string
  expiresAt?: string | null
  amount?: number
}): void {
  if (!canUseStorage()) return
  const code = input.code?.trim().toUpperCase()
  if (!code) return
  const expiresAt =
    input.expiresAt && !Number.isNaN(Date.parse(input.expiresAt))
      ? input.expiresAt
      : new Date(Date.now() + PENDING_PAYMENT_WINDOW_MS).toISOString()
  if (Date.parse(expiresAt) <= Date.now()) {
    clearPendingPayment()
    return
  }
  const payload: PendingPayment = {
    code,
    expiresAt,
    amount: input.amount,
    savedAt: Date.now(),
  }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
  notifyChanged()
}

export function clearPendingPayment(code?: string): void {
  if (!canUseStorage()) return
  if (code) {
    const current = readPendingPayment()
    if (current && current.code.toUpperCase() !== code.trim().toUpperCase()) {
      return
    }
  }
  window.localStorage.removeItem(STORAGE_KEY)
  notifyChanged()
}

export function syncPendingPaymentFromOrder(input: {
  code: string
  paymentMethod?: string
  paid?: boolean
  status?: string
  expiresAt?: string | null
  amount?: number
}): void {
  const method = (input.paymentMethod || '').toUpperCase()
  const status = (input.status || '').toUpperCase()
  if (method !== 'QR_TRANSFER') {
    clearPendingPayment(input.code)
    return
  }
  if (input.paid || status === 'CANCELLED' || status === 'COMPLETED') {
    clearPendingPayment(input.code)
    return
  }
  if (input.expiresAt && Date.parse(input.expiresAt) <= Date.now()) {
    clearPendingPayment(input.code)
    return
  }
  savePendingPayment({
    code: input.code,
    expiresAt: input.expiresAt,
    amount: input.amount,
  })
}
