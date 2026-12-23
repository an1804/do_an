'use client'

import Image from 'next/image'
import { Fragment, useCallback, useEffect, useMemo, useState } from 'react'
import { sellerBrandOptionsForCategory } from '@/lib/product-brand'
import { CATEGORIES, categoryLabel, productBrand, type ProductCategory } from '@/lib/products'
import { SELLER_CATEGORY_FILTERS } from '@/lib/seller-filters'
import {
  cancelSellerStockRequest,
  formatSellerPrice,
  inventoryStockStatus,
  listSellerInventory,
  listSellerStockMovements,
  listSellerStockRequests,
  sellerErrorMessage,
  updateSellerVariantStock,
  type SellerInventoryItem,
  type SellerStockMovement,
  type SellerStockRequest,
} from '@/lib/seller'

type StockFilter = 'ALL' | 'LOW' | 'OUT' | 'IN_STOCK'
type ProductGroup = {
  productId: string
  productName: string
  productSlug: string
  productImage: string
  category: string
  totalStock: number
  variants: SellerInventoryItem[]
}

function brandOf(item: SellerInventoryItem) {
  return productBrand({
    id: item.productId,
    slug: item.productSlug,
    name: item.productName,
    category: item.category as ProductCategory,
    price: item.unitPrice,
    image: item.productImage || '',
    shortDescription: '',
    specs: [],
  })
}

function statusBadge(stock: number) {
  const status = inventoryStockStatus(stock)
  if (status === 'OUT') {
    return { label: 'Hết hàng', className: 'bg-[#FEE4E2] text-[#B42318]' }
  }
  if (status === 'LOW') {
    return { label: 'Sắp hết', className: 'bg-[#FEF0C7] text-[#B54708]' }
  }
  return { label: 'Còn hàng', className: 'bg-[#D1FADF] text-[#027A48]' }
}

function movementLabel(item: SellerStockMovement) {
  const abs = Math.abs(item.quantityDelta)
  if (item.changeType === 'POS_SALE') {
    return `Đã xuất ${abs} máy (Đơn hàng #${item.referenceCode || '—'})`
  }
  if (item.changeType === 'ONLINE_SALE') {
    return `Đã xuất ${abs} máy online (Đơn #${item.referenceCode || '—'})`
  }
  if (item.quantityDelta > 0) {
    return `Cộng kho +${item.quantityDelta} máy${item.note ? ` (${item.note})` : ''}`
  }
  if (item.quantityDelta < 0) {
    return `Giảm kho ${item.quantityDelta} máy${item.note ? ` (${item.note})` : ''}`
  }
  return item.note || 'Điều chỉnh tồn kho'
}

export default function SellerInventoryList() {
  const [items, setItems] = useState<SellerInventoryItem[]>([])
  const [queryInput, setQueryInput] = useState('')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [brand, setBrand] = useState('')
  const [stockFilter, setStockFilter] = useState<StockFilter>('ALL')
  const [expanded, setExpanded] = useState<Record<string, boolean>>({})
  const [selected, setSelected] = useState<Record<string, boolean>>({})
  const [drafts, setDrafts] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [busyId, setBusyId] = useState<string | null>(null)
  const [bulkBusy, setBulkBusy] = useState(false)
  const [bulkDelta, setBulkDelta] = useState('10')
  const [logVariant, setLogVariant] = useState<SellerInventoryItem | null>(null)
  const [movements, setMovements] = useState<SellerStockMovement[]>([])
  const [logLoading, setLogLoading] = useState(false)
  const [requests, setRequests] = useState<SellerStockRequest[]>([])
  const [notice, setNotice] = useState('')

  useEffect(() => {
    const timer = window.setTimeout(() => setQuery(queryInput.trim()), 250)
    return () => window.clearTimeout(timer)
  }, [queryInput])

  const load = useCallback(async (opts?: { silent?: boolean }) => {
    if (!opts?.silent) setLoading(true)
    setError('')
    try {
      const [data, pending] = await Promise.all([
        listSellerInventory(),
        listSellerStockRequests('PENDING'),
      ])
      setItems(data)
      setRequests(pending)
      setDrafts(Object.fromEntries(data.map((item) => [item.id, String(item.stock)])))
    } catch (err) {
      setError(sellerErrorMessage(err))
    } finally {
      if (!opts?.silent) setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  const filtered = useMemo(() => {
    return items.filter((item) => {
      if (category && item.category !== category) return false
      if (brand && brandOf(item) !== brand) return false
      const status = item.stockStatus || inventoryStockStatus(item.stock)
      if (stockFilter !== 'ALL' && status !== stockFilter) return false
      if (query) {
        const hay = `${item.productName} ${item.productSlug} ${item.sku || ''} ${item.storage} ${item.colorName} ${item.id}`.toLowerCase()
        if (!hay.includes(query.toLowerCase())) return false
      }
      return true
    })
  }, [brand, category, items, query, stockFilter])

  const groups = useMemo(() => {
    const map = new Map<string, ProductGroup>()
    for (const item of filtered) {
      const current = map.get(item.productId)
      if (!current) {
        map.set(item.productId, {
          productId: item.productId,
          productName: item.productName,
          productSlug: item.productSlug,
          productImage: item.productImage || '',
          category: item.category,
          totalStock: item.stock,
          variants: [item],
        })
      } else {
        current.totalStock += item.stock
        current.variants.push(item)
      }
    }
    return Array.from(map.values()).sort((a, b) => a.productName.localeCompare(b.productName, 'vi'))
  }, [filtered])

  const selectedIds = useMemo(() => Object.keys(selected).filter((id) => selected[id]), [selected])
  const pendingByVariant = useMemo(() => {
    const map = new Map<string, SellerStockRequest>()
    for (const request of requests) {
      if (request.status === 'PENDING') map.set(request.variantId, request)
    }
    return map
  }, [requests])

  const setDraft = (id: string, value: string) => {
    setDrafts((prev) => ({ ...prev, [id]: value }))
  }

  const bumpDraft = (item: SellerInventoryItem, delta: number) => {
    const current = Number(drafts[item.id] ?? item.stock)
    const next = Math.max(0, (Number.isFinite(current) ? current : item.stock) + delta)
    setDraft(item.id, String(next))
  }

  const saveStock = async (item: SellerInventoryItem) => {
    const next = Number(drafts[item.id])
    if (!Number.isInteger(next) || next < 0) {
      setError('Số lượng tồn kho không hợp lệ')
      return
    }
    if (next === item.stock) return
    if (pendingByVariant.has(item.id)) {
      setError('Biến thể đang có yêu cầu tồn kho chờ duyệt')
      return
    }
    setBusyId(item.id)
    setError('')
    setNotice('')
    try {
      await updateSellerVariantStock(item.id, next)
      setNotice('Đã gửi yêu cầu. Tồn kho chỉ đổi sau khi Admin duyệt.')
      await load({ silent: true })
    } catch (err) {
      setError(sellerErrorMessage(err))
    } finally {
      setBusyId(null)
    }
  }

  const applyBulkReceive = async () => {
    const delta = Number(bulkDelta)
    if (!Number.isInteger(delta) || delta === 0) {
      setError('Số lượng cộng/trừ hàng loạt không hợp lệ')
      return
    }
    if (selectedIds.length === 0) {
      setError('Chọn ít nhất một biến thể để cập nhật nhanh')
      return
    }
    setBulkBusy(true)
    setError('')
    setNotice('')
    try {
      for (const id of selectedIds) {
        const item = items.find((row) => row.id === id)
        if (!item) continue
        if (pendingByVariant.has(id)) {
          setError('Có biến thể đang chờ Admin duyệt. Hãy bỏ chọn dòng đó.')
          return
        }
        const next = Math.max(0, item.stock + delta)
        if (next !== item.stock) {
          await updateSellerVariantStock(id, next)
        }
      }
      setSelected({})
      setNotice('Đã gửi yêu cầu. Tồn kho chỉ đổi sau khi Admin duyệt.')
      await load({ silent: true })
    } catch (err) {
      setError(sellerErrorMessage(err))
    } finally {
      setBulkBusy(false)
    }
  }

  const cancelRequest = async (request: SellerStockRequest) => {
    setBusyId(request.variantId)
    setError('')
    setNotice('')
    try {
      await cancelSellerStockRequest(request.id)
      setNotice('Đã hủy yêu cầu tồn kho.')
      await load({ silent: true })
    } catch (err) {
      setError(sellerErrorMessage(err))
    } finally {
      setBusyId(null)
    }
  }

  const openLog = async (item: SellerInventoryItem) => {
    setLogVariant(item)
    setLogLoading(true)
    setMovements([])
    try {
      setMovements(await listSellerStockMovements(item.id))
    } catch (err) {
      setError(sellerErrorMessage(err))
      setLogVariant(null)
    } finally {
      setLogLoading(false)
    }
  }

  const toggleGroupSelection = (group: ProductGroup, checked: boolean) => {
    setSelected((prev) => {
      const next = { ...prev }
      for (const variant of group.variants) {
        next[variant.id] = checked
      }
      return next
    })
  }

  return (
    <div className="mx-auto max-w-6xl space-y-4">
      <section className="rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="font-header text-[18px] font-bold">Quản lý kho</h2>
            <p className="mt-1 text-[#667085]">
              1 kho chung shop (Cầu Giấy) · nhân viên gửi yêu cầu · Admin duyệt thì tồn mới đổi
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <input
              value={bulkDelta}
              onChange={(event) => setBulkDelta(event.target.value)}
              className="w-20 rounded-lg border border-[#E5E7EB] px-2 py-2 outline-none focus:border-buy-link"
              title="Số lượng cộng/trừ khi nhận lô"
            />
            <button
              type="button"
              disabled={bulkBusy || selectedIds.length === 0}
              onClick={() => void applyBulkReceive()}
              className="cursor-pointer rounded-lg bg-[#0F172A] px-3 py-2 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              {bulkBusy ? 'Đang gửi...' : `Gửi yêu cầu nhanh (${selectedIds.length})`}
            </button>
            <button
              type="button"
              onClick={() => void load()}
              className="cursor-pointer rounded-lg border border-[#E5E7EB] px-3 py-2 hover:bg-[#F8FAFC]"
            >
              Làm mới
            </button>
          </div>
        </div>

        <div className="mt-4 grid gap-2 lg:grid-cols-[minmax(0,1.6fr)_repeat(3,minmax(0,1fr))]">
          <input
            value={queryInput}
            onChange={(event) => setQueryInput(event.target.value)}
            placeholder='Tìm tên, SKU... vd: "iPhone 16 Pro Max Titan" hoặc SKU'
            className="rounded-lg border border-[#E5E7EB] px-3 py-2.5 outline-none focus:border-buy-link"
          />
          <select
            value={category}
            onChange={(event) => {
              setCategory(event.target.value)
              setBrand('')
            }}
            className="rounded-lg border border-[#E5E7EB] px-3 py-2.5 outline-none focus:border-buy-link"
          >
            <option value="">Tất cả danh mục</option>
            {CATEGORIES.filter((item) => SELLER_CATEGORY_FILTERS.includes(item.slug as (typeof SELLER_CATEGORY_FILTERS)[number])).map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.label}
              </option>
            ))}
          </select>
          <select
            value={brand}
            onChange={(event) => setBrand(event.target.value)}
            className="rounded-lg border border-[#E5E7EB] px-3 py-2.5 outline-none focus:border-buy-link"
          >
            <option value="">Tất cả thương hiệu</option>
            {sellerBrandOptionsForCategory(category).map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
          <select
            value={stockFilter}
            onChange={(event) => setStockFilter(event.target.value as StockFilter)}
            className="rounded-lg border border-[#E5E7EB] px-3 py-2.5 outline-none focus:border-buy-link"
          >
            <option value="ALL">Tất cả tồn kho</option>
            <option value="LOW">Sắp hết (1–5)</option>
            <option value="OUT">Hết hàng (= 0)</option>
            <option value="IN_STOCK">Còn hàng (&gt; 5)</option>
          </select>
        </div>
        <p className="mt-2 text-[12px] text-[#98A2B3]">
          Kho chung toàn shop · {filtered.length} biến thể · {groups.length} sản phẩm
        </p>
      </section>

      {error ? <p className="text-[13px] text-[#D92D20]">{error}</p> : null}
      {notice ? <p className="text-[13px] text-[#027A48]">{notice}</p> : null}

      {requests.length > 0 ? (
        <section className="rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-sm">
          <h3 className="font-header text-[16px] font-bold">Yêu cầu chờ Admin duyệt</h3>
          <ul className="mt-3 space-y-2">
            {requests.map((request) => (
              <li
                key={request.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E5E7EB] px-3 py-2.5"
              >
                <div>
                  <p className="font-medium">{request.productName}</p>
                  <p className="text-[12px] text-[#667085]">
                    {[request.colorName || request.color, request.storage].filter(Boolean).join(' · ')} ·{' '}
                    {request.stockBefore} → {request.requestedStock} · {request.requestedByEmail}
                  </p>
                </div>
                <button
                  type="button"
                  disabled={busyId === request.variantId}
                  onClick={() => void cancelRequest(request)}
                  className="cursor-pointer rounded-lg border border-[#E5E7EB] px-2.5 py-1.5 hover:bg-white disabled:opacity-40"
                >
                  Hủy yêu cầu
                </button>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-sm">
        {loading ? (
          <p className="p-6 text-[#667085]">Đang tải kho...</p>
        ) : groups.length === 0 ? (
          <div className="px-4 py-12 text-center text-[#667085]">Không có sản phẩm khớp bộ lọc.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-[13px]">
              <thead className="border-b border-[#E5E7EB] bg-[#F8FAFC] text-[#667085]">
                <tr>
                  <th className="px-3 py-3 font-medium">Sản phẩm / biến thể</th>
                  <th className="px-3 py-3 font-medium">SKU</th>
                  <th className="px-3 py-3 font-medium">Giá</th>
                  <th className="px-3 py-3 font-medium">Tồn kho</th>
                  <th className="px-3 py-3 font-medium">Trạng thái</th>
                  <th className="px-3 py-3 font-medium">Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {groups.map((group) => {
                  const open = Boolean(expanded[group.productId])
                  const allSelected = group.variants.every((item) => selected[item.id])
                  const badge = statusBadge(group.totalStock)
                  return (
                    <Fragment key={group.productId}>
                      <tr className="border-b border-[#E5E7EB] bg-white">
                        <td className="px-3 py-3">
                          <div className="flex items-center gap-3">
                            <input
                              type="checkbox"
                              checked={allSelected}
                              onChange={(event) => toggleGroupSelection(group, event.target.checked)}
                              className="size-4"
                              title="Chọn mọi biến thể"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                setExpanded((prev) => ({ ...prev, [group.productId]: !prev[group.productId] }))
                              }
                              className="inline-flex size-7 cursor-pointer items-center justify-center rounded-md border border-[#E5E7EB] font-semibold hover:bg-[#F8FAFC]"
                              aria-label={open ? 'Thu gọn' : 'Mở rộng'}
                            >
                              {open ? '−' : '+'}
                            </button>
                            <div className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-[#F2F4F7]">
                              {group.productImage ? (
                                <Image
                                  src={group.productImage}
                                  alt=""
                                  width={48}
                                  height={48}
                                  className="size-12 object-contain"
                                  unoptimized
                                />
                              ) : null}
                            </div>
                            <div className="min-w-0">
                              <p className="truncate font-semibold text-[#111827]">{group.productName}</p>
                              <p className="text-[12px] text-[#667085]">
                                {categoryLabel(group.category as ProductCategory)} · {group.variants.length} biến thể
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-3 py-3 text-[#667085]">—</td>
                        <td className="px-3 py-3 text-[#667085]">—</td>
                        <td className="px-3 py-3 font-semibold">Tổng {group.totalStock}</td>
                        <td className="px-3 py-3">
                          <span className={`inline-flex rounded-full px-2 py-0.5 text-[12px] font-medium ${badge.className}`}>
                            {badge.label}
                          </span>
                        </td>
                        <td className="px-3 py-3">
                          <button
                            type="button"
                            onClick={() =>
                              setExpanded((prev) => ({ ...prev, [group.productId]: !prev[group.productId] }))
                            }
                            className="cursor-pointer text-buy-link hover:underline"
                          >
                            {open ? 'Thu gọn' : 'Xem biến thể'}
                          </button>
                        </td>
                      </tr>
                      {open
                        ? group.variants.map((item) => {
                            const variantBadge = statusBadge(item.stock)
                            const pending = pendingByVariant.get(item.id)
                            return (
                              <tr key={item.id} className="border-b border-[#F2F4F7] bg-[#FCFCFD]">
                                <td className="px-3 py-3 pl-16">
                                  <div className="flex items-center gap-3">
                                    <input
                                      type="checkbox"
                                      checked={Boolean(selected[item.id])}
                                      onChange={(event) =>
                                        setSelected((prev) => ({ ...prev, [item.id]: event.target.checked }))
                                      }
                                      className="size-4"
                                    />
                                    <div>
                                      <p className="font-medium text-[#111827]">
                                        {(item.colorName || item.color || '—') +
                                          (item.storage ? ` · ${item.storage}` : '')}
                                      </p>
                                      <p className="text-[12px] text-[#98A2B3]">Variant #{item.id}</p>
                                    </div>
                                  </div>
                                </td>
                                <td className="px-3 py-3 font-mono text-[12px] text-[#344054]">{item.sku || '—'}</td>
                                <td className="px-3 py-3 font-medium text-[#D92D20]">
                                  {formatSellerPrice(item.unitPrice)}
                                </td>
                                <td className="px-3 py-3">
                                  <div className="inline-flex items-center gap-1">
                                    <button
                                      type="button"
                                      disabled={Boolean(pending)}
                                      onClick={() => bumpDraft(item, -1)}
                                      className="inline-flex size-8 cursor-pointer items-center justify-center rounded-md border border-[#E5E7EB] hover:bg-white disabled:opacity-40"
                                    >
                                      −
                                    </button>
                                    <input
                                      type="number"
                                      min={0}
                                      disabled={Boolean(pending)}
                                      value={drafts[item.id] ?? String(item.stock)}
                                      onChange={(event) => setDraft(item.id, event.target.value)}
                                      className="w-16 rounded-md border border-[#E5E7EB] px-2 py-1.5 text-center outline-none focus:border-buy-link disabled:bg-[#F8FAFC]"
                                    />
                                    <button
                                      type="button"
                                      disabled={Boolean(pending)}
                                      onClick={() => bumpDraft(item, 1)}
                                      className="inline-flex size-8 cursor-pointer items-center justify-center rounded-md border border-[#E5E7EB] hover:bg-white disabled:opacity-40"
                                    >
                                      +
                                    </button>
                                  </div>
                                </td>
                                <td className="px-3 py-3">
                                  <span
                                    className={`inline-flex rounded-full px-2 py-0.5 text-[12px] font-medium ${variantBadge.className}`}
                                  >
                                    {variantBadge.label}
                                  </span>
                                </td>
                                <td className="px-3 py-3">
                                  <div className="flex flex-wrap gap-2">
                                    <button
                                      type="button"
                                      disabled={busyId === item.id || Boolean(pending)}
                                      onClick={() => void saveStock(item)}
                                      className="cursor-pointer rounded-lg border border-[#E5E7EB] px-2.5 py-1.5 hover:bg-white disabled:opacity-40"
                                    >
                                      {busyId === item.id ? '...' : pending ? 'Chờ duyệt' : 'Gửi yêu cầu'}
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => void openLog(item)}
                                      className="cursor-pointer rounded-lg border border-[#E5E7EB] px-2.5 py-1.5 hover:bg-white"
                                    >
                                      Lịch sử
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            )
                          })
                        : null}
                    </Fragment>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {logVariant ? (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[85vh] w-full max-w-lg overflow-hidden rounded-xl bg-white shadow-xl">
            <div className="flex items-start justify-between gap-3 border-b border-[#E5E7EB] px-5 py-4">
              <div>
                <h3 className="font-header text-[16px] font-bold">Nhật ký kiểm kho</h3>
                <p className="mt-1 text-[13px] text-[#667085]">
                  {logVariant.productName} · {(logVariant.colorName || logVariant.color) + (logVariant.storage ? ` · ${logVariant.storage}` : '')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLogVariant(null)}
                className="cursor-pointer rounded-lg border border-[#E5E7EB] px-2.5 py-1.5"
              >
                Đóng
              </button>
            </div>
            <div className="max-h-[60vh] overflow-y-auto px-5 py-4">
              {logLoading ? (
                <p className="text-[#667085]">Đang tải nhật ký...</p>
              ) : movements.length === 0 ? (
                <p className="text-[#667085]">Chưa có lịch sử cho biến thể này.</p>
              ) : (
                <ul className="space-y-3">
                  {movements.map((item) => (
                    <li key={item.id} className="rounded-lg border border-[#E5E7EB] px-3 py-3">
                      <p className="text-[12px] text-[#667085]">
                        {new Date(item.createdAt).toLocaleString('vi-VN')}
                      </p>
                      <p className="mt-1 font-medium text-[#111827]">{movementLabel(item)}</p>
                      <p className="mt-1 text-[12px] text-[#667085]">
                        {item.stockBefore} → {item.stockAfter} · Thực hiện bởi {item.actorEmail}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
