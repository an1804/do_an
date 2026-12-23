'use client'

import { useMemo } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import AdminFlashSalePanel from '@/components/admin/AdminFlashSalePanel'
import AdminGiftCampaignList from '@/components/admin/AdminGiftCampaignList'
import AdminLoyaltySettings from '@/components/admin/AdminLoyaltySettings'
import AdminMembershipPanel from '@/components/admin/AdminMembershipPanel'
import AdminVoucherList from '@/components/admin/AdminVoucherList'

const TABS = [
  { id: 'vouchers', labelVi: 'Voucher' },
  { id: 'gifts', labelVi: 'Phiếu mua hàng' },
  { id: 'loyalty', labelVi: 'Điểm tích lũy' },
  { id: 'vip', labelVi: 'VIP / Hạng' },
  { id: 'flash', labelVi: 'Flash Sale' },
] as const

type TabId = (typeof TABS)[number]['id']

function resolveTab(raw: string | null): TabId {
  if (raw === 'gifts' || raw === 'gift-campaigns' || raw === 'gift') return 'gifts'
  if (raw === 'loyalty' || raw === 'points') return 'loyalty'
  if (raw === 'vip' || raw === 'membership' || raw === 'tiers') return 'vip'
  if (raw === 'flash' || raw === 'flash-sale' || raw === 'flashsale') return 'flash'
  return 'vouchers'
}

export default function AdminPromotionsPanel() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const active = useMemo(() => resolveTab(searchParams.get('tab')), [searchParams])

  function setTab(id: TabId) {
    const params = new URLSearchParams(searchParams.toString())
    params.set('tab', id)
    router.replace(`${pathname}?${params.toString()}`)
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1 border-b border-[#E5E7EB]">
        {TABS.map((tab) => {
          const selected = tab.id === active
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setTab(tab.id)}
              className={`cursor-pointer border-b-2 px-3 py-2 text-[13px] font-medium transition-colors ${
                selected
                  ? 'border-[#111827] text-[#111827]'
                  : 'border-transparent text-[#667085] hover:text-[#111827]'
              }`}
            >
              {tab.labelVi}
            </button>
          )
        })}
      </div>

      {active === 'vouchers' ? <AdminVoucherList /> : null}
      {active === 'gifts' ? <AdminGiftCampaignList /> : null}
      {active === 'loyalty' ? <AdminLoyaltySettings /> : null}
      {active === 'vip' ? <AdminMembershipPanel /> : null}
      {active === 'flash' ? <AdminFlashSalePanel /> : null}
    </div>
  )
}
