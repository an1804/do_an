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
  /** ONLINE = web checkout; POS = counter sale. Independent of soldByEmail. */
  salesChannel?: 'ONLINE' | 'POS' | string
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
  paidAt?: string | null
  paid?: boolean
  soldByEmail?: string | null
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

const ORDER_PHONE_KEY = 'techstore-order-phone'

export function rememberOrderPhone(code: string, phone: string) {
  if (typeof window === 'undefined') return
  const normalizedCode = code.trim().toUpperCase()
  const digits = phone.replace(/\D/g, '')
  if (!normalizedCode || !digits) return
  window.localStorage.setItem(`${ORDER_PHONE_KEY}:${normalizedCode}`, digits)
}

export function readRememberedOrderPhone(code: string) {
  if (typeof window === 'undefined') return ''
  return window.localStorage.getItem(`${ORDER_PHONE_KEY}:${code.trim().toUpperCase()}`) || ''
}

export async function fetchOrderByCode(code: string): Promise<OrderResponse | null> {
  try {
    const phone = readRememberedOrderPhone(code)
    const { data } = await api.get<OrderResponse>(`/api/orders/${encodeURIComponent(code)}`, {
      params: phone ? { phone } : undefined,
    })
    if (data.customerPhone) rememberOrderPhone(data.code || code, data.customerPhone)
    return data
  } catch {
    return null
  }
}

/** True only for counter POS sales — not online store-pickup with staff KPI. */
export function isPosOrder(order: Pick<OrderResponse, 'salesChannel' | 'soldByEmail'>) {
  if (order.salesChannel) {
    return String(order.salesChannel).toUpperCase() === 'POS'
  }
  // Legacy responses without salesChannel
  return Boolean(order.soldByEmail?.trim())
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
        .replace(/Bien the khong ton tai hoac da ngung ban/g, 'Biến thể không tồn tại hoặc đã ngừng bán')
        .replace(/Khong du ton kho cho san pham/g, 'Không đủ tồn kho cho sản phẩm')
        .replace(/Don QR chua thanh toan, khong the chuyen trang thai/g, 'Đơn QR chưa thanh toán, không thể chuyển trạng thái')
        .replace(/Giao tan noi chi nhan thanh toan QR chuyen khoan/g, 'Giao tận nơi chỉ nhận thanh toán QR chuyển khoản')
        .replace(/Can dang nhap tai khoan de dung diem tich luy/g, 'Cần đăng nhập tài khoản để dùng điểm tích lũy')
        .replace(/Chi duoc dung diem cua so dien thoai tai khoan/g, 'Chỉ được dùng điểm của số điện thoại tài khoản')
        .replace(/Flash sale da het so luong/g, 'Flash sale đã hết số lượng')
        .replace(/Don QR da thanh toan, khong the huy khi chua co hoan tien/g, 'Đơn QR đã thanh toán, không thể hủy khi chưa có hoàn tiền')
        .replace(
          /Ban con don ([A-Z0-9]+) chua thanh toan QR\. Vui long thanh toan hoac cho het han truoc khi dat don moi\./g,
          'Bạn còn đơn $1 chưa thanh toán QR. Vui lòng thanh toán hoặc chờ hết hạn trước khi đặt đơn mới.',
        )
    }
  }
  return 'Không thể đặt hàng. Vui lòng thử lại.'
}
