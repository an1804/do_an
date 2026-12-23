'use client'

import { useEffect, useState } from 'react'
import MembershipBadge from '@/components/membership/MembershipBadge'
import { useAuth } from '@/contexts/AuthContext'
import { getCustomerLoyalty, type CustomerLoyalty } from '@/lib/loyalty'
import { formatCustomerPrice } from '@/lib/customer'

export default function CustomerProfilePanel() {
  const { user } = useAuth()
  const [loyalty, setLoyalty] = useState<CustomerLoyalty | null>(null)

  useEffect(() => {
    void getCustomerLoyalty()
      .then(setLoyalty)
      .catch(() => setLoyalty(null))
  }, [])

  return (
    <div>
      <h1 className="font-header text-[20px] font-bold text-[#252A31]">Thông tin của tôi</h1>
      <p className="mt-1 text-[13px] text-[#667085]">Thông tin tài khoản khách hàng TechStore</p>

      {loyalty ? (
        <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] px-4 py-3">
          <MembershipBadge
            tierCode={loyalty.membershipTierCode}
            tierLabel={loyalty.membershipTierLabel}
            badge={loyalty.membershipBadge}
            vip={loyalty.vip}
            size="md"
          />
          <div className="text-[13px] text-[#344054]">
            <p>
              {loyalty.points.toLocaleString('vi-VN')} điểm · tích ×{loyalty.earnMultiplier}
            </p>
            <p className="text-[#667085]">Đã chi hoàn tất: {formatCustomerPrice(loyalty.lifetimeSpent)}</p>
          </div>
        </div>
      ) : null}

      <dl className="mt-5 divide-y divide-[#E5E7EB] rounded-xl border border-[#E5E7EB]">
        <div className="grid grid-cols-3 gap-3 px-4 py-3 text-[14px]">
          <dt className="text-[#667085]">Họ tên</dt>
          <dd className="col-span-2 font-medium text-[#252A31]">{user?.fullName || '—'}</dd>
        </div>
        <div className="grid grid-cols-3 gap-3 px-4 py-3 text-[14px]">
          <dt className="text-[#667085]">Email</dt>
          <dd className="col-span-2 font-medium text-[#252A31]">{user?.email || '—'}</dd>
        </div>
        <div className="grid grid-cols-3 gap-3 px-4 py-3 text-[14px]">
          <dt className="text-[#667085]">Số điện thoại</dt>
          <dd className="col-span-2 font-medium text-[#252A31]">{user?.phone || '—'}</dd>
        </div>
        <div className="grid grid-cols-3 gap-3 px-4 py-3 text-[14px]">
          <dt className="text-[#667085]">Hạng thành viên</dt>
          <dd className="col-span-2 font-medium text-[#252A31]">
            {loyalty?.membershipTierLabel || 'Đồng'}
          </dd>
        </div>
        <div className="grid grid-cols-3 gap-3 px-4 py-3 text-[14px]">
          <dt className="text-[#667085]">Vai trò</dt>
          <dd className="col-span-2 font-medium text-[#252A31]">Khách hàng</dd>
        </div>
      </dl>
    </div>
  )
}
