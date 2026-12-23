import api from '@/lib/api'
import { getApiErrorMessage } from '@/lib/auth'
import type { Product, ProductCategory } from '@/lib/products'

export type FlashSaleSlot = {
  id: string
  title: string
  startsAt: string
  endsAt: string
  active: boolean
  status: 'LIVE' | 'UPCOMING' | 'ENDED' | string
  remainingSeconds: number
  clockLabel: string
  items: {
    id: string
    productId: string
    flashPrice: number
    sortOrder: number
    quantity: number
    soldQuantity: number
    remaining: number
  }[]
}

export type UpsertFlashSaleInput = {
  title: string
  startsAt: string
  endsAt: string
  active: boolean
  items: { productId: string; flashPrice: number; sortOrder?: number; quantity?: number }[]
}

function mapSlot(row: Record<string, unknown>): FlashSaleSlot {
  const items = Array.isArray(row.items)
    ? (row.items as Record<string, unknown>[]).map((item) => ({
        id: String(item.id ?? ''),
        productId: String(item.productId),
        flashPrice: Number(item.flashPrice || 0),
        sortOrder: Number(item.sortOrder || 0),
        quantity: Number(item.quantity || 10),
        soldQuantity: Number(item.soldQuantity || 0),
        remaining: Number(item.remaining ?? Math.max(0, Number(item.quantity || 10) - Number(item.soldQuantity || 0))),
      }))
    : []
  return {
    id: String(row.id),
    title: String(row.title || ''),
    startsAt: String(row.startsAt || ''),
    endsAt: String(row.endsAt || ''),
    active: Boolean(row.active),
    status: String(row.status || 'ENDED'),
    remainingSeconds: Number(row.remainingSeconds || 0),
    clockLabel: String(row.clockLabel || '--:--'),
    items,
  }
}

function mapProduct(row: Record<string, unknown>): Product {
  return {
    id: String(row.id),
    slug: String(row.slug || ''),
    name: String(row.name || ''),
    category: String(row.category || 'phone') as ProductCategory,
    price: Number(row.price || 0),
    originalPrice: row.originalPrice == null ? undefined : Number(row.originalPrice),
    image: String(row.image || ''),
    shortDescription: String(row.shortDescription || ''),
    specs: Array.isArray(row.specs)
      ? (row.specs as { label?: string; value?: string }[]).map((s) => ({
          label: String(s.label || ''),
          value: String(s.value || ''),
        }))
      : [],
  }
}

export function flashSaleErrorMessage(error: unknown) {
  return getApiErrorMessage(error, 'Không thể tải / cập nhật flash sale.')
}

export function formatRemaining(seconds: number) {
  const total = Math.max(0, Math.floor(seconds))
  const h = String(Math.floor(total / 3600)).padStart(2, '0')
  const m = String(Math.floor((total % 3600) / 60)).padStart(2, '0')
  const s = String(total % 60).padStart(2, '0')
  return `${h}:${m}:${s}`
}

export async function listPublicFlashSaleSlots(limit = 5) {
  const { data } = await api.get<Record<string, unknown>[]>('/api/flash-sales/slots', {
    params: { limit },
  })
  return data.map(mapSlot)
}

export async function listPublicFlashSaleProducts(slotId: string) {
  const { data } = await api.get<Record<string, unknown>[]>(`/api/flash-sales/slots/${slotId}/products`)
  return data.map(mapProduct)
}

export async function listAdminFlashSales() {
  const { data } = await api.get<Record<string, unknown>[]>('/api/admin/flash-sales')
  return data.map(mapSlot)
}

export async function createAdminFlashSale(payload: UpsertFlashSaleInput) {
  const { data } = await api.post<Record<string, unknown>>('/api/admin/flash-sales', {
    ...payload,
    items: payload.items.map((item) => ({
      productId: Number(item.productId),
      flashPrice: item.flashPrice,
      sortOrder: item.sortOrder ?? 0,
      quantity: item.quantity ?? 10,
    })),
  })
  return mapSlot(data)
}

export async function updateAdminFlashSale(id: string, payload: UpsertFlashSaleInput) {
  const { data } = await api.put<Record<string, unknown>>(`/api/admin/flash-sales/${id}`, {
    ...payload,
    items: payload.items.map((item) => ({
      productId: Number(item.productId),
      flashPrice: item.flashPrice,
      sortOrder: item.sortOrder ?? 0,
      quantity: item.quantity ?? 10,
    })),
  })
  return mapSlot(data)
}

export async function deleteAdminFlashSale(id: string) {
  await api.delete(`/api/admin/flash-sales/${id}`)
}
