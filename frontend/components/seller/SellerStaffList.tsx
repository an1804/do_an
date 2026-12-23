'use client'

import Link from 'next/link'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { sellerAccountLabel } from '@/lib/auth'
import {
  formatSellerPrice,
  listSellerOrders,
  listSellerStaff,
  sellerErrorMessage,
  type SellerOrder,
  type SellerStaffMember,
} from '@/lib/seller'

export default function SellerStaffList() {
  const { user } = useAuth()
  const [staff, setStaff] = useState<SellerStaffMember[]>([])
  const [soldOrders, setSoldOrders] = useState<SellerOrder[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const myEmail = (user?.email || '').trim().toLowerCase()

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const [staffItems, soldItems] = await Promise.all([
        listSellerStaff(),
        listSellerOrders({ mine: 'sold' }),
      ])
      setStaff(staffItems)
      setSoldOrders(soldItems)
    } catch (err) {
      setError(sellerErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  const meFromStaff = useMemo(
    () => staff.find((member) => member.email.trim().toLowerCase() === myEmail) || null,
    [myEmail, staff],
  )

  const myProfile = {
    fullName: meFromStaff?.fullName || user?.fullName || 'Seller',
    email: meFromStaff?.email || user?.email || '—',
    staffRole: meFromStaff?.staffRole || user?.staffRole || 'STAFF',
    shopName: meFromStaff?.shopName || user?.shopName || 'TechStore',
  }

  const teammates = useMemo(
    () => staff.filter((member) => member.email.trim().toLowerCase() !== myEmail),
    [myEmail, staff],
  )

  const soldStats = useMemo(() => {
    const minePos = soldOrders.filter((item) => Boolean(item.soldByEmail?.trim()))
    const completed = minePos.filter((item) => item.status === 'COMPLETED')
    const revenue = completed.reduce((sum, item) => sum + item.total, 0)
    const units = completed.reduce(
      (sum, order) => sum + order.items.reduce((lineSum, line) => lineSum + line.quantity, 0),
      0,
    )
    return { count: minePos.length, revenue, units, recent: minePos.slice(0, 8) }
  }, [soldOrders])

  return (
    <div className="mx-auto grid max-w-6xl gap-4">
      <section className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="font-header text-[18px] font-bold">Thông tin của tôi</h2>
            <p className="mt-1 text-[#667085]">Hồ sơ seller đang đăng nhập</p>
          </div>
          <span className="rounded-full bg-[#EEF2FF] px-2.5 py-1 text-[12px] font-medium text-[#3730A3]">
            {sellerAccountLabel(myProfile.staffRole)}
          </span>
        </div>

        <dl className="mt-4 grid gap-3 sm:grid-cols-2">
          <Info label="Họ tên" value={myProfile.fullName} />
          <Info label="Email" value={myProfile.email} />
          <Info label="Cửa hàng" value={myProfile.shopName} />
          <Info label="Vai trò" value={sellerAccountLabel(myProfile.staffRole)} />
        </dl>
      </section>

      <section className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="font-header text-[18px] font-bold">KPI của tôi · Doanh số cá nhân</h2>
            <p className="mt-1 text-[#667085]">
              POS tại quầy + đơn nhận tại CN bạn hoàn tất. Đơn ship online vẫn là KPI shop.
            </p>
          </div>
          <Link href="/seller/pos" className="rounded-lg bg-buy-link px-3 py-2 font-semibold text-white">
            Mở POS
          </Link>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg bg-[#F8FAFC] px-4 py-3">
            <p className="text-[13px] text-[#667085]">Đơn POS</p>
            <p className="mt-1 font-header text-[24px] font-bold">{loading ? '—' : soldStats.count}</p>
          </div>
          <div className="rounded-lg bg-[#F8FAFC] px-4 py-3">
            <p className="text-[13px] text-[#667085]">Sản phẩm đã bán</p>
            <p className="mt-1 font-header text-[24px] font-bold text-buy-link">{loading ? '—' : soldStats.units}</p>
          </div>
          <div className="rounded-lg bg-[#F8FAFC] px-4 py-3">
            <p className="text-[13px] text-[#667085]">Doanh số của tôi</p>
            <p className="mt-1 font-header text-[22px] font-bold text-[#D92D20]">
              {loading ? '—' : formatSellerPrice(soldStats.revenue)}
            </p>
          </div>
        </div>

        {loading ? (
          <p className="mt-4 text-[#667085]">Đang tải KPI...</p>
        ) : soldStats.recent.length === 0 ? (
          <div className="mt-4 rounded-lg border border-dashed border-[#E5E7EB] px-4 py-8 text-center text-[#667085]">
            Chưa có đơn POS. Bán tại quầy để ghi nhận KPI cá nhân.
          </div>
        ) : (
          <ul className="mt-4 divide-y divide-[#E5E7EB]">
            {soldStats.recent.map((order) => (
              <li key={order.code} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-medium">
                    {order.code} · {order.items.map((item) => `${item.productName} ×${item.quantity}`).join(', ')}
                  </p>
                  <p className="text-[13px] text-[#667085]">Bán tại quầy</p>
                </div>
                <p className="font-semibold text-[#D92D20]">{formatSellerPrice(order.total)}</p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm">
        <div>
          <h2 className="font-header text-[18px] font-bold">Đồng nghiệp cùng shop</h2>
          <p className="mt-1 text-[#667085]">
            Chỉ xem · thêm tài khoản seller do Admin tạo. Dùng chung kho và đơn.
          </p>
        </div>

        {error ? <p className="mt-3 text-[13px] text-[#D92D20]">{error}</p> : null}

        {loading ? (
          <p className="mt-6 text-[#667085]">Đang tải danh sách...</p>
        ) : staff.length === 0 ? (
          <div className="mt-6 rounded-xl border border-dashed border-[#E5E7EB] px-4 py-10 text-center text-[#667085]">
            Chưa có tài khoản seller. Liên hệ Admin để tạo thêm.
          </div>
        ) : (
          <ul className="mt-4 divide-y divide-[#E5E7EB]">
            <li className="flex flex-wrap items-center justify-between gap-3 bg-[#F8FAFC] px-1 py-3">
              <div>
                <p className="font-medium">
                  {myProfile.fullName}{' '}
                  <span className="ml-1 rounded-full bg-[#D1FADF] px-2 py-0.5 text-[11px] font-semibold text-[#027A48]">
                    Bạn
                  </span>
                </p>
                <p className="text-[13px] text-[#667085]">{myProfile.email}</p>
              </div>
              <span className="rounded-full bg-[#F2F4F7] px-2.5 py-1 text-[12px] font-medium text-[#344054]">
                {sellerAccountLabel(myProfile.staffRole)}
              </span>
            </li>
            {teammates.map((member) => (
              <li key={member.email} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div>
                  <p className="font-medium">{member.fullName}</p>
                  <p className="text-[13px] text-[#667085]">{member.email}</p>
                </div>
                <span className="rounded-full bg-[#F2F4F7] px-2.5 py-1 text-[12px] font-medium text-[#344054]">
                  {sellerAccountLabel(member.staffRole)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-[#F8FAFC] px-4 py-3">
      <dt className="text-[12px] text-[#667085]">{label}</dt>
      <dd className="mt-1 font-medium text-[#111827]">{value}</dd>
    </div>
  )
}
