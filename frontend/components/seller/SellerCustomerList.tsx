'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import MembershipBadge from '@/components/membership/MembershipBadge'
import SellerReviewList from '@/components/seller/SellerReviewList'
import { formatSellerPrice } from '@/lib/seller'
import {
  listSellerMembershipCustomers,
  membershipErrorMessage,
  type MembershipProfile,
} from '@/lib/membership'

type Filter = 'all' | 'vip' | 'reviews'

export default function SellerCustomerList() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const tabParam = searchParams.get('tab')
  const filter: Filter = tabParam === 'vip' ? 'vip' : tabParam === 'reviews' ? 'reviews' : 'all'

  const [rows, setRows] = useState<MembershipProfile[]>([])
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      setRows(await listSellerMembershipCustomers(false))
    } catch (err) {
      setError(membershipErrorMessage(err))
      setRows([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (filter === 'reviews') return
    void load()
  }, [filter, load])

  const visible = useMemo(() => {
    const base = filter === 'vip' ? rows.filter((row) => row.vip) : rows
    const raw = query.trim().toLowerCase()
    if (!raw) return base
    const digits = raw.replace(/\D/g, '')
    return base.filter((row) => {
      const phone = (row.phone || '').replace(/\D/g, '')
      const hay = `${row.fullName} ${row.email} ${row.phone} ${row.tierLabel} ${row.tierCode}`.toLowerCase()
      return hay.includes(raw) || (digits.length > 0 && phone.includes(digits))
    })
  }, [filter, query, rows])

  function setFilter(next: Filter) {
    const params = new URLSearchParams(searchParams.toString())
    if (next === 'vip') params.set('tab', 'vip')
    else if (next === 'reviews') params.set('tab', 'reviews')
    else params.delete('tab')
    const qs = params.toString()
    router.replace(qs ? `${pathname}?${qs}` : pathname)
  }

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-white p-5">
        <div>
          <h2 className="font-header text-[18px] font-bold">Khách hàng</h2>
          <p className="mt-1 text-[13px] text-[#667085]">
            Danh sách khách · VIP · đánh giá & phản hồi
          </p>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {(
            [
              { id: 'all' as const, label: `Tất cả${filter === 'reviews' ? '' : ` (${rows.length})`}` },
              {
                id: 'vip' as const,
                label: `VIP${filter === 'reviews' ? '' : ` (${rows.filter((r) => r.vip).length})`}`,
              },
              { id: 'reviews' as const, label: 'Đánh giá' },
            ] as const
          ).map((tab) => {
            const active = filter === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`cursor-pointer rounded-full border px-3 py-1.5 text-[13px] font-medium ${
                  active
                    ? 'border-[#111827] bg-[#111827] text-white'
                    : 'border-[#E5E7EB] text-[#667085] hover:border-[#111827] hover:text-[#111827]'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>

      {filter === 'reviews' ? (
        <SellerReviewList />
      ) : loading ? (
        <p className="rounded-2xl bg-white p-6 text-[#667085]">Đang tải khách hàng...</p>
      ) : (
        <div className="rounded-2xl bg-white p-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <p className="text-[13px] text-[#667085]">
              Chỉ xem — không chỉnh hạng / khóa. Huy hiệu: Đồng · Bạc · Vàng · Kim Cương.
            </p>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Lọc SĐT / tên / email"
              className="rounded-lg border px-3 py-2 outline-none focus:border-buy-link"
            />
          </div>

          {error ? <p className="mt-3 text-[13px] text-[#D92D20]">{error}</p> : null}

          {visible.length === 0 ? (
            <p className="mt-6 text-[#667085]">
              {query.trim()
                ? 'Không có khách khớp bộ lọc.'
                : filter === 'vip'
                  ? 'Chưa có khách VIP (Vàng / Kim Cương).'
                  : 'Chưa có khách hàng.'}
            </p>
          ) : (
            <ul className="mt-4 divide-y">
              {visible.map((row) => (
                <li key={row.accountId} className="flex flex-wrap items-center justify-between gap-3 py-3">
                  <div>
                    <p className="font-medium">{row.fullName || '—'}</p>
                    <p className="text-[13px] text-[#667085]">
                      {row.phone || '—'} · {row.email}
                    </p>
                    <p className="mt-1 text-[12px] text-[#344054]">
                      Đã chi {formatSellerPrice(row.lifetimeSpent)} · tích điểm ×{row.earnMultiplier}
                    </p>
                  </div>
                  <MembershipBadge
                    tierCode={row.tierCode}
                    tierLabel={row.tierLabel}
                    badge={row.badge}
                    vip={row.vip}
                  />
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}
