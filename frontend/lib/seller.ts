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
  variants?: {
    storage: string
    color: string
    colorName: string
    stock?: number
    unitPrice: number
    originalPrice?: number | null
    image?: string | null
  }[]
}

export async function listSellerProducts() {
  const { data } = await api.get<SellerProduct[]>('/api/seller/products')
  return data
}

export type SellerInventoryItem = {
  id: string
  productId: string
  productName: string
  productSlug: string
  productImage?: string | null
  category: string
  sku?: string | null
  storage: string
  color: string
  colorName: string
  stock: number
  unitPrice: number
  lowStock: boolean
  stockStatus?: 'IN_STOCK' | 'LOW' | 'OUT' | string
}

export type SellerStockRequest = {
  id: string
  variantId: string
  productId: string
  productName: string
  productSlug: string
  category: string
  sku?: string | null
  storage: string
  color: string
  colorName: string
  requestedByEmail: string
  stockBefore: number
  requestedStock: number
  quantityDelta: number
  currentStock: number
  appliedStock: number
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'CANCELLED' | string
  reviewedByEmail?: string | null
  reviewedAt?: string | null
  reviewNote?: string | null
  createdAt: string
}

export type SellerStockMovement = {
  id: string
  variantId: string
  actorEmail: string
  changeType: string
  quantityDelta: number
  stockBefore: number
  stockAfter: number
  referenceCode?: string | null
  note?: string | null
  createdAt: string
}

export type SellerOrder = {
  code: string
  status: string
  deliveryType: string
  paymentMethod: string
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
  const { data } = await api.put<SellerStockRequest>(`/api/seller/inventory/${variantId}/stock`, { stock })
  return data
}

export async function listSellerStockRequests(status?: string) {
  const { data } = await api.get<SellerStockRequest[]>('/api/seller/inventory/stock-requests', {
    params: { status: status || undefined, limit: 50 },
  })
  return data
}

export async function cancelSellerStockRequest(requestId: string) {
  const { data } = await api.post<SellerStockRequest>(
    `/api/seller/inventory/stock-requests/${encodeURIComponent(requestId)}/cancel`,
  )
  return data
}

export async function listSellerStockMovements(variantId: string, limit = 30) {
  const { data } = await api.get<SellerStockMovement[]>(
    `/api/seller/inventory/${encodeURIComponent(variantId)}/movements`,
    { params: { limit } },
  )
  return data
}

export function inventoryStockStatus(stock: number): 'IN_STOCK' | 'LOW' | 'OUT' {
  if (stock <= 0) return 'OUT'
  if (stock <= 5) return 'LOW'
  return 'IN_STOCK'
}

export async function listSellerOrders(params?: {
  status?: string
  deliveryType?: string
  category?: string
  /** sold = đơn POS của tôi (KPI cá nhân) */
  mine?: 'sold'
}) {
  const { data } = await api.get<SellerOrder[]>('/api/seller/orders', {
    params: {
      status: params?.status || undefined,
      deliveryType: params?.deliveryType || undefined,
      category: params?.category || undefined,
      mine: params?.mine || undefined,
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
  voucherCode?: string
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

export type ShopSalesTopSeller = {
  rank: number
  label: string
  quantity: number
  revenue: number
}

export type ShopSalesReport = {
  period: 'day' | 'month' | string
  from: string
  to: string
  branch: string
  orderCount: number
  itemUnits: number
  grossTotal: number
  cashTotal: number
  qrTotal: number
  posTotal: number
  onlineTotal: number
  topSellers?: ShopSalesTopSeller[]
}

export async function getShopSalesReport(params?: {
  period?: 'day' | 'month'
  date?: string
  branch?: string
}) {
  const { data } = await api.get<ShopSalesReport>('/api/seller/reports/sales', {
    params: {
      period: params?.period || 'day',
      date: params?.date || undefined,
      branch: params?.branch || undefined,
    },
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

export function sellerOrderStatusLabel(status: string) {
  switch (status) {
    case 'PENDING':
    case 'PROCESSING':
      return 'Chờ xử lý'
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

export function sellerOrderNextStatus(
  order: Pick<SellerOrder, 'status' | 'deliveryType' | 'paymentMethod' | 'paid'>,
): string | null {
  if (order.status === 'COMPLETED' || order.status === 'CANCELLED') return null
  const unpaidQr = order.paymentMethod === 'QR_TRANSFER' && order.paid !== true
  if (unpaidQr && (order.status === 'PENDING' || order.status === 'PROCESSING')) return null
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
