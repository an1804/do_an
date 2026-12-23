'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { formatAdminPrice, listAdminProducts, type AdminProduct } from '@/lib/admin'
import {
  createAdminFlashSale,
  deleteAdminFlashSale,
  flashSaleErrorMessage,
  formatRemaining,
  listAdminFlashSales,
  updateAdminFlashSale,
  type FlashSaleSlot,
  type UpsertFlashSaleInput,
} from '@/lib/flash-sales'
import { sellerBrandOptionsForCategory } from '@/lib/product-brand'
import { CATEGORIES, categoryLabel, productBrand, type ProductCategory } from '@/lib/products'
import { fromDatetimeLocalValue, toDatetimeLocalValue } from '@/lib/vouchers'

function toFilterProduct(product: AdminProduct) {
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    category: product.category as ProductCategory,
    price: product.price,
    image: product.image,
    shortDescription: product.shortDescription || '',
    specs: product.specs || [],
  }
}

type FormItem = { productId: string; flashPrice: number; quantity: number }

const DISCOUNT_PRESETS = [10, 15, 20]

const emptyForm = (): UpsertFlashSaleInput & { formItems: FormItem[] } => ({
  title: '',
  startsAt: '',
  endsAt: '',
  active: true,
  items: [],
  formItems: [],
})

function clampPercent(value: number) {
  if (!Number.isFinite(value)) return 15
  return Math.min(90, Math.max(1, Math.round(value)))
}

function flashPriceFor(price: number, percent: number) {
  const selling = Math.max(0, Math.round(price))
  if (selling <= 1) return 1
  const discounted = Math.round(selling * (1 - clampPercent(percent) / 100))
  return Math.max(1, Math.min(selling - 1, discounted))
}

function discountPercentOf(price: number, flashPrice: number) {
  if (!price || flashPrice <= 0 || flashPrice >= price) return 0
  return Math.round((1 - flashPrice / price) * 100)
}

export default function AdminFlashSalePanel() {
  const [slots, setSlots] = useState<FlashSaleSlot[]>([])
  const [products, setProducts] = useState<AdminProduct[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [ok, setOk] = useState('')
  const [formOpen, setFormOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState(emptyForm())
  const [saving, setSaving] = useState(false)
  const [pickQuery, setPickQuery] = useState('')
  const [pickCategory, setPickCategory] = useState('')
  const [pickBrand, setPickBrand] = useState('')
  const [discountPercent, setDiscountPercent] = useState(15)
  const [bulkQuantity, setBulkQuantity] = useState(10)

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const [slotRows, productRows] = await Promise.all([listAdminFlashSales(), listAdminProducts()])
      setSlots(slotRows)
      setProducts(productRows.filter((p) => p.status !== 'HIDDEN'))
    } catch (err) {
      setError(flashSaleErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  const productById = useMemo(() => new Map(products.map((product) => [product.id, product])), [products])

  const productName = (id: string) => productById.get(id)?.name || `#${id}`

  const selectedIds = useMemo(() => new Set(form.formItems.map((item) => item.productId)), [form.formItems])

  const pickCandidates = useMemo(() => {
    const q = pickQuery.trim().toLowerCase()
    return products.filter((product) => {
      if (selectedIds.has(product.id)) return false
      if (pickCategory && product.category !== pickCategory) return false
      const asProduct = toFilterProduct(product)
      if (pickBrand && productBrand(asProduct) !== pickBrand) return false
      if (!q) return true
      const hay = `${product.name} ${product.slug} ${categoryLabel(product.category as ProductCategory)}`.toLowerCase()
      return hay.includes(q)
    })
  }, [pickBrand, pickCategory, pickQuery, products, selectedIds])

  const resetPicker = () => {
    setPickQuery('')
    setPickCategory('')
    setPickBrand('')
  }

  const openCreate = () => {
    setEditingId(null)
    setForm(emptyForm())
    setDiscountPercent(15)
    setBulkQuantity(10)
    resetPicker()
    setFormOpen(true)
  }

  const openEdit = (slot: FlashSaleSlot) => {
    setEditingId(slot.id)
    setForm({
      title: slot.title,
      startsAt: slot.startsAt,
      endsAt: slot.endsAt,
      active: slot.active,
      items: [],
      formItems: slot.items.map((item) => ({
        productId: item.productId,
        flashPrice: item.flashPrice,
        quantity: item.quantity || 10,
      })),
    })
    setDiscountPercent(15)
    setBulkQuantity(10)
    resetPicker()
    setFormOpen(true)
  }

  const addProduct = (productId: string) => {
    if (!productId) return
    if (form.formItems.some((i) => i.productId === productId)) return
    const product = products.find((p) => p.id === productId)
    const flash = product ? flashPriceFor(product.price, discountPercent) : 1
    setForm((f) => ({
      ...f,
      formItems: [...f.formItems, { productId, flashPrice: flash, quantity: Math.max(1, bulkQuantity) }],
    }))
  }

  const addAllCandidates = () => {
    if (pickCandidates.length === 0) return
    setForm((f) => {
      const existing = new Set(f.formItems.map((item) => item.productId))
      const extra = pickCandidates
        .filter((product) => !existing.has(product.id))
        .map((product) => ({
          productId: product.id,
          flashPrice: flashPriceFor(product.price, discountPercent),
          quantity: Math.max(1, bulkQuantity),
        }))
      if (extra.length === 0) return f
      return { ...f, formItems: [...f.formItems, ...extra] }
    })
  }

  const addAllLabel = useMemo(() => {
    const brandLabel =
      sellerBrandOptionsForCategory(pickCategory).find((item) => item.value === pickBrand)?.label || pickBrand
    if (pickCategory) {
      const cat = CATEGORIES.find((item) => item.slug === pickCategory)?.label || pickCategory
      return pickBrand
        ? `Thêm tất cả ${cat} · ${brandLabel} (${pickCandidates.length})`
        : `Thêm tất cả ${cat} (${pickCandidates.length})`
    }
    if (pickBrand) return `Thêm tất cả ${brandLabel} (${pickCandidates.length})`
    if (pickQuery.trim()) return `Thêm tất cả đang lọc (${pickCandidates.length})`
    return `Thêm tất cả đang hiện (${pickCandidates.length})`
  }, [pickBrand, pickCandidates.length, pickCategory, pickQuery])

  const applyDiscount = (percent = discountPercent) => {
    const nextPercent = clampPercent(percent)
    setDiscountPercent(nextPercent)
    setForm((current) => ({
      ...current,
      formItems: current.formItems.map((item) => {
        const product = productById.get(item.productId)
        if (!product) return item
        return { ...item, flashPrice: flashPriceFor(product.price, nextPercent) }
      }),
    }))
  }

  const applyQuantity = () => {
    const quantity = Math.max(1, Math.floor(bulkQuantity) || 1)
    setBulkQuantity(quantity)
    setForm((current) => ({
      ...current,
      formItems: current.formItems.map((item) => ({ ...item, quantity })),
    }))
  }

  const save = async () => {
    if (!form.title.trim() || !form.startsAt || !form.endsAt) {
      setError('Tiêu đề và thời gian bắt buộc')
      return
    }
    setSaving(true)
    setError('')
    setOk('')
    const payload: UpsertFlashSaleInput = {
      title: form.title.trim(),
      startsAt: form.startsAt,
      endsAt: form.endsAt,
      active: form.active,
      items: form.formItems.map((item, index) => ({
        productId: item.productId,
        flashPrice: Math.max(1, Math.floor(item.flashPrice)),
        quantity: Math.max(1, Math.floor(item.quantity || 10)),
        sortOrder: index,
      })),
    }
    try {
      if (editingId) await updateAdminFlashSale(editingId, payload)
      else await createAdminFlashSale(payload)
      setFormOpen(false)
      setOk('Đã lưu khung Flash Sale.')
      await load()
    } catch (err) {
      setError(flashSaleErrorMessage(err))
    } finally {
      setSaving(false)
    }
  }

  const remove = async (slot: FlashSaleSlot) => {
    if (!window.confirm(`Xóa khung "${slot.title}"?`)) return
    setError('')
    try {
      await deleteAdminFlashSale(slot.id)
      await load()
    } catch (err) {
      setError(flashSaleErrorMessage(err))
    }
  }

  if (loading) {
    return <p className="rounded-2xl bg-white p-6 text-[#667085]">Đang tải flash sale...</p>
  }

  return (
    <div className="rounded-2xl bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-header text-[18px] font-bold">Flash Sale</h2>
          <p className="mt-1 text-[13px] text-[#667085]">
            Tạo khung giờ thật — trang chủ đếm ngược và hiện đúng SP trong khung.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="cursor-pointer rounded-xl bg-buy-link px-4 py-2.5 font-semibold text-white"
        >
          + Thêm khung
        </button>
      </div>

      {error ? <p className="mt-3 text-[13px] text-[#D92D20]">{error}</p> : null}
      {ok ? <p className="mt-3 text-[13px] text-[#027A48]">{ok}</p> : null}

      {formOpen ? (
        <div className="mt-4 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-4">
          <h3 className="font-semibold">{editingId ? 'Sửa khung' : 'Thêm khung'}</h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <label className="block text-[13px] text-[#667085] sm:col-span-2">
              Tiêu đề
              <input
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                className="mt-1 w-full rounded-lg border bg-white px-3 py-2 outline-none focus:border-buy-link"
                placeholder="Flash 09:00"
              />
            </label>
            <label className="block text-[13px] text-[#667085]">
              Bắt đầu
              <input
                type="datetime-local"
                value={toDatetimeLocalValue(form.startsAt)}
                onChange={(e) => setForm((f) => ({ ...f, startsAt: fromDatetimeLocalValue(e.target.value) || '' }))}
                className="mt-1 w-full rounded-lg border bg-white px-3 py-2 outline-none focus:border-buy-link"
              />
            </label>
            <label className="block text-[13px] text-[#667085]">
              Kết thúc
              <input
                type="datetime-local"
                value={toDatetimeLocalValue(form.endsAt)}
                onChange={(e) => setForm((f) => ({ ...f, endsAt: fromDatetimeLocalValue(e.target.value) || '' }))}
                className="mt-1 w-full rounded-lg border bg-white px-3 py-2 outline-none focus:border-buy-link"
              />
            </label>
            <label className="flex items-center gap-2 text-[13px] text-[#344054] sm:col-span-2">
              <input
                type="checkbox"
                checked={form.active}
                onChange={(e) => setForm((f) => ({ ...f, active: e.target.checked }))}
              />
              Đang bật
            </label>
          </div>

          <div className="mt-4">
            <p className="text-[13px] font-medium text-[#344054]">Sản phẩm trong khung</p>
            <div className="mt-2 grid gap-2 sm:grid-cols-[minmax(0,1.4fr)_repeat(2,minmax(0,1fr))]">
              <input
                value={pickQuery}
                onChange={(e) => setPickQuery(e.target.value)}
                placeholder='Tìm tên / slug... vd: "iPhone 16"'
                className="rounded-lg border bg-white px-3 py-2 text-[13px] outline-none focus:border-buy-link"
              />
              <select
                value={pickCategory}
                onChange={(e) => {
                  setPickCategory(e.target.value)
                  setPickBrand('')
                }}
                className="rounded-lg border bg-white px-3 py-2 text-[13px] outline-none focus:border-buy-link"
              >
                <option value="">Tất cả danh mục</option>
                {CATEGORIES.filter((item) => item.slug !== 'tv').map((item) => (
                  <option key={item.slug} value={item.slug}>
                    {item.label}
                  </option>
                ))}
              </select>
              <select
                value={pickBrand}
                onChange={(e) => setPickBrand(e.target.value)}
                className="rounded-lg border bg-white px-3 py-2 text-[13px] outline-none focus:border-buy-link"
              >
                <option value="">Tất cả hãng</option>
                {sellerBrandOptionsForCategory(pickCategory).map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
              <p className="text-[12px] text-[#98A2B3]">
                {pickCandidates.length} sản phẩm khớp · đã chọn {form.formItems.length}
              </p>
              <button
                type="button"
                disabled={pickCandidates.length === 0}
                onClick={addAllCandidates}
                className="cursor-pointer rounded-lg border border-buy-link bg-buy-link-bg px-3 py-1.5 text-[12px] font-semibold text-buy-link disabled:cursor-not-allowed disabled:opacity-40"
              >
                {addAllLabel}
              </button>
            </div>
            <div className="mt-2 max-h-56 overflow-y-auto rounded-lg border border-[#E5E7EB] bg-white">
              {pickCandidates.length === 0 ? (
                <p className="px-3 py-4 text-[13px] text-[#667085]">Không có sản phẩm khớp bộ lọc.</p>
              ) : (
                <ul className="divide-y divide-[#F2F4F7]">
                  {pickCandidates.slice(0, 80).map((product) => (
                    <li key={product.id} className="flex items-center justify-between gap-2 px-3 py-2">
                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-medium text-[#111827]">{product.name}</p>
                        <p className="text-[12px] text-[#667085]">
                          {categoryLabel(product.category as ProductCategory)} · {formatAdminPrice(product.price)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => addProduct(product.id)}
                        className="shrink-0 cursor-pointer rounded-lg bg-buy-link px-2.5 py-1.5 text-[12px] font-semibold text-white"
                      >
                        Thêm
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {pickCandidates.length > 80 ? (
              <p className="mt-1 text-[12px] text-[#98A2B3]">Đang hiện 80 / {pickCandidates.length} — thu hẹp lọc để tìm nhanh hơn.</p>
            ) : null}
            <div className="mt-3 rounded-lg border border-[#E5E7EB] bg-white p-3">
              <p className="text-[13px] font-medium text-[#344054]">Giảm giá cho cả khung</p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                {DISCOUNT_PRESETS.map((percent) => (
                  <button
                    key={percent}
                    type="button"
                    onClick={() => applyDiscount(percent)}
                    className={`cursor-pointer rounded-lg border px-3 py-1.5 text-[12px] font-semibold ${
                      discountPercent === percent
                        ? 'border-buy-link bg-buy-link text-white'
                        : 'border-[#D0D5DD] bg-white text-[#344054]'
                    }`}
                  >
                    Giảm {percent}%
                  </button>
                ))}
                <label className="flex items-center gap-2 text-[12px] text-[#667085]">
                  Khác
                  <input
                    type="number"
                    min={1}
                    max={90}
                    value={discountPercent}
                    onChange={(e) => setDiscountPercent(clampPercent(Number(e.target.value)))}
                    className="w-16 rounded border px-2 py-1 outline-none focus:border-buy-link"
                  />
                  %
                </label>
                <button
                  type="button"
                  onClick={() => applyDiscount()}
                  disabled={form.formItems.length === 0}
                  className="cursor-pointer rounded-lg bg-buy-link px-3 py-1.5 text-[12px] font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Áp dụng mức giảm
                </button>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <label className="flex items-center gap-2 text-[12px] text-[#667085]">
                  Suất mỗi sản phẩm
                  <input
                    type="number"
                    min={1}
                    value={bulkQuantity}
                    onChange={(e) => setBulkQuantity(Math.max(1, Number(e.target.value) || 1))}
                    className="w-16 rounded border px-2 py-1 outline-none focus:border-buy-link"
                  />
                </label>
                <button
                  type="button"
                  onClick={applyQuantity}
                  disabled={form.formItems.length === 0}
                  className="cursor-pointer rounded-lg border border-buy-link bg-buy-link-bg px-3 py-1.5 text-[12px] font-semibold text-buy-link disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Áp dụng suất
                </button>
              </div>
              <p className="mt-2 text-[12px] text-[#98A2B3]">
                Giá flash được tính từ giá bán hiện tại. Sản phẩm cần giá riêng thì sửa ở dòng đó.
              </p>
            </div>
            <ul className="mt-3 space-y-2">
              {form.formItems.length === 0 ? (
                <li className="text-[13px] text-[#667085]">Chưa chọn sản phẩm.</li>
              ) : (
                form.formItems.map((item) => {
                  const product = productById.get(item.productId)
                  const sellingPrice = product?.price || 0
                  const rowDiscount = discountPercentOf(sellingPrice, item.flashPrice)
                  const priceTooHigh = sellingPrice > 0 && item.flashPrice >= sellingPrice
                  return (
                    <li
                      key={item.productId}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-lg border bg-white px-3 py-2"
                    >
                      <div className="min-w-0">
                        <p className="text-[13px] font-medium">{productName(item.productId)}</p>
                        <p className="text-[12px] text-[#667085]">
                          Giá bán {sellingPrice ? formatAdminPrice(sellingPrice) : '—'}
                          {rowDiscount > 0 ? ` · giảm ${rowDiscount}%` : ''}
                        </p>
                        {priceTooHigh ? (
                          <p className="text-[12px] text-[#B42318]">Giá flash cần thấp hơn giá bán.</p>
                        ) : null}
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <label className="text-[12px] text-[#667085]">
                          Giá flash
                          <input
                            type="number"
                            min={1}
                            value={item.flashPrice}
                            onChange={(e) =>
                              setForm((f) => ({
                                ...f,
                                formItems: f.formItems.map((row) =>
                                  row.productId === item.productId
                                    ? { ...row, flashPrice: Number(e.target.value) || 0 }
                                    : row,
                                ),
                              }))
                            }
                            className="ml-2 w-32 rounded border px-2 py-1 outline-none focus:border-buy-link"
                          />
                        </label>
                        <label className="text-[12px] text-[#667085]">
                          SL
                          <input
                            type="number"
                            min={1}
                            value={item.quantity}
                            onChange={(e) =>
                              setForm((f) => ({
                                ...f,
                                formItems: f.formItems.map((row) =>
                                  row.productId === item.productId
                                    ? { ...row, quantity: Number(e.target.value) || 1 }
                                    : row,
                                ),
                              }))
                            }
                            className="ml-2 w-20 rounded border px-2 py-1 outline-none focus:border-buy-link"
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() =>
                            setForm((f) => ({
                              ...f,
                              formItems: f.formItems.filter((row) => row.productId !== item.productId),
                            }))
                          }
                          className="cursor-pointer text-[12px] text-[#B42318]"
                        >
                          Xóa
                        </button>
                      </div>
                    </li>
                  )
                })
              )}
            </ul>
          </div>

          <div className="mt-4 flex gap-2">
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
              className="cursor-pointer rounded-lg border px-4 py-2"
            >
              Hủy
            </button>
          </div>
        </div>
      ) : null}

      {slots.length === 0 ? (
        <p className="mt-6 text-[#667085]">Chưa có khung flash sale.</p>
      ) : (
        <ul className="mt-4 divide-y">
          {slots.map((slot) => (
            <li key={slot.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
              <div>
                <p className="font-medium">{slot.title}</p>
                <p className="text-[13px] text-[#667085]">
                  {slot.clockLabel} · {slot.status}
                  {slot.status === 'LIVE' ? ` · còn ${formatRemaining(slot.remainingSeconds)}` : ''}
                  {slot.status === 'UPCOMING' ? ` · sau ${formatRemaining(slot.remainingSeconds)}` : ''}
                  {' · '}
                  {slot.items.length} SP
                  {!slot.active ? ' · đã tắt' : ''}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => openEdit(slot)}
                  className="cursor-pointer rounded-lg border px-3 py-2 text-[13px]"
                >
                  Sửa
                </button>
                <button
                  type="button"
                  onClick={() => void remove(slot)}
                  className="cursor-pointer rounded-lg border border-[#FEE4E2] px-3 py-2 text-[13px] text-[#B42318]"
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
