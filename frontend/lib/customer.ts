import api from '@/lib/api'
import { getApiErrorMessage } from '@/lib/auth'
import type { OrderResponse } from '@/lib/orders'
import { formatSellerPrice } from '@/lib/seller'

export type CustomerOrderStatusFilter = 'ALL' | 'RECEIVING' | 'SHIPPING' | 'COMPLETED' | 'CANCELLED'

export async function listCustomerOrders(status?: CustomerOrderStatusFilter) {
  const { data } = await api.get<OrderResponse[]>('/api/customer/orders', {
    params: {
      status: !status || status === 'ALL' ? undefined : status,
    },
  })
  return data
}

export function customerErrorMessage(error: unknown) {
  return getApiErrorMessage(error, 'Không thể tải dữ liệu tài khoản.')
}

export function customerOrderStatusLabel(status: string) {
  switch ((status || '').toUpperCase()) {
    case 'PENDING':
    case 'PROCESSING':
      return 'Đang tiếp nhận'
    case 'SHIPPING':
    case 'READY_FOR_PICKUP':
      return 'Đang giao'
    case 'COMPLETED':
      return 'Thành công'
    case 'CANCELLED':
      return 'Đã hủy'
    default:
      return status || '—'
  }
}

export function customerOrderStatusTone(status: string) {
  switch ((status || '').toUpperCase()) {
    case 'CANCELLED':
      return 'text-[#E12D39]'
    case 'COMPLETED':
      return 'text-[#027A48]'
    case 'SHIPPING':
    case 'READY_FOR_PICKUP':
      return 'text-[#B54708]'
    default:
      return 'text-buy-link'
  }
}

export function formatCustomerPrice(amount: number) {
  return formatSellerPrice(amount).replace('₫', 'đ')
}

export function displayFirstName(fullName?: string | null) {
  const parts = (fullName || '').trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'Khách'
  return parts[parts.length - 1]
}
