'use client'

import { useCallback, useEffect, useState } from 'react'
import { formatAdminPrice } from '@/lib/admin'
import {
  getAdminLoyaltySettings,
  loyaltyErrorMessage,
  updateAdminLoyaltySettings,
  type LoyaltySettings,
} from '@/lib/loyalty'

export default function AdminLoyaltySettings() {
  const [settings, setSettings] = useState<LoyaltySettings | null>(null)
  const [earnSpendVnd, setEarnSpendVnd] = useState(100_000)
  const [earnPoints, setEarnPoints] = useState(1)
  const [redeemVndPerPoint, setRedeemVndPerPoint] = useState(1_000)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [ok, setOk] = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const data = await getAdminLoyaltySettings()
      setSettings(data)
      setEarnSpendVnd(data.earnSpendVnd)
      setEarnPoints(data.earnPoints)
      setRedeemVndPerPoint(data.redeemVndPerPoint)
    } catch (err) {
      setError(loyaltyErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  const save = async () => {
    setSaving(true)
    setError('')
    setOk('')
    try {
      const data = await updateAdminLoyaltySettings({
        earnSpendVnd: Math.max(1000, Math.floor(earnSpendVnd)),
        earnPoints: Math.max(1, Math.floor(earnPoints)),
        redeemVndPerPoint: Math.max(1, Math.floor(redeemVndPerPoint)),
      })
      setSettings(data)
      setOk('Đã lưu luật điểm tích lũy. Hệ thống sẽ tự áp dụng khi đơn hoàn tất.')
    } catch (err) {
      setError(loyaltyErrorMessage(err))
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <p className="rounded-2xl bg-white p-6 text-[#667085]">Đang tải cấu hình điểm...</p>
  }

  return (
    <div className="rounded-2xl bg-white p-5">
      <h2 className="font-header text-[18px] font-bold">Luật điểm tích lũy</h2>
      <p className="mt-1 text-[13px] text-[#667085]">
        Admin chỉ cấu hình công thức. Điểm được hệ thống tự cộng khi đơn chuyển COMPLETED — không cộng tay.
      </p>
      {settings ? <p className="mt-2 text-[13px] font-medium text-buy-link">{settings.formulaLabel}</p> : null}

      {error ? <p className="mt-3 text-[13px] text-[#D92D20]">{error}</p> : null}
      {ok ? <p className="mt-3 text-[13px] text-[#027A48]">{ok}</p> : null}

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <label className="block text-[13px] text-[#667085]">
          Chi tiêu mỗi mốc (đ)
          <input
            type="number"
            min={1000}
            value={earnSpendVnd}
            onChange={(e) => setEarnSpendVnd(Number(e.target.value) || 0)}
            className="mt-1 w-full rounded-lg border border-[#E5E7EB] px-3 py-2 outline-none focus:border-buy-link"
          />
          <span className="mt-1 block text-[12px] text-[#98A2B3]">VD: {formatAdminPrice(100_000)}</span>
        </label>
        <label className="block text-[13px] text-[#667085]">
          Điểm cộng mỗi mốc
          <input
            type="number"
            min={1}
            value={earnPoints}
            onChange={(e) => setEarnPoints(Number(e.target.value) || 0)}
            className="mt-1 w-full rounded-lg border border-[#E5E7EB] px-3 py-2 outline-none focus:border-buy-link"
          />
        </label>
        <label className="block text-[13px] text-[#667085]">
          1 điểm đổi thành (đ)
          <input
            type="number"
            min={1}
            value={redeemVndPerPoint}
            onChange={(e) => setRedeemVndPerPoint(Number(e.target.value) || 0)}
            className="mt-1 w-full rounded-lg border border-[#E5E7EB] px-3 py-2 outline-none focus:border-buy-link"
          />
        </label>
      </div>

      <button
        type="button"
        disabled={saving}
        onClick={() => void save()}
        className="mt-4 cursor-pointer rounded-xl bg-buy-link px-4 py-2.5 font-semibold text-white disabled:opacity-40"
      >
        {saving ? 'Đang lưu...' : 'Lưu cấu hình'}
      </button>
    </div>
  )
}
