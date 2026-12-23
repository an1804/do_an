'use client'

import { useCallback, useEffect, useState } from 'react'
import MembershipBadge from '@/components/membership/MembershipBadge'
import { formatAdminPrice } from '@/lib/admin'
import {
  listAdminMembershipCustomers,
  listAdminMembershipTiers,
  membershipErrorMessage,
  setAdminMembershipTier,
  updateAdminMembershipTier,
  type MembershipProfile,
  type MembershipTier,
} from '@/lib/membership'

export default function AdminMembershipPanel() {
  const [tiers, setTiers] = useState<MembershipTier[]>([])
  const [customers, setCustomers] = useState<MembershipProfile[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [ok, setOk] = useState('')
  const [savingId, setSavingId] = useState<string | null>(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const [tierRows, customerRows] = await Promise.all([
        listAdminMembershipTiers(),
        listAdminMembershipCustomers(false),
      ])
      setTiers(tierRows)
      setCustomers(customerRows)
    } catch (err) {
      setError(membershipErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  const saveTier = async (tier: MembershipTier) => {
    setSavingId(tier.id)
    setError('')
    setOk('')
    try {
      await updateAdminMembershipTier(tier.id, {
        label: tier.label,
        minLifetimeSpent: Math.max(0, Math.floor(tier.minLifetimeSpent)),
        earnMultiplier: Math.max(0.01, Number(tier.earnMultiplier) || 1),
        sortOrder: Math.floor(tier.sortOrder),
        badge: tier.badge,
        active: tier.active,
      })
      setOk(`Đã lưu hạng ${tier.code}.`)
      await load()
    } catch (err) {
      setError(membershipErrorMessage(err))
    } finally {
      setSavingId(null)
    }
  }

  const overrideCustomer = async (row: MembershipProfile, tierCode: string, locked: boolean) => {
    setSavingId(row.accountId)
    setError('')
    setOk('')
    try {
      await setAdminMembershipTier(row.accountId, tierCode, locked)
      setOk(`Đã cập nhật hạng cho ${row.fullName || row.phone}.`)
      await load()
    } catch (err) {
      setError(membershipErrorMessage(err))
    } finally {
      setSavingId(null)
    }
  }

  if (loading) {
    return <p className="rounded-2xl bg-white p-6 text-[#667085]">Đang tải hạng thành viên...</p>
  }

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-white p-5">
        <h2 className="font-header text-[18px] font-bold">Hạng thành viên (VIP)</h2>
        <p className="mt-1 text-[13px] text-[#667085]">
          Tự nâng hạng theo tổng chi tiêu đơn hoàn tất. Màu huy hiệu: Đồng · Bạc · Vàng · Kim Cương. Badge VIP =
          GOLD/DIAMOND.
        </p>
        {error ? <p className="mt-3 text-[13px] text-[#D92D20]">{error}</p> : null}
        {ok ? <p className="mt-3 text-[13px] text-[#027A48]">{ok}</p> : null}

        <ul className="mt-4 space-y-3">
          {tiers.map((tier) => (
            <li key={tier.id} className="rounded-xl border border-[#E5E7EB] p-3">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-mono text-[13px] font-semibold">{tier.code}</p>
                <MembershipBadge
                  tierCode={tier.code}
                  tierLabel={tier.label}
                  badge={tier.badge}
                  vip={tier.vip}
                  showVipPrefix={tier.vip}
                />
                {!tier.active ? <span className="text-[12px] text-[#B42318]">Đã tắt</span> : null}
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
                <label className="block text-[12px] text-[#667085]">
                  Tên hiển thị
                  <input
                    value={tier.label}
                    onChange={(e) =>
                      setTiers((prev) => prev.map((t) => (t.id === tier.id ? { ...t, label: e.target.value } : t)))
                    }
                    className="mt-1 w-full rounded-lg border px-2.5 py-2 outline-none focus:border-buy-link"
                  />
                </label>
                <label className="block text-[12px] text-[#667085]">
                  Ngưỡng chi tiêu (đ)
                  <input
                    type="number"
                    value={tier.minLifetimeSpent}
                    onChange={(e) =>
                      setTiers((prev) =>
                        prev.map((t) =>
                          t.id === tier.id ? { ...t, minLifetimeSpent: Number(e.target.value || 0) } : t,
                        ),
                      )
                    }
                    className="mt-1 w-full rounded-lg border px-2.5 py-2 outline-none focus:border-buy-link"
                  />
                </label>
                <label className="block text-[12px] text-[#667085]">
                  Hệ số tích điểm
                  <input
                    type="number"
                    step="0.1"
                    value={tier.earnMultiplier}
                    onChange={(e) =>
                      setTiers((prev) =>
                        prev.map((t) =>
                          t.id === tier.id ? { ...t, earnMultiplier: Number(e.target.value || 1) } : t,
                        ),
                      )
                    }
                    className="mt-1 w-full rounded-lg border px-2.5 py-2 outline-none focus:border-buy-link"
                  />
                </label>
                <label className="block text-[12px] text-[#667085]">
                  Badge
                  <select
                    value={tier.badge}
                    onChange={(e) =>
                      setTiers((prev) => prev.map((t) => (t.id === tier.id ? { ...t, badge: e.target.value } : t)))
                    }
                    className="mt-1 w-full rounded-lg border px-2.5 py-2 outline-none focus:border-buy-link"
                  >
                    <option value="STANDARD">STANDARD</option>
                    <option value="SILVER">SILVER</option>
                    <option value="VIP">VIP</option>
                  </select>
                </label>
                <label className="flex items-end gap-2 text-[12px] text-[#667085]">
                  <span className="inline-flex items-center gap-2 rounded-lg border px-2.5 py-2">
                    <input
                      type="checkbox"
                      checked={tier.active}
                      onChange={(e) =>
                        setTiers((prev) =>
                          prev.map((t) => (t.id === tier.id ? { ...t, active: e.target.checked } : t)),
                        )
                      }
                    />
                    Đang bật
                  </span>
                </label>
              </div>
              <button
                type="button"
                disabled={savingId === tier.id}
                onClick={() => void saveTier(tier)}
                className="mt-3 cursor-pointer rounded-lg bg-buy-link px-3 py-2 text-[13px] font-medium text-white disabled:opacity-60"
              >
                Lưu hạng
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-2xl bg-white p-5">
        <h3 className="font-header text-[16px] font-bold">Khách & hạng</h3>
        <p className="mt-1 text-[13px] text-[#667085]">
          Có thể gán tay và khóa để không bị auto hạ/nâng theo chi tiêu.
        </p>
        {customers.length === 0 ? (
          <p className="mt-4 text-[#667085]">Chưa có khách hàng.</p>
        ) : (
          <ul className="mt-4 divide-y">
            {customers.map((row) => (
              <li key={row.accountId} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div>
                  <p className="font-medium">{row.fullName || '—'}</p>
                  <p className="text-[13px] text-[#667085]">
                    {row.phone || '—'} · {row.email}
                  </p>
                  <p className="mt-1 text-[12px] text-[#344054]">
                    Đã chi {formatAdminPrice(row.lifetimeSpent)} · ×{row.earnMultiplier}
                    {row.tierManualLocked ? ' · đã khóa tay' : ''}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <MembershipBadge
                    tierCode={row.tierCode}
                    tierLabel={row.tierLabel}
                    badge={row.badge}
                    vip={row.vip}
                  />
                  <select
                    value={row.tierCode}
                    disabled={savingId === row.accountId}
                    onChange={(e) => void overrideCustomer(row, e.target.value, true)}
                    className="rounded-lg border px-2 py-1.5 text-[13px] outline-none focus:border-buy-link"
                  >
                    {tiers.map((tier) => (
                      <option key={tier.code} value={tier.code}>
                        {tier.label}
                      </option>
                    ))}
                  </select>
                  {row.tierManualLocked ? (
                    <button
                      type="button"
                      disabled={savingId === row.accountId}
                      onClick={() => void overrideCustomer(row, row.tierCode, false)}
                      className="cursor-pointer rounded-lg border px-2.5 py-1.5 text-[12px] text-[#344054]"
                    >
                      Bỏ khóa
                    </button>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
