'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import MockQr from '@/components/order/MockQr'
import { paymentMethodLabel, type PaymentMethod } from '@/lib/payment'
import {
  createPosSale,
  formatSellerPrice,
  listSellerInventory,
  sellerErrorMessage,
  type SellerInventoryItem,
  type SellerOrder,
} from '@/lib/seller'

const STORES = ['TechStore Cầu Giấy', 'TechStore Đống Đa', 'TechStore Hai Bà Trưng'] as const

type CartLine = {
  variant: SellerInventoryItem
  quantity: number
}

export default function SellerPosPanel() {
  const [catalog, setCatalog] = useState<SellerInventoryItem[]>([])
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [cart, setCart] = useState<CartLine[]>([])
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('STORE_CASH')
  const [storeName, setStoreName] = useState<string>(STORES[0])
  const [customerTitle, setCustomerTitle] = useState<'anh' | 'chi'>('anh')
  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [receipt, setReceipt] = useState<SellerOrder | null>(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      setCatalog(await listSellerInventory({ q: query.trim() || undefined }))
    } catch (err) {
      setError(sellerErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [query])

  useEffect(() => {
    void load()
  }, [load])

  const total = useMemo(
    () => cart.reduce((sum, line) => sum + line.variant.unitPrice * line.quantity, 0),
    [cart],
  )

  const addToCart = (variant: SellerInventoryItem) => {
    if (variant.stock < 1) {
      setError(`Hết hàng: ${variant.productName}`)
      return
    }
    setError('')
    setReceipt(null)
    setCart((prev) => {
      const existing = prev.find((line) => line.variant.id === variant.id)
      if (existing) {
        if (existing.quantity >= variant.stock) {
          setError(`Chỉ còn ${variant.stock} sản phẩm trong kho`)
          return prev
        }
        return prev.map((line) =>
          line.variant.id === variant.id ? { ...line, quantity: line.quantity + 1 } : line,
        )
      }
      return [...prev, { variant, quantity: 1 }]
    })
  }

  const setQty = (variantId: string, quantity: number) => {
    setCart((prev) =>
      prev
        .map((line) => {
          if (line.variant.id !== variantId) return line
          const next = Math.max(1, Math.min(quantity, line.variant.stock))
          return { ...line, quantity: next }
        })
        .filter((line) => line.quantity > 0),
    )
  }

  const removeLine = (variantId: string) => {
    setCart((prev) => prev.filter((line) => line.variant.id !== variantId))
  }

  const checkout = async () => {
    if (cart.length === 0) {
      setError('Giỏ POS đang trống')
      return
    }
    setSubmitting(true)
    setError('')
    try {
      const order = await createPosSale({
        paymentMethod,
        customerTitle,
        customerName: customerName.trim() || undefined,
        customerPhone: customerPhone.trim() || undefined,
        storeName,
        items: cart.map((line) => ({ variantId: line.variant.id, quantity: line.quantity })),
      })
      setReceipt(order)
      setCart([])
      await load()
    } catch (err) {
      setError(sellerErrorMessage(err))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
      <section className="rounded-2xl bg-white p-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-header text-[18px] font-bold">POS · Bán tại quầy</h2>
            <p className="mt-1 text-[#667085]">Chọn biến thể còn hàng, thanh toán ngay, trừ tồn kho</p>
          </div>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Tìm SP / ROM / màu..."
            className="min-w-[220px] rounded-lg border border-[#E5E7EB] px-3 py-2 outline-none focus:border-buy-link"
          />
        </div>

        {error ? <p className="mt-3 text-[13px] text-[#D92D20]">{error}</p> : null}

        {loading ? (
          <p className="mt-6 text-[#667085]">Đang tải kho...</p>
        ) : catalog.length === 0 ? (
          <div className="mt-6 rounded-xl border border-dashed border-[#E5E7EB] px-4 py-10 text-center text-[#667085]">
            Không có biến thể khớp tìm kiếm.
          </div>
        ) : (
          <ul className="mt-4 max-h-[560px] space-y-2 overflow-y-auto">
            {catalog.map((item) => (
              <li
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5E7EB] px-3 py-2.5"
              >
                <div className="min-w-0">
                  <p className="line-clamp-1 font-medium">{item.productName}</p>
                  <p className="text-[12px] text-[#667085]">
                    {[item.storage, item.colorName || item.color].filter(Boolean).join(' · ')} · tồn{' '}
                    <span className={item.stock < 5 ? 'text-[#D92D20]' : undefined}>{item.stock}</span>
                  </p>
                  <p className="mt-0.5 text-[13px] text-[#D92D20]">{formatSellerPrice(item.unitPrice)}</p>
                </div>
                <button
                  type="button"
                  disabled={item.stock < 1}
                  onClick={() => addToCart(item)}
                  className="cursor-pointer rounded-lg bg-buy-link px-3 py-2 font-medium text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Thêm
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="rounded-2xl bg-white p-5">
        <h3 className="font-header text-[16px] font-bold">Giỏ quầy</h3>

        {cart.length === 0 ? (
          <p className="mt-4 text-[#667085]">Chưa có mặt hàng.</p>
        ) : (
          <ul className="mt-3 space-y-3">
            {cart.map((line) => (
              <li key={line.variant.id} className="rounded-xl border border-[#E5E7EB] p-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="line-clamp-2 font-medium">{line.variant.productName}</p>
                    <p className="text-[12px] text-[#667085]">
                      {[line.variant.storage, line.variant.colorName || line.variant.color]
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeLine(line.variant.id)}
                    className="cursor-pointer text-[12px] text-[#E12D39]"
                  >
                    Xóa
                  </button>
                </div>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <input
                    type="number"
                    min={1}
                    max={line.variant.stock}
                    value={line.quantity}
                    onChange={(event) => setQty(line.variant.id, Number(event.target.value) || 1)}
                    className="w-20 rounded-lg border border-[#E5E7EB] px-2 py-1.5 outline-none focus:border-buy-link"
                  />
                  <p className="font-medium">{formatSellerPrice(line.variant.unitPrice * line.quantity)}</p>
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-4 space-y-3 border-t border-[#E5E7EB] pt-4">
          <label className="block text-[13px] text-[#667085]">
            Siêu thị
            <select
              value={storeName}
              onChange={(event) => setStoreName(event.target.value)}
              className="mt-1 w-full rounded-lg border border-[#E5E7EB] px-3 py-2 outline-none focus:border-buy-link"
            >
              {STORES.map((store) => (
                <option key={store} value={store}>
                  {store}
                </option>
              ))}
            </select>
          </label>

          <div className="grid grid-cols-2 gap-2">
            <label className="block text-[13px] text-[#667085]">
              Danh xưng
              <select
                value={customerTitle}
                onChange={(event) => setCustomerTitle(event.target.value as 'anh' | 'chi')}
                className="mt-1 w-full rounded-lg border border-[#E5E7EB] px-3 py-2 outline-none focus:border-buy-link"
              >
                <option value="anh">Anh</option>
                <option value="chi">Chị</option>
              </select>
            </label>
            <label className="block text-[13px] text-[#667085]">
              SĐT (tuỳ chọn)
              <input
                value={customerPhone}
                onChange={(event) => setCustomerPhone(event.target.value)}
                placeholder="090..."
                className="mt-1 w-full rounded-lg border border-[#E5E7EB] px-3 py-2 outline-none focus:border-buy-link"
              />
            </label>
          </div>

          <label className="block text-[13px] text-[#667085]">
            Tên khách (tuỳ chọn)
            <input
              value={customerName}
              onChange={(event) => setCustomerName(event.target.value)}
              placeholder="Khách lẻ"
              className="mt-1 w-full rounded-lg border border-[#E5E7EB] px-3 py-2 outline-none focus:border-buy-link"
            />
          </label>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setPaymentMethod('STORE_CASH')}
              className={`rounded-xl border px-3 py-2 text-left ${
                paymentMethod === 'STORE_CASH' ? 'border-buy-link bg-buy-link-bg' : 'border-[#E5E7EB]'
              }`}
            >
              <p className="font-medium">Tiền mặt</p>
              <p className="text-[12px] text-[#667085]">Thu tại quầy</p>
            </button>
            <button
              type="button"
              onClick={() => setPaymentMethod('QR_TRANSFER')}
              className={`rounded-xl border px-3 py-2 text-left ${
                paymentMethod === 'QR_TRANSFER' ? 'border-buy-link bg-buy-link-bg' : 'border-[#E5E7EB]'
              }`}
            >
              <p className="font-medium">QR</p>
              <p className="text-[12px] text-[#667085]">Chuyển khoản</p>
            </button>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-[#667085]">Tổng thu</span>
            <span className="font-header text-[20px] font-bold text-[#D92D20]">{formatSellerPrice(total)}</span>
          </div>

          <button
            type="button"
            disabled={submitting || cart.length === 0}
            onClick={() => void checkout()}
            className="w-full cursor-pointer rounded-xl bg-buy-link py-3 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            {submitting ? 'Đang thanh toán...' : 'Thanh toán & hoàn tất'}
          </button>
        </div>

        {receipt ? (
          <div className="mt-4 rounded-xl border border-[#D1FADF] bg-[#F6FEF9] p-4">
            <p className="font-semibold text-[#027A48]">Đã bán · mã {receipt.code}</p>
            <p className="mt-1 text-[13px] text-[#667085]">
              {paymentMethodLabel(receipt.paymentMethod)} · {formatSellerPrice(receipt.total)}
            </p>
            <p className="mt-1 text-[13px] text-[#667085]">
              {receipt.customerTitle === 'chi' ? 'Chị' : 'Anh'} {receipt.customerName} · {receipt.customerPhone}
            </p>
            {receipt.paymentMethod === 'QR_TRANSFER' ? (
              <div className="mt-3 max-w-[180px]">
                <MockQr seed={receipt.code} label={`POS ${receipt.code}`} />
              </div>
            ) : null}
            <button
              type="button"
              onClick={() => setReceipt(null)}
              className="mt-3 cursor-pointer text-[13px] text-buy-link"
            >
              Đóng biên nhận
            </button>
          </div>
        ) : null}
      </section>
    </div>
  )
}
