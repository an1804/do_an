'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import SellerCatalogFilterBar from '@/components/seller/SellerCatalogFilterBar'
import {
  adminOpsError,
  approveAdminStockRequest,
  formatAdminOpsPrice,
  listAdminInventory,
  listAdminStockRequests,
  rejectAdminStockRequest,
  updateAdminInventoryStock,
  type AdminInventoryItem,
  type AdminStockRequest,
} from '@/lib/admin-ops'
import { categoryLabel, type ProductCategory } from '@/lib/products'
import { inventoryStockStatus } from '@/lib/seller'
import { filterSellerInventoryItems, type SellerStockFilter } from '@/lib/seller-filters'

export default function AdminInventoryList() {
  const [rows, setRows] = useState<AdminInventoryItem[]>([])
  const [requests, setRequests] = useState<AdminStockRequest[]>([])
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [brand, setBrand] = useState('')
  const [stockFilter, setStockFilter] = useState<SellerStockFilter>('ALL')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [busyId, setBusyId] = useState<string | null>(null)
  const [busyRequestId, setBusyRequestId] = useState<string | null>(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const [inventory, pending] = await Promise.all([
        listAdminInventory(),
        listAdminStockRequests('PENDING'),
      ])
      setRows(inventory)
      setRequests(pending)
    } catch (err) {
      setError(adminOpsError(err))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  const filtered = useMemo(
    () =>
      filterSellerInventoryItems(rows, {
        query,
        category,
        brand,
        stockFilter,
      }),
    [brand, category, query, rows, stockFilter],
  )

  const setStock = async (item: AdminInventoryItem) => {
    const raw = window.prompt(`Tồn kho mới cho ${item.productName}`, String(item.stock))
    if (raw == null) return
    const stock = Number(raw)
    if (!Number.isFinite(stock) || stock < 0) {
      setError('Số lượng không hợp lệ')
      return
    }
    setBusyId(item.id)
    try {
      await updateAdminInventoryStock(item.id, Math.floor(stock))
      await load()
    } catch (err) {
      setError(adminOpsError(err))
    } finally {
      setBusyId(null)
    }
  }

  const reviewRequest = async (request: AdminStockRequest, action: 'approve' | 'reject') => {
    setBusyRequestId(request.id)
    setError('')
    try {
      if (action === 'approve') {
        await approveAdminStockRequest(request.id)
      } else {
        await rejectAdminStockRequest(request.id)
      }
      await load()
    } catch (err) {
      setError(adminOpsError(err))
    } finally {
      setBusyRequestId(null)
    }
  }

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-white p-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-header text-[18px] font-bold">Yêu cầu tồn kho chờ duyệt</h2>
            <p className="mt-1 text-[#667085]">
              Nhân viên gửi lệnh · duyệt thì tồn mới đổi · từ chối thì giữ nguyên
            </p>
          </div>
          <p className="text-[13px] text-[#667085]">{requests.length} yêu cầu</p>
        </div>
        {requests.length === 0 ? (
          <p className="mt-4 text-[13px] text-[#667085]">Không có yêu cầu chờ duyệt.</p>
        ) : (
          <ul className="mt-4 space-y-2">
            {requests.map((request) => {
              const stockChanged = request.currentStock !== request.stockBefore
              return (
                <li
                  key={request.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border px-3 py-2.5"
                >
                  <div>
                    <p className="font-medium">{request.productName}</p>
                    <p className="text-[12px] text-[#667085]">
                      {[request.colorName || request.color, request.storage].filter(Boolean).join(' · ')} · gửi bởi{' '}
                      {request.requestedByEmail}
                    </p>
                    <p className="mt-1 text-[13px] text-[#111827]">
                      Lúc gửi {request.stockBefore} → đề xuất {request.requestedStock} ({request.quantityDelta > 0 ? '+' : ''}
                      {request.quantityDelta})
                    </p>
                    <p className="text-[12px] text-[#667085]">
                      Tồn hiện tại {request.currentStock}
                      {stockChanged
                        ? ` · nếu duyệt sẽ thành ${request.appliedStock} để giữ hàng đã bán trong lúc chờ`
                        : ` · nếu duyệt sẽ thành ${request.appliedStock}`}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      disabled={busyRequestId === request.id}
                      onClick={() => void reviewRequest(request, 'approve')}
                      className="cursor-pointer rounded-lg bg-buy-link px-3 py-2 text-[13px] font-medium text-white disabled:opacity-40"
                    >
                      Duyệt
                    </button>
                    <button
                      type="button"
                      disabled={busyRequestId === request.id}
                      onClick={() => void reviewRequest(request, 'reject')}
                      className="cursor-pointer rounded-lg border px-3 py-2 text-[13px] hover:bg-[#F8FAFC] disabled:opacity-40"
                    >
                      Từ chối
                    </button>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </div>

      <div className="rounded-2xl bg-white p-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-header text-[18px] font-bold">Tồn kho toàn shop</h2>
            <p className="mt-1 text-[#667085]">
              1 kho chung (Cầu Giấy) · Admin sửa tồn trực tiếp · list theo từng biến thể
            </p>
          </div>
          <button
            type="button"
            onClick={() => void load()}
            className="cursor-pointer rounded-lg border px-3 py-2 text-[13px] hover:bg-[#F8FAFC]"
          >
            Làm mới
          </button>
        </div>

        <div className="mt-4">
          <SellerCatalogFilterBar
            query={query}
            onQueryChange={setQuery}
            category={category}
            onCategoryChange={(value) => {
              setCategory(value)
              setBrand('')
            }}
            brand={brand}
            onBrandChange={setBrand}
            stockFilter={stockFilter}
            onStockFilterChange={setStockFilter}
            placeholder='Tìm tên, SKU... vd: "iPhone 16" hoặc SKU'
            resultCount={filtered.length}
          />
        </div>

        {error ? <p className="mt-3 text-[13px] text-[#D92D20]">{error}</p> : null}
        {loading ? (
          <p className="mt-6 text-[#667085]">Đang tải...</p>
        ) : filtered.length === 0 ? (
          <p className="mt-6 text-[#667085]">Không có biến thể khớp bộ lọc.</p>
        ) : (
          <ul className="mt-4 max-h-[640px] space-y-2 overflow-y-auto">
            {filtered.map((item) => {
              const status = item.stockStatus || inventoryStockStatus(item.stock)
              const badge =
                status === 'OUT'
                  ? { label: 'Hết hàng', className: 'bg-[#FEE4E2] text-[#B42318]' }
                  : status === 'LOW'
                    ? { label: 'Sắp hết', className: 'bg-[#FEF0C7] text-[#B54708]' }
                    : { label: 'Còn hàng', className: 'bg-[#D1FADF] text-[#027A48]' }
              return (
                <li key={item.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border px-3 py-2.5">
                  <div>
                    <p className="font-medium">{item.productName}</p>
                    <p className="text-[12px] text-[#667085]">
                      {[item.colorName || item.color, item.storage].filter(Boolean).join(' · ')} ·{' '}
                      {categoryLabel(item.category as ProductCategory)}
                    </p>
                    <p className="font-mono text-[11px] text-[#98A2B3]">{item.sku}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className="font-medium">Tồn {item.stock}</p>
                      <p className="text-[12px] text-[#667085]">{formatAdminOpsPrice(item.unitPrice)}</p>
                      <span className={`mt-1 inline-flex rounded-full px-2 py-0.5 text-[11px] font-medium ${badge.className}`}>
                        {badge.label}
                      </span>
                    </div>
                    <button
                      type="button"
                      disabled={busyId === item.id}
                      onClick={() => void setStock(item)}
                      className="cursor-pointer rounded-lg bg-buy-link px-3 py-2 text-[13px] font-medium text-white"
                    >
                      Sửa tồn
                    </button>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </div>
  )
}
