'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  createAdminGiftCampaign,
  deleteAdminGiftCampaign,
  giftVoucherErrorMessage,
  listAdminGiftCampaigns,
  updateAdminGiftCampaign,
  type GiftCampaign,
  type UpsertGiftCampaignInput,
} from '@/lib/gift-vouchers'
import { brandLabelForSlug, brandsForCategory } from '@/lib/product-brand'
import { CATEGORIES, categoryLabel, type ProductCategory } from '@/lib/products'
import { formatSellerPrice } from '@/lib/seller'

const CATEGORY_OPTIONS = CATEGORIES.filter((item) => item.slug !== 'tv')

function categoryOptionsFor(value: string) {
  const normalized = value.trim().toLowerCase()
  if (!normalized || CATEGORY_OPTIONS.some((item) => item.slug === normalized)) {
    return CATEGORY_OPTIONS
  }
  return [...CATEGORY_OPTIONS, { slug: normalized as ProductCategory, label: `${normalized} (cũ)` }]
}

function brandLabel(category: string, slug: string) {
  return brandLabelForSlug(category, slug)
}

const EMPTY_FORM: UpsertGiftCampaignInput = {
  name: '',
  description: '',
  triggerCategorySlug: 'phone',
  redeemCategorySlug: 'accessory',
  triggerBrandSlugs: [],
  rewardAmountVnd: 300000,
  validDays: 30,
  active: true,
}

export default function AdminGiftCampaignList() {
  const [campaigns, setCampaigns] = useState<GiftCampaign[]>([])
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [busyId, setBusyId] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formOpen, setFormOpen] = useState(false)
  const [form, setForm] = useState<UpsertGiftCampaignInput>(EMPTY_FORM)
  const [rewardAmountInput, setRewardAmountInput] = useState(String(EMPTY_FORM.rewardAmountVnd))
  const [validDaysInput, setValidDaysInput] = useState(String(EMPTY_FORM.validDays))
  const [saving, setSaving] = useState(false)

  const triggerBrandOptions = useMemo(
    () => brandsForCategory(form.triggerCategorySlug),
    [form.triggerCategorySlug],
  )

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      setCampaigns(await listAdminGiftCampaigns())
    } catch (err) {
      setError(giftVoucherErrorMessage(err))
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
    setRewardAmountInput(String(EMPTY_FORM.rewardAmountVnd))
    setValidDaysInput(String(EMPTY_FORM.validDays))
    setFormOpen(true)
  }

  const openEdit = (campaign: GiftCampaign) => {
    setEditingId(campaign.id)
    setForm({
      name: campaign.name,
      description: campaign.description,
      triggerCategorySlug: campaign.triggerCategorySlug,
      redeemCategorySlug: campaign.redeemCategorySlug,
      triggerBrandSlugs: [...campaign.triggerBrandSlugs],
      rewardAmountVnd: campaign.rewardAmountVnd,
      validDays: campaign.validDays,
      active: campaign.active,
    })
    setRewardAmountInput(String(campaign.rewardAmountVnd))
    setValidDaysInput(String(campaign.validDays))
    setFormOpen(true)
  }

  const onTriggerCategoryChange = (value: string) => {
    const allowed = new Set(brandsForCategory(value).map((item) => item.slug))
    setForm((f) => ({
      ...f,
      triggerCategorySlug: value,
      triggerBrandSlugs: f.triggerBrandSlugs.filter((slug) => allowed.has(slug)),
    }))
  }

  const toggleBrand = (slug: string) => {
    setForm((f) => ({
      ...f,
      triggerBrandSlugs: f.triggerBrandSlugs.includes(slug)
        ? f.triggerBrandSlugs.filter((item) => item !== slug)
        : [...f.triggerBrandSlugs, slug],
    }))
  }

  const save = async () => {
    if (!form.name.trim()) {
      setError('Tên chương trình không được để trống')
      return
    }
    const rewardAmountVnd = Math.floor(Number(rewardAmountInput.replace(/\D/g, '')))
    const validDays = Math.floor(Number(validDaysInput.replace(/\D/g, '')))
    if (!Number.isFinite(rewardAmountVnd) || rewardAmountVnd < 1000) {
      setError('Giá trị phiếu phải từ 1.000đ trở lên')
      return
    }
    if (!Number.isFinite(validDays) || validDays < 1) {
      setError('Số ngày hiệu lực phải từ 1 trở lên')
      return
    }
    setSaving(true)
    setError('')
    const allowed = new Set(brandsForCategory(form.triggerCategorySlug).map((item) => item.slug))
    const payload: UpsertGiftCampaignInput = {
      ...form,
      name: form.name.trim(),
      description: form.description?.trim() || '',
      triggerCategorySlug: form.triggerCategorySlug.trim().toLowerCase(),
      redeemCategorySlug: form.redeemCategorySlug.trim().toLowerCase(),
      triggerBrandSlugs: form.triggerBrandSlugs.filter((slug) => allowed.has(slug)),
      rewardAmountVnd,
      validDays,
    }
    try {
      if (editingId) {
        await updateAdminGiftCampaign(editingId, payload)
      } else {
        await createAdminGiftCampaign(payload)
      }
      setFormOpen(false)
      await load()
    } catch (err) {
      setError(giftVoucherErrorMessage(err))
    } finally {
      setSaving(false)
    }
  }

  const remove = async (campaign: GiftCampaign) => {
    if (!window.confirm(`Xóa chương trình "${campaign.name}"?`)) return
    setBusyId(campaign.id)
    setError('')
    try {
      await deleteAdminGiftCampaign(campaign.id)
      await load()
    } catch (err) {
      setError(giftVoucherErrorMessage(err))
    } finally {
      setBusyId(null)
    }
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return campaigns
    return campaigns.filter((campaign) => {
      const triggerLabel = categoryLabel(campaign.triggerCategorySlug as ProductCategory)
      const redeemLabel = categoryLabel(campaign.redeemCategorySlug as ProductCategory)
      const brandText = campaign.triggerBrandSlugs
        .map((slug) => brandLabel(campaign.triggerCategorySlug, slug))
        .join(' ')
      return `${campaign.name} ${campaign.description || ''} ${campaign.triggerCategorySlug} ${campaign.redeemCategorySlug} ${triggerLabel} ${redeemLabel} ${brandText}`
        .toLowerCase()
        .includes(q)
    })
  }, [campaigns, query])

  if (loading) {
    return <p className="rounded-2xl bg-white p-6 text-[#667085]">Đang tải chương trình phiếu...</p>
  }

  return (
    <div className="rounded-2xl bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-header text-[18px] font-bold">Phiếu mua hàng (quà tặng)</h2>
          <p className="mt-1 text-[#667085]">
            Hoàn tất đơn có danh mục (+ hãng nếu chọn) → tự phát mã PMH theo SĐT · áp khi mua danh mục đích
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Lọc tên / danh mục / hãng"
            className="rounded-lg border px-3 py-2 outline-none focus:border-buy-link"
          />
          <button
            type="button"
            onClick={openCreate}
            className="cursor-pointer rounded-xl bg-buy-link px-4 py-2.5 font-semibold text-white"
          >
            + Thêm chương trình
          </button>
        </div>
      </div>

      {error ? <p className="mt-3 text-[13px] text-[#D92D20]">{error}</p> : null}

      {formOpen ? (
        <div className="mt-4 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-4">
          <h3 className="font-semibold">{editingId ? 'Sửa chương trình' : 'Thêm chương trình'}</h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <label className="block text-[13px] text-[#667085] sm:col-span-2">
              Tên
              <input
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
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
              Danh mục kích hoạt (mua gì thì được tặng)
              <select
                value={form.triggerCategorySlug}
                onChange={(e) => onTriggerCategoryChange(e.target.value)}
                className="mt-1 w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 outline-none focus:border-buy-link"
              >
                {categoryOptionsFor(form.triggerCategorySlug).map((item) => (
                  <option key={item.slug} value={item.slug}>
                    {item.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-[13px] text-[#667085]">
              Danh mục áp dụng (phiếu dùng để mua)
              <select
                value={form.redeemCategorySlug}
                onChange={(e) => setForm((f) => ({ ...f, redeemCategorySlug: e.target.value }))}
                className="mt-1 w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 outline-none focus:border-buy-link"
              >
                {categoryOptionsFor(form.redeemCategorySlug).map((item) => (
                  <option key={item.slug} value={item.slug}>
                    {item.label}
                  </option>
                ))}
              </select>
            </label>
            <div className="sm:col-span-2">
              <p className="text-[13px] text-[#667085]">Hãng kích hoạt</p>
              {triggerBrandOptions.length === 0 ? (
                <p className="mt-1 text-[12px] text-[#98A2B3]">Danh mục này chưa có danh sách hãng.</p>
              ) : (
                <>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {triggerBrandOptions.map((item) => {
                      const checked = form.triggerBrandSlugs.includes(item.slug)
                      return (
                        <label
                          key={item.slug}
                          className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-1.5 text-[13px] ${
                            checked
                              ? 'border-buy-link bg-buy-link-bg text-buy-link'
                              : 'border-[#E5E7EB] bg-white text-[#344054]'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleBrand(item.slug)}
                            className="size-3.5"
                          />
                          {item.label}
                        </label>
                      )
                    })}
                  </div>
                  <p className="mt-1 text-[12px] text-[#98A2B3]">
                    Không chọn hãng nào = áp dụng mọi hãng trong danh mục kích hoạt.
                  </p>
                </>
              )}
            </div>
            <label className="block text-[13px] text-[#667085]">
              Giá trị phiếu (đ)
              <input
                inputMode="numeric"
                value={rewardAmountInput}
                onChange={(e) => setRewardAmountInput(e.target.value.replace(/\D/g, ''))}
                className="mt-1 w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 outline-none focus:border-buy-link"
                placeholder="300000"
              />
            </label>
            <label className="block text-[13px] text-[#667085]">
              Số ngày hiệu lực
              <input
                inputMode="numeric"
                value={validDaysInput}
                onChange={(e) => setValidDaysInput(e.target.value.replace(/\D/g, ''))}
                className="mt-1 w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 outline-none focus:border-buy-link"
                placeholder="30"
              />
            </label>
            <label className="flex items-center gap-2 text-[13px] text-[#344054] sm:col-span-2">
              <input
                type="checkbox"
                checked={form.active}
                onChange={(e) => setForm((f) => ({ ...f, active: e.target.checked }))}
              />
              Đang chạy
            </label>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              disabled={saving}
              onClick={() => void save()}
              className="cursor-pointer rounded-lg bg-buy-link px-4 py-2 font-semibold text-white disabled:opacity-50"
            >
              {saving ? 'Đang lưu...' : 'Lưu'}
            </button>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="cursor-pointer rounded-lg border border-[#E5E7EB] px-4 py-2"
            >
              Hủy
            </button>
          </div>
        </div>
      ) : null}

      {campaigns.length === 0 ? (
        <p className="mt-6 text-[#667085]">Chưa có chương trình phiếu mua hàng.</p>
      ) : filtered.length === 0 ? (
        <p className="mt-6 text-[#667085]">Không có chương trình khớp bộ lọc.</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {filtered.map((campaign) => (
            <li
              key={campaign.id}
              className="flex flex-wrap items-start justify-between gap-3 rounded-xl border border-[#E5E7EB] px-4 py-3"
            >
              <div className="min-w-0">
                <p className="font-medium text-[#111827]">{campaign.name}</p>
                <p className="mt-1 text-[13px] text-[#667085]">{campaign.summaryLabel}</p>
                <p className="mt-1 text-[12px] text-[#98A2B3]">
                  Mua {categoryLabel(campaign.triggerCategorySlug as ProductCategory)}
                  {campaign.triggerBrandSlugs.length > 0
                    ? ` · ${campaign.triggerBrandSlugs
                        .map((slug) => brandLabel(campaign.triggerCategorySlug, slug))
                        .join(', ')}`
                    : ' · mọi hãng'}{' '}
                  → phiếu {categoryLabel(campaign.redeemCategorySlug as ProductCategory)} ·{' '}
                  {formatSellerPrice(campaign.rewardAmountVnd)} · {campaign.active ? 'Đang chạy' : 'Tắt'}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => openEdit(campaign)}
                  className="cursor-pointer rounded-lg border border-[#E5E7EB] px-3 py-1.5 text-[13px] hover:bg-[#F8FAFC]"
                >
                  Sửa
                </button>
                <button
                  type="button"
                  disabled={busyId === campaign.id}
                  onClick={() => void remove(campaign)}
                  className="cursor-pointer rounded-lg border border-[#FEE4E2] px-3 py-1.5 text-[13px] text-[#B42318] hover:bg-[#FEF3F2] disabled:opacity-50"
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
