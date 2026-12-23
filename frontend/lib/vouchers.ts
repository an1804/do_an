import api from '@/lib/api'
import { getApiErrorMessage } from '@/lib/auth'
import { formatSellerPrice } from '@/lib/seller'

export type Voucher = {
  id: string
  code: string
  title: string
  description: string
  discountType: 'FIXED' | 'PERCENT' | string
  discountValue: number
  maxDiscount?: number | null
  minOrderAmount: number
  totalQuantity: number
  remainingQuantity: number
  startsAt?: string | null
  endsAt?: string | null
  active: boolean
  createdAt?: string | null
  summaryLabel: string
  /** Empty = mọi hạng */
  allowedTierCodes: string[]
}

export type UpsertVoucherInput = {
  code: string
  title: string
  description?: string
  discountType: 'FIXED' | 'PERCENT'
  discountValue: number
  maxDiscount?: number | null
  minOrderAmount: number
  totalQuantity: number
  startsAt?: string | null
  endsAt?: string | null
  active: boolean
  allowedTierCodes: string[]
}

function normalize(row: Record<string, unknown>): Voucher {
  const tiers = Array.isArray(row.allowedTierCodes)
    ? (row.allowedTierCodes as unknown[]).map((t) => String(t).toUpperCase()).filter(Boolean)
    : []
  return {
    id: String(row.id),
    code: String(row.code || ''),
    title: String(row.title || ''),
    description: String(row.description || ''),
    discountType: String(row.discountType || 'FIXED'),
    discountValue: Number(row.discountValue || 0),
    maxDiscount: row.maxDiscount == null ? null : Number(row.maxDiscount),
    minOrderAmount: Number(row.minOrderAmount || 0),
    totalQuantity: Number(row.totalQuantity || 0),
    remainingQuantity: Number(row.remainingQuantity || 0),
    startsAt: row.startsAt == null ? null : String(row.startsAt),
    endsAt: row.endsAt == null ? null : String(row.endsAt),
    active: Boolean(row.active),
    createdAt: row.createdAt == null ? null : String(row.createdAt),
    summaryLabel: String(row.summaryLabel || ''),
    allowedTierCodes: tiers,
  }
}

export async function listPublicActiveVouchers() {
  const { data } = await api.get<Record<string, unknown>[]>('/api/vouchers/active')
  return data.map(normalize)
}

export async function listSellerActiveVouchers() {
  const { data } = await api.get<Record<string, unknown>[]>('/api/seller/vouchers/active')
  return data.map(normalize)
}

export async function listAdminVouchers() {
  const { data } = await api.get<Record<string, unknown>[]>('/api/admin/vouchers')
  return data.map(normalize)
}

export async function createAdminVoucher(payload: UpsertVoucherInput) {
  const { data } = await api.post<Record<string, unknown>>('/api/admin/vouchers', payload)
  return normalize(data)
}

export async function updateAdminVoucher(id: string, payload: UpsertVoucherInput) {
  const { data } = await api.put<Record<string, unknown>>(`/api/admin/vouchers/${id}`, payload)
  return normalize(data)
}

export async function deleteAdminVoucher(id: string) {
  await api.delete(`/api/admin/vouchers/${id}`)
}

/** Empty allowedTierCodes = mọi hạng. */
export function isVoucherVisibleForTier(voucher: Voucher, tierCode?: string | null) {
  if (!voucher.allowedTierCodes || voucher.allowedTierCodes.length === 0) return true
  const code = (tierCode || 'STANDARD').toUpperCase()
  return voucher.allowedTierCodes.some((t) => t.toUpperCase() === code)
}

export function calcVoucherDiscount(voucher: Voucher, subtotal: number) {
  if (voucher.remainingQuantity < 1) {
    return { error: 'Mã giảm đã hết lượt sử dụng' as const }
  }
  if (subtotal < voucher.minOrderAmount) {
    return {
      error: `Đơn tối thiểu ${formatSellerPrice(voucher.minOrderAmount)} để dùng mã này` as const,
    }
  }
  if (voucher.discountType === 'PERCENT') {
    let discount = Math.round((subtotal * voucher.discountValue) / 100)
    if (voucher.maxDiscount != null) {
      discount = Math.min(discount, voucher.maxDiscount)
    }
    return { discount, label: voucher.summaryLabel || voucher.title, code: voucher.code }
  }
  return {
    discount: Math.min(voucher.discountValue, subtotal),
    label: voucher.summaryLabel || voucher.title,
    code: voucher.code,
  }
}

export function voucherErrorMessage(error: unknown) {
  return getApiErrorMessage(error, 'Không thể tải / cập nhật voucher.')
}

export function toDatetimeLocalValue(iso?: string | null) {
  if (!iso) return ''
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`
}

export function fromDatetimeLocalValue(value: string) {
  if (!value.trim()) return null
  return value.trim()
}
