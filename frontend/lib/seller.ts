import api from '@/lib/api'
import { getApiErrorMessage } from '@/lib/auth'
import type { ProductCategory } from '@/lib/products'

export type SellerProduct = {
  id: string
  slug: string
  name: string
  category: ProductCategory | string
  price: number
  originalPrice?: number | null
  image: string
  shortDescription: string
  status: 'ACTIVE' | 'HIDDEN' | string
  specs: { label: string; value: string }[]
}

export type UpsertSellerProductInput = {
  slug: string
  name: string
  category: string
  price: number
  originalPrice?: number | null
  image: string
  shortDescription: string
  specs: { label: string; value: string }[]
}

export async function listSellerProducts() {
  const { data } = await api.get<SellerProduct[]>('/api/seller/products')
  return data
}

export async function createSellerProduct(payload: UpsertSellerProductInput) {
  const { data } = await api.post<SellerProduct>('/api/seller/products', payload)
  return data
}

export async function updateSellerProduct(id: string, payload: UpsertSellerProductInput) {
  const { data } = await api.put<SellerProduct>(`/api/seller/products/${id}`, payload)
  return data
}

export async function hideSellerProduct(id: string) {
  await api.delete(`/api/seller/products/${id}`)
}

export type SellerInventoryItem = {
  id: string
  productId: string
  productName: string
  productSlug: string
  category: string
  storage: string
  color: string
  colorName: string
  stock: number
  unitPrice: number
  lowStock: boolean
}

export type SellerOrder = {
  code: string
  status: string
  deliveryType: string
  paymentMethod: string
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

export async function listSellerInventory(params?: { q?: string; lowStockOnly?: boolean }) {
  const { data } = await api.get<SellerInventoryItem[]>('/api/seller/inventory', {
    params: {
      q: params?.q || undefined,
      lowStockOnly: params?.lowStockOnly ? true : undefined,
    },
  })
  return data
}

export async function updateSellerVariantStock(variantId: string, stock: number) {
  const { data } = await api.put<SellerInventoryItem>(`/api/seller/inventory/${variantId}/stock`, { stock })
  return data
}

export async function listSellerOrders(params?: { status?: string; deliveryType?: string }) {
  const { data } = await api.get<SellerOrder[]>('/api/seller/orders', {
    params: {
      status: params?.status || undefined,
      deliveryType: params?.deliveryType || undefined,
    },
  })
  return data
}

export async function updateSellerOrderStatus(code: string, status: string) {
  const { data } = await api.put<SellerOrder>(`/api/seller/orders/${encodeURIComponent(code)}/status`, { status })
  return data
}

export type CreatePosSaleInput = {
  paymentMethod: 'STORE_CASH' | 'QR_TRANSFER'
  customerTitle?: 'anh' | 'chi'
  customerName?: string
  customerPhone?: string
  storeName?: string
  items: { variantId: string; quantity: number }[]
}

export async function createPosSale(payload: CreatePosSaleInput) {
  const { data } = await api.post<SellerOrder>('/api/seller/pos/sales', {
    ...payload,
    items: payload.items.map((item) => ({
      variantId: Number(item.variantId),
      quantity: item.quantity,
    })),
  })
  return data
}

export type SellerStaffMember = {
  email: string
  fullName: string
  staffRole: string
  shopName: string
}

export async function listSellerStaff() {
  const { data } = await api.get<SellerStaffMember[]>('/api/seller/staff')
  return data
}

export async function createSellerAccount(payload: { fullName: string; email: string; password: string }) {
  const { data } = await api.post<SellerStaffMember>('/api/seller/staff', payload)
  return data
}

export function sellerOrderStatusLabel(status: string) {
  switch (status) {
    case 'PENDING':
      return 'Chờ xử lý'
    case 'PROCESSING':
      return 'Đang xử lý'
    case 'SHIPPING':
      return 'Đang giao'
    case 'READY_FOR_PICKUP':
      return 'Sẵn sàng nhận'
    case 'COMPLETED':
      return 'Hoàn tất'
    case 'CANCELLED':
      return 'Đã hủy'
    default:
      return status
  }
}

export function sellerOrderNextStatus(order: Pick<SellerOrder, 'status' | 'deliveryType'>): string | null {
  if (order.status === 'COMPLETED' || order.status === 'CANCELLED') return null
  if (order.deliveryType === 'SHIP') {
    if (order.status === 'PENDING' || order.status === 'PROCESSING') return 'SHIPPING'
    if (order.status === 'SHIPPING') return 'COMPLETED'
    return null
  }
  if (order.status === 'PENDING' || order.status === 'PROCESSING') return 'READY_FOR_PICKUP'
  if (order.status === 'READY_FOR_PICKUP') return 'COMPLETED'
  return null
}

export function sellerOrderNextActionLabel(nextStatus: string) {
  switch (nextStatus) {
    case 'SHIPPING':
      return 'Giao hàng'
    case 'READY_FOR_PICKUP':
      return 'Sẵn sàng nhận'
    case 'COMPLETED':
      return 'Hoàn tất'
    default:
      return 'Cập nhật'
  }
}

export function sellerErrorMessage(error: unknown) {
  return getApiErrorMessage(error, 'Không thể thực hiện. Vui lòng thử lại.')
}

export function slugifyProductName(name: string) {
  return name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 140)
}

export function formatSellerPrice(amount: number) {
  return `${Math.round(amount).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}₫`
}
