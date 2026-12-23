import api from '@/lib/api'
import { getApiErrorMessage } from '@/lib/auth'
import { formatSellerPrice } from '@/lib/seller'

export type GiftCampaign = {
  id: string
  name: string
  description: string
  triggerCategorySlug: string
  redeemCategorySlug: string
  triggerBrandSlugs: string[]
  rewardAmountVnd: number
  validDays: number
  active: boolean
  createdAt?: string | null
  summaryLabel: string
}

export type UpsertGiftCampaignInput = {
  name: string
  description?: string
  triggerCategorySlug: string
  redeemCategorySlug: string
  triggerBrandSlugs: string[]
  rewardAmountVnd: number
  validDays: number
  active: boolean
}

export type CustomerGiftVoucher = {
  id: string
  code: string
  rewardAmountVnd: number
  redeemCategorySlug: string
  sourceOrderCode: string
  issuedAt?: string | null
  expiresAt?: string | null
  used: boolean
  usedOrderCode?: string | null
  usable: boolean
  summaryLabel: string
}

function normalizeBrands(raw: unknown): string[] {
  if (!Array.isArray(raw)) return []
  return raw.map((item) => String(item || '').trim().toLowerCase()).filter(Boolean)
}

function normalizeCampaign(row: Record<string, unknown>): GiftCampaign {
  return {
    id: String(row.id),
    name: String(row.name || ''),
    description: String(row.description || ''),
    triggerCategorySlug: String(row.triggerCategorySlug || ''),
    redeemCategorySlug: String(row.redeemCategorySlug || ''),
    triggerBrandSlugs: normalizeBrands(row.triggerBrandSlugs),
    rewardAmountVnd: Number(row.rewardAmountVnd || 0),
    validDays: Number(row.validDays || 0),
    active: Boolean(row.active),
    createdAt: row.createdAt == null ? null : String(row.createdAt),
    summaryLabel: String(row.summaryLabel || ''),
  }
}

function normalizeIssued(row: Record<string, unknown>): CustomerGiftVoucher {
  return {
    id: String(row.id),
    code: String(row.code || ''),
    rewardAmountVnd: Number(row.rewardAmountVnd || 0),
    redeemCategorySlug: String(row.redeemCategorySlug || ''),
    sourceOrderCode: String(row.sourceOrderCode || ''),
    issuedAt: row.issuedAt == null ? null : String(row.issuedAt),
    expiresAt: row.expiresAt == null ? null : String(row.expiresAt),
    used: Boolean(row.used),
    usedOrderCode: row.usedOrderCode == null ? null : String(row.usedOrderCode),
    usable: Boolean(row.usable),
    summaryLabel: String(row.summaryLabel || ''),
  }
}

export async function listAdminGiftCampaigns() {
  const { data } = await api.get<Record<string, unknown>[]>('/api/admin/gift-campaigns')
  return data.map(normalizeCampaign)
}

export async function listPublicActiveGiftCampaigns(opts?: {
  triggerCategory?: string
  triggerBrand?: string
}) {
  const { data } = await api.get<Record<string, unknown>[]>('/api/gift-campaigns/active', {
    params: {
      ...(opts?.triggerCategory ? { triggerCategory: opts.triggerCategory } : {}),
      ...(opts?.triggerBrand ? { triggerBrand: opts.triggerBrand } : {}),
    },
  })
  return data.map(normalizeCampaign)
}

export function giftCampaignMatchesBrand(campaign: GiftCampaign, brandSlug: string) {
  if (!campaign.triggerBrandSlugs.length) return true
  const brand = brandSlug.trim().toLowerCase()
  return Boolean(brand) && campaign.triggerBrandSlugs.includes(brand)
}

export function giftCampaignProductLabel(campaign: GiftCampaign) {
  if (campaign.description?.trim()) return campaign.description.trim()
  return (
    campaign.summaryLabel ||
    `Hoàn tất đơn → tặng phiếu mua hàng ${formatSellerPrice(campaign.rewardAmountVnd)} (dùng mua ${campaign.redeemCategorySlug}, ${campaign.validDays} ngày)`
  )
}

export async function createAdminGiftCampaign(payload: UpsertGiftCampaignInput) {
  const { data } = await api.post<Record<string, unknown>>('/api/admin/gift-campaigns', payload)
  return normalizeCampaign(data)
}

export async function updateAdminGiftCampaign(id: string, payload: UpsertGiftCampaignInput) {
  const { data } = await api.put<Record<string, unknown>>(`/api/admin/gift-campaigns/${id}`, payload)
  return normalizeCampaign(data)
}

export async function deleteAdminGiftCampaign(id: string) {
  await api.delete(`/api/admin/gift-campaigns/${id}`)
}

export async function listCustomerGiftVouchers() {
  const { data } = await api.get<Record<string, unknown>[]>('/api/customer/gift-vouchers')
  return data.map(normalizeIssued)
}

export async function listSellerGiftVouchersByPhone(phone: string) {
  const digits = phone.replace(/\D/g, '')
  if (digits.length !== 10) return []
  const { data } = await api.get<Record<string, unknown>[]>('/api/seller/gift-vouchers/by-phone', {
    params: { phone: digits },
  })
  return data.map(normalizeIssued)
}

export function calcGiftDiscount(voucher: CustomerGiftVoucher, eligibleCategorySubtotal: number) {
  if (!voucher.usable || voucher.used) {
    return { error: 'Phiếu mua hàng không còn hiệu lực' as const }
  }
  if (eligibleCategorySubtotal < 1) {
    return {
      error: `Phiếu chỉ áp dụng cho danh mục ${voucher.redeemCategorySlug}` as const,
    }
  }
  const discount = Math.min(voucher.rewardAmountVnd, eligibleCategorySubtotal)
  return {
    discount,
    label: voucher.summaryLabel || `Giảm ${formatSellerPrice(voucher.rewardAmountVnd)}`,
    code: voucher.code,
  }
}

export function giftVoucherErrorMessage(error: unknown) {
  return getApiErrorMessage(error, 'Không thể tải / cập nhật phiếu mua hàng.')
}
