'use client'

import { useCallback, useEffect, useState } from 'react'
import {
  formatSellerPrice,
  listSellerInventory,
  sellerErrorMessage,
  updateSellerVariantStock,
  type SellerInventoryItem,
} from '@/lib/seller'

export default function SellerInventoryList() {
  const [items, setItems] = useState<SellerInventoryItem[]>([])
  const [query, setQuery] = useState('')
  const [lowStockOnly, setLowStockOnly] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [busyId, setBusyId] = useState<string | null>(null)
  const [drafts, setDrafts] = useState<Record<string, string>>({})

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const data = await listSellerInventory({ q: query.trim() || undefined, lowStockOnly })
      setItems(data)
      setDrafts(Object.fromEntries(data.map((item) => [item.id, String(item.stock)])))
    } catch (err) {
      setError(sellerErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [lowStockOnly, query])

  useEffect(() => {
    void load()
  }, [load])

  const saveStock = async (item: SellerInventoryItem) => {
    const next = Number(drafts[item.id])
    if (!Number.isInteger(next) || next < 0) {
      setError('Số lượng tồn kho không hợp lệ')
      return
    }
    if (next === item.stock) return
    setBusyId(item.id)
    setError('')
    try {
      await updateSellerVariantStock(item.id, next)
      await load()
    } catch (err) {
      setError(sellerErrorMessage(err))
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div className="rounded-2xl bg-white p-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-header text-[18px] font-bold">Kho hàng</h2>
          <p className="mt-1 text-[#667085]">Tra cứu và cập nhật tồn theo biến thể (ROM / màu)</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Tìm tên, ROM, màu..."
            className="min-w-[220px] rounded-lg border border-[#E5E7EB] px-3 py-2 outline-none focus:border-buy-link"
          />
          <label className="flex items-center gap-2 rounded-lg border border-[#E5E7EB] px-3 py-2 text-[13px]">
            <input
              type="checkbox"
              checked={lowStockOnly}
              onChange={(event) => setLowStockOnly(event.target.checked)}
            />
            Sắp hết (&lt; 5)
          </label>
          <button
            type="button"
            onClick={() => void load()}
            className="cursor-pointer rounded-lg border border-[#E5E7EB] px-3 py-2 hover:bg-[#F2F4F7]"
          >
            Làm mới
          </button>
        </div>
      </div>

      {error ? <p className="mt-3 text-[13px] text-[#D92D20]">{error}</p> : null}

      {loading ? (
        <p className="mt-6 text-[#667085]">Đang tải kho...</p>
      ) : items.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-[#E5E7EB] px-4 py-10 text-center text-[#667085]">
          Không có biến thể nào khớp bộ lọc.
        </div>
      ) : (
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-left text-[13px]">
            <thead className="border-b border-[#E5E7EB] text-[#667085]">
              <tr>
                <th className="px-2 py-2 font-medium">Sản phẩm</th>
                <th className="px-2 py-2 font-medium">ROM</th>
                <th className="px-2 py-2 font-medium">Màu</th>
                <th className="px-2 py-2 font-medium">Giá</th>
                <th className="px-2 py-2 font-medium">Tồn</th>
                <th className="px-2 py-2 font-medium" />
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              {items.map((item) => (
                <tr key={item.id} className={item.lowStock ? 'bg-[#FEF3F2]' : undefined}>
                  <td className="px-2 py-3">
                    <p className="max-w-[280px] font-medium">{item.productName}</p>
                    <p className="text-[#667085]">{item.productSlug}</p>
                  </td>
                  <td className="px-2 py-3">{item.storage || '—'}</td>
                  <td className="px-2 py-3">
                    <span className="inline-flex items-center gap-2">
                      <span
                        className="inline-block size-3 rounded-full border border-[#D0D5DD]"
                        style={{ backgroundColor: item.color || '#E5E7EB' }}
                      />
                      {item.colorName || item.color || '—'}
                    </span>
                  </td>
                  <td className="px-2 py-3 text-[#D92D20]">{formatSellerPrice(item.unitPrice)}</td>
                  <td className="px-2 py-3">
                    <input
                      type="number"
                      min={0}
                      value={drafts[item.id] ?? String(item.stock)}
                      onChange={(event) =>
                        setDrafts((prev) => ({ ...prev, [item.id]: event.target.value }))
                      }
                      className="w-20 rounded-lg border border-[#E5E7EB] px-2 py-1.5 outline-none focus:border-buy-link"
                    />
                    {item.lowStock ? (
                      <span className="ml-2 text-[12px] text-[#D92D20]">Sắp hết</span>
                    ) : null}
                  </td>
                  <td className="px-2 py-3">
                    <button
                      type="button"
                      disabled={busyId === item.id}
                      onClick={() => void saveStock(item)}
                      className="cursor-pointer rounded-lg border border-[#E5E7EB] px-3 py-1.5 hover:bg-[#F2F4F7] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      {busyId === item.id ? 'Đang lưu...' : 'Cập nhật'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
