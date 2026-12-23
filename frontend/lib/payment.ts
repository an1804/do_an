export type PaymentMethod = 'QR_TRANSFER' | 'STORE_CASH'

export type OrderPaymentInfo = {
  orderCode: string
  amount: number
  paymentMethod: string
  paid: boolean
  bankName: string
  bankCode: string
  accountNumber: string
  accountName: string
  transferContent: string
  qrImageUrl: string
  status: string
  expiresAt?: string | null
}

export function paymentMethodLabel(method: string) {
  if (method === 'STORE_CASH') return 'Thanh toán tại cửa hàng'
  return 'QR chuyển khoản online (SePay)'
}

export function defaultPaymentForDelivery(delivery: 'ship' | 'store'): PaymentMethod {
  return delivery === 'ship' ? 'QR_TRANSFER' : 'STORE_CASH'
}

function apiBase() {
  if (typeof window === 'undefined') {
    return process.env.BACKEND_API_URL || 'http://localhost:8081'
  }
  return process.env.NEXT_PUBLIC_API_URL || ''
}

export async function fetchOrderPayment(code: string, phone?: string): Promise<OrderPaymentInfo | null> {
  try {
    const digits = (phone || '').replace(/\D/g, '')
    const suffix = digits ? `?phone=${encodeURIComponent(digits)}` : ''
    const response = await fetch(`${apiBase()}/api/orders/${encodeURIComponent(code)}/payment${suffix}`, {
      cache: 'no-store',
      credentials: 'include',
    })
    if (!response.ok) return null
    return (await response.json()) as OrderPaymentInfo
  } catch {
    return null
  }
}
