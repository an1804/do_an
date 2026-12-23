import api from '@/lib/api'
import { getApiErrorMessage } from '@/lib/auth'

export type MembershipTier = {
  id: string
  code: string
  label: string
  minLifetimeSpent: number
  earnMultiplier: number
  sortOrder: number
  badge: string
  active: boolean
  vip: boolean
}

export type MembershipProfile = {
  accountId: string
  fullName: string
  email: string
  phone: string
  tierCode: string
  tierLabel: string
  badge: string
  vip: boolean
  lifetimeSpent: number
  tierManualLocked: boolean
  earnMultiplier: number
}

function mapTier(row: Record<string, unknown>): MembershipTier {
  return {
    id: String(row.id),
    code: String(row.code || ''),
    label: String(row.label || ''),
    minLifetimeSpent: Number(row.minLifetimeSpent || 0),
    earnMultiplier: Number(row.earnMultiplier || 1),
    sortOrder: Number(row.sortOrder || 0),
    badge: String(row.badge || 'STANDARD'),
    active: Boolean(row.active),
    vip: Boolean(row.vip),
  }
}

function mapProfile(row: Record<string, unknown>): MembershipProfile {
  return {
    accountId: String(row.accountId),
    fullName: String(row.fullName || ''),
    email: String(row.email || ''),
    phone: String(row.phone || ''),
    tierCode: String(row.tierCode || 'STANDARD'),
    tierLabel: String(row.tierLabel || ''),
    badge: String(row.badge || 'STANDARD'),
    vip: Boolean(row.vip),
    lifetimeSpent: Number(row.lifetimeSpent || 0),
    tierManualLocked: Boolean(row.tierManualLocked),
    earnMultiplier: Number(row.earnMultiplier || 1),
  }
}

export function membershipErrorMessage(error: unknown) {
  return getApiErrorMessage(error, 'Không thể tải / cập nhật hạng thành viên.')
}

/** Màu kim loại theo hạng: Đồng (thường) / Bạc / Vàng / Kim cương */
export function membershipBadgeTone(tierCodeOrBadge: string) {
  switch ((tierCodeOrBadge || '').toUpperCase()) {
    case 'SILVER':
      return 'bg-[#E8EEF4] text-[#475569] ring-[#94A3B8]/45'
    case 'GOLD':
    case 'VIP':
      return 'bg-[#FFF3C4] text-[#92400E] ring-[#EAB308]/50'
    case 'DIAMOND':
      return 'bg-[#E0F2FE] text-[#0C4A6E] ring-[#38BDF8]/55'
    case 'BRONZE':
    case 'STANDARD':
    default:
      return 'bg-[#F3E7D9] text-[#9A3412] ring-[#D6A77A]/55'
  }
}

export function membershipTierShortLabel(tierCode: string) {
  switch ((tierCode || '').toUpperCase()) {
    case 'SILVER':
      return 'Bạc'
    case 'GOLD':
      return 'Vàng'
    case 'DIAMOND':
      return 'Kim Cương'
    case 'BRONZE':
      return 'Đồng'
    default:
      return 'Đồng'
  }
}

export async function listAdminMembershipTiers() {
  const { data } = await api.get<Record<string, unknown>[]>('/api/admin/membership/tiers')
  return data.map(mapTier)
}

export async function updateAdminMembershipTier(
  id: string,
  payload: {
    label: string
    minLifetimeSpent: number
    earnMultiplier: number
    sortOrder: number
    badge: string
    active: boolean
  },
) {
  const { data } = await api.put<Record<string, unknown>>(`/api/admin/membership/tiers/${id}`, payload)
  return mapTier(data)
}

export async function listAdminMembershipCustomers(vipOnly = false) {
  const { data } = await api.get<Record<string, unknown>[]>('/api/admin/membership/customers', {
    params: { vipOnly },
  })
  return data.map(mapProfile)
}

export async function setAdminMembershipTier(accountId: string, tierCode: string, locked: boolean) {
  const { data } = await api.put<Record<string, unknown>>(`/api/admin/membership/customers/${accountId}/tier`, {
    tierCode,
    locked,
  })
  return mapProfile(data)
}

export async function listSellerMembershipTiers() {
  const { data } = await api.get<Record<string, unknown>[]>('/api/seller/membership/tiers')
  return data.map(mapTier)
}

export async function listSellerVipCustomers() {
  return listSellerMembershipCustomers(true)
}

export async function listSellerMembershipCustomers(vipOnly = false) {
  const { data } = await api.get<Record<string, unknown>[]>('/api/seller/membership/customers', {
    params: { vipOnly },
  })
  return data.map(mapProfile)
}

export async function lookupSellerMembershipByPhone(phone: string) {
  const digits = phone.replace(/\D/g, '')
  const { data } = await api.get<Record<string, unknown>>('/api/seller/membership/lookup', {
    params: { phone: digits },
  })
  return mapProfile(data)
}
