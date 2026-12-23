'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { formatSellerPrice } from '@/lib/seller'
import {
  listSellerVipCustomers,
  membershipBadgeTone,
  membershipErrorMessage,
  type MembershipProfile,
} from '@/lib/membership'

export default function SellerVipList() {
  const [rows, setRows] = useState<MembershipProfile[]>([])
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      setRows(await listSellerVipCustomers())
    } catch (err) {
      setError(membershipErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  const filtered = useMemo(() => {
    const raw = query.trim().toLowerCase()
    if (!raw) return rows
    const digits = raw.replace(/\D/g, '')
    return rows.filter((row) => {
      const phone = (row.phone || '').replace(/\D/g, '')
      const hay = `${row.fullName} ${row.email} ${row.phone} ${row.tierLabel}`.toLowerCase()
      return hay.includes(raw) || (digits.length > 0 && phone.includes(digits))
    })
  }, [query, rows])

  if (loading) {
    return <p className="rounded-2xl bg-white p-6 text-[#667085]">Đang tải danh sách VIP...</p>
  }

  return (
    <div className="rounded-2xl bg-white p-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-header text-[18px] font-bold">Khách VIP</h2>
          <p className="mt-1 text-[13px] text-[#667085]">
            Chỉ xem — hạng theo tổng chi tiêu đơn hoàn tất. Không chỉnh sửa tại Seller.
          </p>
        </div>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Lọc SĐT / tên"
          className="rounded-lg border px-3 py-2 outline-none focus:border-buy-link"
        />
      </div>
      {error ? <p className="mt-3 text-[13px] text-[#D92D20]">{error}</p> : null}
      {filtered.length === 0 ? (
        <p className="mt-6 text-[#667085]">
          {query.trim() ? 'Không có VIP khớp bộ lọc.' : 'Chưa có khách VIP.'}
        </p>
      ) : (
        <ul className="mt-4 divide-y">
          {filtered.map((row) => (
            <li key={row.accountId} className="flex flex-wrap items-center justify-between gap-3 py-3">
              <div>
                <p className="font-medium">{row.fullName || '—'}</p>
                <p className="text-[13px] text-[#667085]">
                  {row.phone || '—'} · đã chi {formatSellerPrice(row.lifetimeSpent)}
                </p>
              </div>
              <span className={`rounded-full px-2.5 py-1 text-[12px] font-medium ${membershipBadgeTone(row.badge)}`}>
                {row.tierLabel}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
