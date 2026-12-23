'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import MembershipBadge from '@/components/membership/MembershipBadge'
import { formatAdminPrice } from '@/lib/admin'
import {
  listAdminMembershipTiers,
  membershipErrorMessage,
  type MembershipTier,
} from '@/lib/membership'
import {
  createAdminVoucher,
  deleteAdminVoucher,
  fromDatetimeLocalValue,
  listAdminVouchers,
  toDatetimeLocalValue,
  updateAdminVoucher,
  voucherErrorMessage,
  type UpsertVoucherInput,
  type Voucher,
} from '@/lib/vouchers'

const EMPTY_FORM: UpsertVoucherInput = {
  code: '',
  title: '',
  description: '',
  discountType: 'FIXED',
  discountValue: 50_000,
  maxDiscount: null,
  minOrderAmount: 0,
  totalQuantity: 100,
  startsAt: null,
  endsAt: null,
  active: true,
  allowedTierCodes: [],
}

export default function AdminVoucherList() {
  const [vouchers, setVouchers] = useState<Voucher[]>([])
  const [tiers, setTiers] = useState<MembershipTier[]>([])
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [busyId, setBusyId] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formOpen, setFormOpen] = useState(false)
  const [form, setForm] = useState<UpsertVoucherInput>(EMPTY_FORM)
  const [saving, setSaving] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const [voucherRows, tierRows] = await Promise.all([
        listAdminVouchers(),
        listAdminMembershipTiers(),
      ])
      setVouchers(voucherRows)
      setTiers(tierRows.filter((t) => t.active))
    } catch (err) {
      setError(voucherErrorMessage(err) || membershipErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  const openCreate = () => {
    setEditingId(null)
    setForm(EMPTY_FORM)
    setFormOpen(true)
  }

  const openEdit = (voucher: Voucher) => {
    setEditingId(voucher.id)
    setForm({
      code: voucher.code,
      title: voucher.title,
      description: voucher.description,
      discountType: voucher.discountType === 'PERCENT' ? 'PERCENT' : 'FIXED',
      discountValue: voucher.discountValue,
      maxDiscount: voucher.maxDiscount ?? null,
      minOrderAmount: voucher.minOrderAmount,
      totalQuantity: voucher.totalQuantity || 1,
      startsAt: voucher.startsAt,
      endsAt: voucher.endsAt,
      active: voucher.active,
      allowedTierCodes: [...(voucher.allowedTierCodes || [])],
    })
    setFormOpen(true)
  }

  const toggleTier = (code: string) => {
    setForm((f) => {
      const upper = code.toUpperCase()
      const has = f.allowedTierCodes.includes(upper)
      return {
        ...f,
        allowedTierCodes: has
          ? f.allowedTierCodes.filter((c) => c !== upper)
          : [...f.allowedTierCodes, upper],
      }
    })
  }

  const save = async () => {
    if (!form.code.trim() || !form.title.trim()) {
      setError('Mã và tiêu đề không được để trống')
      return
    }
    if (!form.totalQuantity || form.totalQuantity < 1) {
      setError('Số lượng voucher phải >= 1')
      return
    }
    setSaving(true)
    setError('')
    const payload: UpsertVoucherInput = {
      ...form,
      code: form.code.trim().toUpperCase(),
      title: form.title.trim(),
      description: form.description?.trim() || '',
      maxDiscount: form.discountType === 'PERCENT' ? form.maxDiscount : null,
      totalQuantity: Math.max(1, Math.floor(form.totalQuantity)),
      startsAt: form.startsAt || null,
      endsAt: form.endsAt || null,
      allowedTierCodes: form.allowedTierCodes.map((c) => c.toUpperCase()),
    }
    try {
      if (editingId) {
        await updateAdminVoucher(editingId, payload)
      } else {
        await createAdminVoucher(payload)
      }
      setFormOpen(false)
      await load()
    } catch (err) {
      setError(voucherErrorMessage(err))
    } finally {
      setSaving(false)
    }
  }

  const remove = async (voucher: Voucher) => {
    if (!window.confirm(`Xóa voucher ${voucher.code}?`)) return
    setBusyId(voucher.id)
    setError('')
    try {
      await deleteAdminVoucher(voucher.id)
      await load()
    } catch (err) {
      setError(voucherErrorMessage(err))
    } finally {
      setBusyId(null)
    }
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return vouchers
    return vouchers.filter((voucher) =>
      `${voucher.code} ${voucher.title} ${voucher.description || ''}`.toLowerCase().includes(q),
    )
  }, [query, vouchers])

  if (loading) {
    return <p className="rounded-2xl bg-white p-6 text-[#667085]">Đang tải voucher...</p>
  }

  return (
    <div className="rounded-2xl bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-header text-[18px] font-bold">Quản lý voucher</h2>
          <p className="mt-1 text-[#667085]">
            Chỉ Admin được thêm / sửa / xóa · Seller chỉ xem mã đang chạy và áp trên POS
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Lọc mã / tiêu đề"
            className="rounded-lg border px-3 py-2 outline-none focus:border-buy-link"
          />
          <button
            type="button"
            onClick={openCreate}
            className="cursor-pointer rounded-xl bg-buy-link px-4 py-2.5 font-semibold text-white"
          >
            + Thêm voucher
          </button>
        </div>
      </div>

      {error ? <p className="mt-3 text-[13px] text-[#D92D20]">{error}</p> : null}

      {formOpen ? (
        <div className="mt-4 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-4">
          <h3 className="font-semibold">{editingId ? 'Sửa voucher' : 'Thêm voucher'}</h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <label className="block text-[13px] text-[#667085]">
              Mã
              <input
                value={form.code}
                onChange={(e) => setForm((f) => ({ ...f, code: e.target.value.toUpperCase() }))}
                className="mt-1 w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 outline-none focus:border-buy-link"
                placeholder="TECH100K"
              />
            </label>
            <label className="block text-[13px] text-[#667085]">
              Tiêu đề
              <input
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                className="mt-1 w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 outline-none focus:border-buy-link"
              />
            </label>
            <label className="block text-[13px] text-[#667085] sm:col-span-2">
              Mô tả
              <input
                value={form.description || ''}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                className="mt-1 w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 outline-none focus:border-buy-link"
              />
            </label>
            <label className="block text-[13px] text-[#667085]">
              Loại giảm
              <select
                value={form.discountType}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    discountType: e.target.value === 'PERCENT' ? 'PERCENT' : 'FIXED',
                  }))
                }
                className="mt-1 w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 outline-none focus:border-buy-link"
              >
                <option value="FIXED">Số tiền cố định (FIXED)</option>
                <option value="PERCENT">Phần trăm (PERCENT)</option>
              </select>
            </label>
            <label className="block text-[13px] text-[#667085]">
              {form.discountType === 'PERCENT' ? 'Phần trăm (%)' : 'Số tiền giảm (đ)'}
              <input
                type="number"
                min={1}
                value={form.discountValue}
                onChange={(e) => setForm((f) => ({ ...f, discountValue: Number(e.target.value) || 0 }))}
                className="mt-1 w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 outline-none focus:border-buy-link"
              />
            </label>
            {form.discountType === 'PERCENT' ? (
              <label className="block text-[13px] text-[#667085]">
                Trần giảm (đ, tuỳ chọn)
                <input
                  type="number"
                  min={0}
                  value={form.maxDiscount ?? ''}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      maxDiscount: e.target.value === '' ? null : Number(e.target.value) || null,
                    }))
                  }
                  className="mt-1 w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 outline-none focus:border-buy-link"
                />
              </label>
            ) : null}
            <label className="block text-[13px] text-[#667085]">
              Đơn tối thiểu (đ)
              <input
                type="number"
                min={0}
                value={form.minOrderAmount}
                onChange={(e) => setForm((f) => ({ ...f, minOrderAmount: Number(e.target.value) || 0 }))}
                className="mt-1 w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 outline-none focus:border-buy-link"
              />
            </label>
            <label className="block text-[13px] text-[#667085]">
              Số lượng cấp
              <input
                type="number"
                min={1}
                value={form.totalQuantity}
                onChange={(e) => setForm((f) => ({ ...f, totalQuantity: Number(e.target.value) || 0 }))}
                className="mt-1 w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 outline-none focus:border-buy-link"
              />
            </label>
            <label className="block text-[13px] text-[#667085]">
              Bắt đầu
              <input
                type="datetime-local"
                value={toDatetimeLocalValue(form.startsAt)}
                onChange={(e) => setForm((f) => ({ ...f, startsAt: fromDatetimeLocalValue(e.target.value) }))}
                className="mt-1 w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 outline-none focus:border-buy-link"
              />
            </label>
            <label className="block text-[13px] text-[#667085]">
              Kết thúc
              <input
                type="datetime-local"
                value={toDatetimeLocalValue(form.endsAt)}
                onChange={(e) => setForm((f) => ({ ...f, endsAt: fromDatetimeLocalValue(e.target.value) }))}
                className="mt-1 w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 outline-none focus:border-buy-link"
              />
            </label>
            <label className="flex items-center gap-2 text-[13px] text-[#344054] sm:col-span-2">
              <input
                type="checkbox"
                checked={form.active}
                onChange={(e) => setForm((f) => ({ ...f, active: e.target.checked }))}
              />
              Đang hoạt động
            </label>
            <div className="sm:col-span-2">
              <p className="text-[13px] font-medium text-[#344054]">Dành cho hạng thành viên</p>
              <p className="mt-0.5 text-[12px] text-[#667085]">
                Không chọn = mọi hạng. Chọn một hoặc nhiều hạng (Đồng / Bạc / Vàng / Kim Cương).
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {tiers.length === 0 ? (
                  <p className="text-[12px] text-[#667085]">Chưa có hạng — kiểm tra tab VIP / Hạng.</p>
                ) : (
                  tiers.map((tier) => {
                    const checked = form.allowedTierCodes.includes(tier.code.toUpperCase())
                    return (
                      <label
                        key={tier.code}
                        className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-2.5 py-1.5 text-[13px] ${
                          checked ? 'border-[#111827] bg-white' : 'border-[#E5E7EB] bg-white text-[#667085]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleTier(tier.code)}
                          className="sr-only"
                        />
                        <MembershipBadge
                          tierCode={tier.code}
                          tierLabel={tier.label}
                          badge={tier.badge}
                          vip={tier.vip}
                          showVipPrefix={false}
                        />
                      </label>
                    )
                  })
                )}
              </div>
              {form.allowedTierCodes.length > 0 ? (
                <button
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, allowedTierCodes: [] }))}
                  className="mt-2 cursor-pointer text-[12px] text-buy-link hover:underline"
                >
                  Bỏ chọn → áp dụng mọi hạng
                </button>
              ) : null}
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              disabled={saving}
              onClick={() => void save()}
              className="cursor-pointer rounded-lg bg-buy-link px-4 py-2 font-semibold text-white disabled:opacity-40"
            >
              {saving ? 'Đang lưu...' : 'Lưu'}
            </button>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="cursor-pointer rounded-lg border border-[#E5E7EB] px-4 py-2 hover:bg-white"
            >
              Hủy
            </button>
          </div>
        </div>
      ) : null}

      {vouchers.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-[#E5E7EB] px-4 py-10 text-center text-[#667085]">
          Chưa có voucher. Bấm “Thêm voucher” để cấu hình mã giảm.
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-[#E5E7EB] px-4 py-10 text-center text-[#667085]">
          Không có voucher khớp bộ lọc.
        </div>
      ) : (
        <ul className="mt-4 divide-y divide-[#E5E7EB]">
          {filtered.map((voucher) => (
            <li key={voucher.id} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center">
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[15px] font-semibold text-buy-link">{voucher.code}</p>
                <p className="mt-0.5 font-medium">{voucher.title}</p>
                <p className="mt-1 text-[13px] text-[#667085]">{voucher.summaryLabel}</p>
                <p className="mt-1 text-[12px] text-[#98A2B3]">
                  Còn {voucher.remainingQuantity}/{voucher.totalQuantity} · Min {formatAdminPrice(voucher.minOrderAmount)}
                  {voucher.maxDiscount != null ? ` · max ${formatAdminPrice(voucher.maxDiscount)}` : ''}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  <span
                    className={`inline-flex rounded-full px-2 py-0.5 text-[12px] ${
                      voucher.active ? 'bg-buy-link-bg text-buy-link' : 'bg-[#F2F4F7] text-[#667085]'
                    }`}
                  >
                    {voucher.active ? 'Active' : 'Inactive'}
                  </span>
                  {voucher.allowedTierCodes.length === 0 ? (
                    <span className="text-[12px] text-[#667085]">Mọi hạng</span>
                  ) : (
                    voucher.allowedTierCodes.map((code) => (
                      <MembershipBadge key={code} tierCode={code} showVipPrefix={false} />
                    ))
                  )}
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => openEdit(voucher)}
                  className="cursor-pointer rounded-lg border border-[#E5E7EB] px-3 py-2 hover:bg-[#F2F4F7]"
                >
                  Sửa
                </button>
                <button
                  type="button"
                  disabled={busyId === voucher.id}
                  onClick={() => void remove(voucher)}
                  className="cursor-pointer rounded-lg border border-[#FEE4E2] px-3 py-2 text-[#B42318] hover:bg-[#FEF3F2] disabled:opacity-40"
                >
                  Xóa
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
