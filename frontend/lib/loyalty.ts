import api from '@/lib/api'
import { getApiErrorMessage } from '@/lib/auth'

export type LoyaltySettings = {
  earnSpendVnd: number
  earnPoints: number
  redeemVndPerPoint: number
  updatedAt?: string | null
  formulaLabel: string
}

export type CustomerLoyalty = {
  points: number
  redeemableVnd: number
  earnSpendVnd: number
  earnPoints: number
  redeemVndPerPoint: number
  formulaLabel: string
  membershipTierCode: string
  membershipTierLabel: string
  membershipBadge: string
  vip: boolean
  earnMultiplier: number
  lifetimeSpent: number
}

export async function getPublicLoyaltySettings() {
  const { data } = await api.get<LoyaltySettings>('/api/loyalty/settings')
  return data
}

export async function getCustomerLoyalty() {
  const { data } = await api.get<Record<string, unknown>>('/api/customer/loyalty')
  return {
    points: Number(data.points || 0),
    redeemableVnd: Number(data.redeemableVnd || 0),
    earnSpendVnd: Number(data.earnSpendVnd || 0),
    earnPoints: Number(data.earnPoints || 0),
    redeemVndPerPoint: Number(data.redeemVndPerPoint || 0),
    formulaLabel: String(data.formulaLabel || ''),
    membershipTierCode: String(data.membershipTierCode || 'STANDARD'),
    membershipTierLabel: String(data.membershipTierLabel || 'Đồng'),
    membershipBadge: String(data.membershipBadge || 'STANDARD'),
    vip: Boolean(data.vip),
    earnMultiplier: Number(data.earnMultiplier || 1),
    lifetimeSpent: Number(data.lifetimeSpent || 0),
  } satisfies CustomerLoyalty
}

export async function getAdminLoyaltySettings() {
  const { data } = await api.get<LoyaltySettings>('/api/admin/loyalty')
  return data
}

export async function updateAdminLoyaltySettings(payload: {
  earnSpendVnd: number
  earnPoints: number
  redeemVndPerPoint: number
}) {
  const { data } = await api.put<LoyaltySettings>('/api/admin/loyalty', payload)
  return data
}

export function loyaltyErrorMessage(error: unknown) {
  return getApiErrorMessage(error, 'Không thể tải / cập nhật điểm tích lũy.')
}
