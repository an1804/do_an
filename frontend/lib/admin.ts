import api from '@/lib/api'
import { getApiErrorMessage } from '@/lib/auth'
import {
  accessoryGroupSlugFromSpecs,
  accessorySubtypeSlugFromProduct,
} from '@/lib/accessory-filters'
import { brandSlugFromSpecs } from '@/lib/product-brand'
import { productBrand, type Product, type ProductCategory } from '@/lib/products'
import { formatSellerPrice, slugifyProductName, type UpsertSellerProductInput } from '@/lib/seller'

export type AdminProduct = {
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
  variants?: {
    id?: number
    storage: string
    color: string
    colorName: string
    stock: number
    unitPrice: number
    originalPrice?: number | null
    image?: string | null
  }[]
}

export type AdminProductListFilters = {
  category?: string
  brand?: string
  accessoryKind?: string
  accessorySubtype?: string
  status?: string
}

export function adminProductListHref(filters: AdminProductListFilters = {}) {
  const params = new URLSearchParams()
  const category = filters.category?.trim() || ''
  const brand = filters.brand?.trim() || ''
  const accessoryKind = filters.accessoryKind?.trim() || ''
  const accessorySubtype = filters.accessorySubtype?.trim() || ''
  const status = filters.status?.trim() || ''
  if (category) params.set('category', category)
  if (brand) params.set('brand', brand)
  if (category === 'accessory' && accessoryKind) params.set('kind', accessoryKind)
  if (category === 'accessory' && accessorySubtype) params.set('sub', accessorySubtype)
  if (status && status !== 'ACTIVE') params.set('status', status)
  const query = params.toString()
  return query ? `/admin/products?${query}` : '/admin/products'
}

export function adminProductFormHref(path: string, filters: AdminProductListFilters = {}) {
  const listHref = adminProductListHref(filters)
  const queryIndex = listHref.indexOf('?')
  return queryIndex >= 0 ? `${path}${listHref.slice(queryIndex)}` : path
}

export function adminProductListFiltersFromSearch(search: { get(name: string): string | null }): AdminProductListFilters {
  const status = search.get('status') || ''
  return {
    category: search.get('category') || '',
    brand: search.get('brand') || '',
    accessoryKind: search.get('kind') || '',
    accessorySubtype: search.get('sub') || '',
    status: status === 'ALL' || status === 'HIDDEN' || status === 'ACTIVE' ? status : 'ACTIVE',
  }
}

export function adminHasListFilters(filters: AdminProductListFilters) {
  const status = filters.status?.trim() || ''
  return Boolean(
    filters.category?.trim() ||
      filters.brand?.trim() ||
      filters.accessoryKind?.trim() ||
      filters.accessorySubtype?.trim() ||
      (status && status !== 'ACTIVE'),
  )
}

export function adminProductListFiltersFromProduct(product: AdminProduct): AdminProductListFilters {
  const category = String(product.category || '')
  const brandFromSpec = brandSlugFromSpecs(product.specs, category)
  const brand =
    brandFromSpec ||
    productBrand({
      id: product.id,
      slug: product.slug,
      name: product.name,
      category: category as ProductCategory,
      price: product.price,
      image: product.image,
      shortDescription: product.shortDescription,
      specs: product.specs || [],
    } as Product)
  return {
    category,
    brand: brand && brand !== 'other' ? brand : '',
    accessoryKind: category === 'accessory' ? accessoryGroupSlugFromSpecs(product.specs) || '' : '',
    accessorySubtype: category === 'accessory' ? accessorySubtypeSlugFromProduct(product) || '' : '',
    status: product.status === 'HIDDEN' ? 'HIDDEN' : 'ACTIVE',
  }
}

export function adminProductReturnHref(
  search: { get(name: string): string | null },
  product?: AdminProduct | null,
) {
  const fromSearch = adminProductListFiltersFromSearch(search)
  if (adminHasListFilters(fromSearch)) return adminProductListHref(fromSearch)
  if (product) return adminProductListHref(adminProductListFiltersFromProduct(product))
  return '/admin/products'
}

export async function uploadAdminImage(file: File) {
  const body = new FormData()
  body.append('file', file)
  const { data } = await api.post<{ url: string; filename: string }>('/api/admin/uploads', body)
  return data
}

export async function listAdminProducts() {
  const { data } = await api.get<AdminProduct[]>('/api/admin/products')
  return data
}

export async function createAdminProduct(payload: UpsertSellerProductInput) {
  const { data } = await api.post<AdminProduct>('/api/admin/products', payload)
  return data
}

export async function updateAdminProduct(id: string, payload: UpsertSellerProductInput) {
  const { data } = await api.put<AdminProduct>(`/api/admin/products/${id}`, payload)
  return data
}

export async function hideAdminProduct(id: string) {
  await api.delete(`/api/admin/products/${id}`)
}

export type AdminSellerAccount = {
  accountId?: string | null
  email: string
  fullName: string
  staffRole: string
  shopName: string
  enabled?: boolean
  storeId?: string | null
  storeName?: string | null
  employeeCode?: string | null
}

function mapAdminSellerAccount(row: Record<string, unknown>): AdminSellerAccount {
  return {
    accountId: row.accountId == null ? null : String(row.accountId),
    email: String(row.email || ''),
    fullName: String(row.fullName || ''),
    staffRole: String(row.staffRole || ''),
    shopName: String(row.shopName || ''),
    enabled: row.enabled == null ? true : Boolean(row.enabled),
    storeId: row.storeId == null ? null : String(row.storeId),
    storeName: row.storeName == null ? null : String(row.storeName),
    employeeCode: row.employeeCode == null ? null : String(row.employeeCode),
  }
}

export async function listAdminSellerAccounts() {
  const { data } = await api.get<Record<string, unknown>[]>('/api/admin/seller-accounts')
  return data.map(mapAdminSellerAccount)
}

export async function createAdminSellerAccount(payload: {
  fullName: string
  email: string
  password: string
  employeeCode: string
}) {
  const { data } = await api.post<Record<string, unknown>>('/api/admin/seller-accounts', payload)
  return mapAdminSellerAccount(data)
}

export async function updateAdminSellerAccount(
  accountId: string,
  payload: { enabled?: boolean; storeId?: number | null },
) {
  const { data } = await api.put<Record<string, unknown>>(`/api/admin/seller-accounts/${accountId}`, payload)
  return data
}

export function adminErrorMessage(error: unknown) {
  return getApiErrorMessage(error, 'Không thể thực hiện. Vui lòng thử lại.')
}

export { formatSellerPrice as formatAdminPrice, slugifyProductName }
