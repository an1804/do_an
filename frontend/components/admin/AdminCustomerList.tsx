'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import AdminReviewList from '@/components/admin/AdminReviewList'
import MembershipBadge from '@/components/membership/MembershipBadge'
import {
  adminOpsError,
  formatAdminOpsPrice,
  listAdminCustomers,
  setAdminCustomerEnabled,
  type AdminCustomer,
} from '@/lib/admin-ops'

type Tab = 'accounts' | 'reviews'

export default function AdminCustomerList() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const tab: Tab = searchParams.get('tab') === 'reviews' ? 'reviews' : 'accounts'

  const [rows, setRows] = useState<AdminCustomer[]>([])
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [busyId, setBusyId] = useState<string | null>(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      setRows(await listAdminCustomers())
    } catch (err) {
      setError(adminOpsError(err))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (tab === 'reviews') return
    void load()
  }, [tab, load])

  const filtered = useMemo(() => {
    const raw = query.trim().toLowerCase()
    if (!raw) return rows
    const digits = raw.replace(/\D/g, '')
    return rows.filter((customer) => {
      const phone = (customer.phone || '').replace(/\D/g, '')
      const hay = `${customer.fullName} ${customer.email} ${customer.phone}`.toLowerCase()
      return hay.includes(raw) || (digits.length > 0 && phone.includes(digits))
    })
  }, [query, rows])

  function setTab(next: Tab) {
    const params = new URLSearchParams(searchParams.toString())
    if (next === 'reviews') params.set('tab', 'reviews')
    else params.delete('tab')
    const qs = params.toString()
    router.replace(qs ? `${pathname}?${qs}` : pathname)
  }

  const toggle = async (customer: AdminCustomer) => {
    setBusyId(customer.accountId)
    setError('')
    try {
      await setAdminCustomerEnabled(customer.accountId, !customer.enabled)
      await load()
    } catch (err) {
      setError(adminOpsError(err))
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-white p-5">
        <div>
          <h2 className="font-header text-[18px] font-bold">Khách hàng</h2>
          <p className="mt-1 text-[#667085]">Tài khoản khách · đánh giá & phản hồi</p>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {(
            [
              { id: 'accounts' as const, label: 'Tài khoản' },
              { id: 'reviews' as const, label: 'Đánh giá' },
            ] as const
          ).map((item) => {
            const active = tab === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`cursor-pointer rounded-full border px-3 py-1.5 text-[13px] font-medium ${
                  active
                    ? 'border-[#111827] bg-[#111827] text-white'
                    : 'border-[#E5E7EB] text-[#667085] hover:border-[#111827] hover:text-[#111827]'
                }`}
              >
                {item.label}
              </button>
            )
          })}
        </div>
      </div>

      {tab === 'reviews' ? (
        <AdminReviewList />
      ) : loading ? (
        <p className="rounded-2xl bg-white p-6 text-[#667085]">Đang tải khách hàng...</p>
      ) : (
        <div className="rounded-2xl bg-white p-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <p className="text-[13px] text-[#667085]">SĐT · điểm tích lũy · tổng chi tiêu đơn hoàn tất · khóa/mở</p>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Lọc SĐT / tên / email"
              className="rounded-lg border px-3 py-2 outline-none focus:border-buy-link"
            />
          </div>
          {error ? <p className="mt-3 text-[13px] text-[#D92D20]">{error}</p> : null}
          {filtered.length === 0 ? (
            <p className="mt-6 text-[#667085]">
              {query.trim() ? 'Không có khách hàng khớp bộ lọc.' : 'Chưa có khách hàng.'}
            </p>
          ) : (
            <ul className="mt-4 divide-y">
              {filtered.map((customer) => (
                <li key={customer.accountId} className="flex flex-wrap items-center justify-between gap-3 py-3">
                  <div>
                    <p className="font-medium">{customer.fullName}</p>
                    <p className="text-[13px] text-[#667085]">
                      {customer.email} · {customer.phone || '—'}
                    </p>
                    <p className="mt-1.5 flex flex-wrap items-center gap-2 text-[12px] text-[#344054]">
                      <MembershipBadge tierCode={customer.membershipTierCode} />
                      {customer.tierManualLocked ? <span className="text-[#B54708]">khóa tay</span> : null}
                      <span>
                        {customer.loyaltyPoints.toLocaleString('vi-VN')} điểm · đã chi{' '}
                        {formatAdminOpsPrice(customer.totalSpent)}
                      </span>
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={busyId === customer.accountId}
                    onClick={() => void toggle(customer)}
                    className={`cursor-pointer rounded-lg px-3 py-2 text-[13px] font-medium ${
                      customer.enabled
                        ? 'border border-[#FEE4E2] text-[#B42318]'
                        : 'bg-buy-link text-white'
                    }`}
                  >
                    {customer.enabled ? 'Khóa' : 'Mở khóa'}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}
