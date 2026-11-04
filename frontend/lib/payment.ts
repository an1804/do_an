export type PaymentMethod = 'QR_TRANSFER' | 'STORE_CASH'

export const SHOP_BANK = {
  bankName: 'Techcombank',
  accountName: 'CONG TY TECHSTORE',
  accountNumber: '1903 6688 6688',
} as const

export function paymentMethodLabel(method: string) {
  if (method === 'STORE_CASH') return 'Thanh toán tại cửa hàng'
  return 'QR chuyển khoản online'
}

export function defaultPaymentForDelivery(delivery: 'ship' | 'store'): PaymentMethod {
  return delivery === 'ship' ? 'QR_TRANSFER' : 'STORE_CASH'
}
