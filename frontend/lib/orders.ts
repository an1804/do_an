import api from '@/lib/api'

import type { PaymentMethod } from '@/lib/payment'

export type CreateOrderPayload = {
  deliveryType: 'SHIP' | 'STORE'
  paymentMethod: PaymentMethod
  customerTitle: 'anh' | 'chi'
  customerName: string
  customerPhone: string
  city: string
  district: string
  address: string
  voucherCode?: string
  usePoints: boolean
  items: {
    productId: string
    storage?: string
    color?: string
    colorName?: string
    quantity: number
    unitPrice: number
  }[]
}

export type OrderResponse = {
  code: string
  status: string
  deliveryType: string
  paymentMethod: PaymentMethod | string
  customerTitle: string
  customerName: string
  customerPhone: string
  city: string
  district: string
  address: string
  voucherCode?: string | null
  subtotal: number
  voucherDiscount: number
  pointsDiscount: number
  total: number
  createdAt: string
  items: {
    productId: string
    productSlug: string
    productName: string
    productImage: string
    storage?: string
    color?: string
    colorName?: string
    quantity: number
    unitPrice: number
    lineTotal: number
  }[]
}

export async function createOrder(payload: CreateOrderPayload): Promise<OrderResponse> {
  const { data } = await api.post<OrderResponse>('/api/orders', payload)
  return data
}

export async function fetchOrderByCode(code: string): Promise<OrderResponse | null> {
  try {
    const { data } = await api.get<OrderResponse>(`/api/orders/${encodeURIComponent(code)}`)
    return data
  } catch {
    return null
  }
}

export function orderErrorMessage(error: unknown) {
  if (typeof error === 'object' && error && 'response' in error) {
    const response = (error as { response?: { data?: { message?: string } } }).response
    const message = response?.data?.message
    if (message) {
      return message
        .replace(/Ho ten/g, 'Họ tên')
        .replace(/So dien thoai/g, 'Số điện thoại')
        .replace(/khong hop le/g, 'không hợp lệ')
        .replace(/khong duoc de trong/g, 'không được để trống')
        .replace(/Gio hang trong/g, 'Giỏ hàng trống')
        .replace(/Ma giam/g, 'Mã giảm')
        .replace(/Don toi thieu/g, 'Đơn tối thiểu')
        .replace(/San pham/g, 'Sản phẩm')
        .replace(/Dia chi/g, 'Địa chỉ')
        .replace(/Hinh thuc thanh toan/g, 'Hình thức thanh toán')
        .replace(/Giao tan noi chi nhan thanh toan QR chuyen khoan/g, 'Giao tận nơi chỉ nhận thanh toán QR chuyển khoản')
    }
  }
  return 'Không thể đặt hàng. Vui lòng thử lại.'
}
