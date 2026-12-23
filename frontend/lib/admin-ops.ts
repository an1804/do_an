import api from '@/lib/api'
import { getApiErrorMessage } from '@/lib/auth'
import { formatSellerPrice } from '@/lib/seller'
import type { OrderResponse } from '@/lib/orders'

export type AdminStore = {
  id: string
  name: string
  phone: string
  address: string
  city: string
  district: string
  active: boolean
  createdAt?: string | null
}

export type UpsertStoreInput = {
  name: string
  phone?: string
  address: string
  city: string
  district: string
  active: boolean
}

export type AdminCategory = {
  id: string
  slug: string
  label: string
}

export type AdminInventoryItem = {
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
  stockStatus?: string
}

export type AdminCustomer = {
  accountId: string
  email: string
  fullName: string
  phone: string
  enabled: boolean
  loyaltyPoints: number
  totalSpent: number
  membershipTierCode: string
  lifetimeSpent: number
  tierManualLocked: boolean
}

export type AdminSalesReport = {
  period: string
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
  topSellers: { rank: number; label: string; quantity: number; revenue: number }[]
}

export type AdminStaffKpiRow = {
  rank: number
  email: string
  fullName: string
  employeeCode: string
  staffRole: string
  storeName?: string | null
  enabled: boolean
  orderCount: number
  itemUnits: number
  revenue: number
  morningOrders: number
  morningRevenue: number
  afternoonOrders: number
  afternoonRevenue: number
  eveningOrders: number
  eveningRevenue: number
}

export type AdminStaffPerformanceReport = {
  period: string
  from: string
  to: string
  staff: AdminStaffKpiRow[]
}

export function adminOpsError(error: unknown) {
  return getApiErrorMessage(error, 'Không thể thực hiện thao tác admin.')
}

export { formatSellerPrice as formatAdminOpsPrice }

export async function listAdminStores() {
  const { data } = await api.get<Record<string, unknown>[]>('/api/admin/stores')
  return data.map((row) => ({
    id: String(row.id),
    name: String(row.name || ''),
    phone: String(row.phone || ''),
    address: String(row.address || ''),
    city: String(row.city || ''),
    district: String(row.district || ''),
    active: Boolean(row.active),
    createdAt: row.createdAt == null ? null : String(row.createdAt),
  })) as AdminStore[]
}

export async function createAdminStore(payload: UpsertStoreInput) {
  const { data } = await api.post<Record<string, unknown>>('/api/admin/stores', payload)
  return data
}

export async function updateAdminStore(id: string, payload: UpsertStoreInput) {
  const { data } = await api.put<Record<string, unknown>>(`/api/admin/stores/${id}`, payload)
  return data
}

export async function deleteAdminStore(id: string) {
  await api.delete(`/api/admin/stores/${id}`)
}

export async function listAdminCategories() {
  const { data } = await api.get<AdminCategory[]>('/api/admin/categories')
  return data.map((row) => ({
    id: String(row.id),
    slug: String(row.slug || ''),
    label: String(row.label || ''),
  }))
}

export async function createAdminCategory(payload: { slug: string; label: string }) {
  const { data } = await api.post('/api/admin/categories', payload)
  return data
}

export async function updateAdminCategory(id: string, payload: { slug: string; label: string }) {
  const { data } = await api.put(`/api/admin/categories/${id}`, payload)
  return data
}

export async function deleteAdminCategory(id: string) {
  await api.delete(`/api/admin/categories/${id}`)
}

export async function listAdminInventory(params?: { q?: string; lowStockOnly?: boolean }) {
  const { data } = await api.get<AdminInventoryItem[]>('/api/admin/inventory', {
    params: {
      q: params?.q || undefined,
      lowStockOnly: params?.lowStockOnly || undefined,
    },
  })
  return data.map((row) => ({
    ...row,
    id: String(row.id),
    productId: String(row.productId),
  }))
}

export async function updateAdminInventoryStock(variantId: string, stock: number) {
  const { data } = await api.put<AdminInventoryItem>(`/api/admin/inventory/${variantId}/stock`, { stock })
  return data
}

export type AdminStockRequest = {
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
  status: string
  reviewedByEmail?: string | null
  reviewedAt?: string | null
  reviewNote?: string | null
  createdAt: string
}

export async function listAdminStockRequests(status = 'PENDING') {
  const { data } = await api.get<AdminStockRequest[]>('/api/admin/inventory/stock-requests', {
    params: { status, limit: 50 },
  })
  return data
}

export async function approveAdminStockRequest(requestId: string, note?: string) {
  const { data } = await api.post<AdminStockRequest>(
    `/api/admin/inventory/stock-requests/${encodeURIComponent(requestId)}/approve`,
    { note: note || undefined },
  )
  return data
}

export async function rejectAdminStockRequest(requestId: string, note?: string) {
  const { data } = await api.post<AdminStockRequest>(
    `/api/admin/inventory/stock-requests/${encodeURIComponent(requestId)}/reject`,
    { note: note || undefined },
  )
  return data
}

export async function listAdminCustomers() {
  const { data } = await api.get<Record<string, unknown>[]>('/api/admin/customers')
  return data.map((row) => ({
    accountId: String(row.accountId),
    email: String(row.email || ''),
    fullName: String(row.fullName || ''),
    phone: String(row.phone || ''),
    enabled: Boolean(row.enabled),
    loyaltyPoints: Number(row.loyaltyPoints || 0),
    totalSpent: Number(row.totalSpent || 0),
    membershipTierCode: String(row.membershipTierCode || 'STANDARD'),
    lifetimeSpent: Number(row.lifetimeSpent || 0),
    tierManualLocked: Boolean(row.tierManualLocked),
  })) as AdminCustomer[]
}

export async function setAdminCustomerEnabled(accountId: string, enabled: boolean) {
  const { data } = await api.put(`/api/admin/customers/${accountId}/enabled`, { enabled })
  return data
}

export async function listAdminOrders(params?: {
  status?: string
  deliveryType?: string
  q?: string
  category?: string
}) {
  const { data } = await api.get<OrderResponse[]>('/api/admin/orders', {
    params: {
      status: params?.status || undefined,
      deliveryType: params?.deliveryType || undefined,
      q: params?.q || undefined,
      category: params?.category || undefined,
    },
  })
  return data
}

export async function updateAdminOrderStatus(code: string, status: string) {
  const { data } = await api.put<OrderResponse>(`/api/admin/orders/${encodeURIComponent(code)}/status`, {
    status,
  })
  return data
}

export async function getAdminDashboard(params?: { period?: 'day' | 'month'; date?: string; branch?: string }) {
  const { data } = await api.get<AdminSalesReport>('/api/admin/analytics/dashboard', {
    params: {
      period: params?.period || 'day',
      date: params?.date || undefined,
      branch: params?.branch || undefined,
    },
  })
  return data
}

export async function getAdminSalesReport(params?: { period?: 'day' | 'month'; date?: string; branch?: string }) {
  const { data } = await api.get<AdminSalesReport>('/api/admin/reports/sales', {
    params: {
      period: params?.period || 'day',
      date: params?.date || undefined,
      branch: params?.branch || undefined,
    },
  })
  return data
}

export function adminSalesCsvUrl(params?: { period?: 'day' | 'month'; date?: string; branch?: string }) {
  const q = new URLSearchParams()
  q.set('period', params?.period || 'day')
  if (params?.date) q.set('date', params.date)
  if (params?.branch) q.set('branch', params.branch)
  return `/api/admin/reports/sales.csv?${q.toString()}`
}

export async function getAdminStaffPerformance(params?: { period?: 'day' | 'month'; date?: string }) {
  const { data } = await api.get<AdminStaffPerformanceReport>('/api/admin/reports/staff', {
    params: {
      period: params?.period || 'day',
      date: params?.date || undefined,
    },
  })
  return {
    period: String(data.period || ''),
    from: String(data.from || ''),
    to: String(data.to || ''),
    staff: (data.staff || []).map((row) => ({
      rank: Number(row.rank || 0),
      email: String(row.email || ''),
      fullName: String(row.fullName || ''),
      employeeCode: String(row.employeeCode || ''),
      staffRole: String(row.staffRole || ''),
      storeName: row.storeName == null ? null : String(row.storeName),
      enabled: row.enabled !== false,
      orderCount: Number(row.orderCount || 0),
      itemUnits: Number(row.itemUnits || 0),
      revenue: Number(row.revenue || 0),
      morningOrders: Number(row.morningOrders || 0),
      morningRevenue: Number(row.morningRevenue || 0),
      afternoonOrders: Number(row.afternoonOrders || 0),
      afternoonRevenue: Number(row.afternoonRevenue || 0),
      eveningOrders: Number(row.eveningOrders || 0),
      eveningRevenue: Number(row.eveningRevenue || 0),
    })),
  } as AdminStaffPerformanceReport
}
