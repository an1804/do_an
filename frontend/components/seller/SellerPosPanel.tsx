'use client'

import Image from 'next/image'
import { useCallback, useEffect, useMemo, useState } from 'react'
import SellerCatalogFilterBar from '@/components/seller/SellerCatalogFilterBar'
import { fetchOrderPayment, paymentMethodLabel, type OrderPaymentInfo, type PaymentMethod } from '@/lib/payment'
import { filterSellerInventoryItems, type SellerStockFilter } from '@/lib/seller-filters'
import {
  createPosSale,
  formatSellerPrice,
  inventoryStockStatus,
  listSellerInventory,
  sellerErrorMessage,
  type SellerInventoryItem,
  type SellerOrder,
} from '@/lib/seller'
import {
  calcGiftDiscount,
  listSellerGiftVouchersByPhone,
  type CustomerGiftVoucher,
} from '@/lib/gift-vouchers'
import {
  calcVoucherDiscount,
  isVoucherVisibleForTier,
  listSellerActiveVouchers,
  type Voucher,
} from '@/lib/vouchers'
import MembershipBadge from '@/components/membership/MembershipBadge'
import {
  lookupSellerMembershipByPhone,
  type MembershipProfile,
} from '@/lib/membership'

const STORES = ['TechStore Cầu Giấy', 'TechStore Đống Đa', 'TechStore Hai Bà Trưng'] as const

type CartLine = {
  variant: SellerInventoryItem
  quantity: number
}

function stockBadge(stock: number) {
  const status = inventoryStockStatus(stock)
  if (status === 'OUT') return { label: 'Hết', className: 'bg-[#FEE4E2] text-[#B42318]' }
  if (status === 'LOW') return { label: 'Sắp hết', className: 'bg-[#FEF0C7] text-[#B54708]' }
  return { label: 'Còn', className: 'bg-[#D1FADF] text-[#027A48]' }
}

export default function SellerPosPanel() {
  const [catalog, setCatalog] = useState<SellerInventoryItem[]>([])
  const [queryInput, setQueryInput] = useState('')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [brand, setBrand] = useState('')
  const [stockFilter, setStockFilter] = useState<SellerStockFilter>('ALL')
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
  const [receiptPayment, setReceiptPayment] = useState<OrderPaymentInfo | null>(null)

  useEffect(() => {
    if (!receipt || receipt.paymentMethod !== 'QR_TRANSFER' || receipt.paid || receipt.status === 'CANCELLED') {
      return
    }
    const timer = window.setInterval(() => {
      void fetchOrderPayment(receipt.code).then((pay) => {
        if (!pay) return
        setReceiptPayment(pay)
        if (pay.paid || pay.status === 'COMPLETED' || pay.status === 'CANCELLED') {
          setReceipt((current) =>
            current && current.code === pay.orderCode
              ? { ...current, paid: pay.paid, status: pay.status }
              : current,
          )
        }
      })
    }, 3000)
    return () => window.clearInterval(timer)
  }, [receipt])
  const [activeVouchers, setActiveVouchers] = useState<Voucher[]>([])
  const [giftVouchers, setGiftVouchers] = useState<CustomerGiftVoucher[]>([])
  const [appliedVoucherCode, setAppliedVoucherCode] = useState('')
  const [appliedGiftCode, setAppliedGiftCode] = useState('')
  const [voucherHint, setVoucherHint] = useState('')
  const [copiedCode, setCopiedCode] = useState('')
  const [membership, setMembership] = useState<MembershipProfile | null>(null)
  const [membershipHint, setMembershipHint] = useState('')
  const [showVipPopup, setShowVipPopup] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setQuery(queryInput.trim()), 250)
    return () => window.clearTimeout(timer)
  }, [queryInput])

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const [inventory, vouchers] = await Promise.all([listSellerInventory(), listSellerActiveVouchers()])
      setCatalog(inventory)
      setActiveVouchers(vouchers)
    } catch (err) {
      setError(sellerErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  useEffect(() => {
    const digits = customerPhone.replace(/\D/g, '')
    if (digits.length !== 10) {
      setGiftVouchers([])
      setMembership(null)
      setMembershipHint('')
      setShowVipPopup(false)
      return
    }
    let cancelled = false
    const timer = window.setTimeout(() => {
      void listSellerGiftVouchersByPhone(digits)
        .then((rows) => {
          if (!cancelled) setGiftVouchers(rows)
        })
        .catch(() => {
          if (!cancelled) setGiftVouchers([])
        })
      void lookupSellerMembershipByPhone(digits)
        .then((profile) => {
          if (cancelled) return
          setMembership(profile)
          setMembershipHint('')
          if (profile.vip) setShowVipPopup(true)
        })
        .catch(() => {
          if (cancelled) return
          setMembership(null)
          setMembershipHint('SĐT chưa gắn tài khoản thành viên.')
          setShowVipPopup(false)
        })
    }, 300)
    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [customerPhone])

  const filtered = useMemo(() => {
    const rows = filterSellerInventoryItems(catalog, { query, category, brand, stockFilter })
    return rows.sort((a, b) => {
      const rank = (stock: number) => (stock <= 0 ? 2 : stock <= 5 ? 1 : 0)
      const byStock = rank(a.stock) - rank(b.stock)
      if (byStock !== 0) return byStock
      return a.productName.localeCompare(b.productName, 'vi')
    })
  }, [brand, catalog, category, query, stockFilter])

  const subtotal = useMemo(
    () => cart.reduce((sum, line) => sum + line.variant.unitPrice * line.quantity, 0),
    [cart],
  )

  const visibleVouchers = useMemo(() => {
    if (!membership) return activeVouchers
    return activeVouchers.filter((v) => isVoucherVisibleForTier(v, membership.tierCode))
  }, [activeVouchers, membership])

  const appliedVoucher = useMemo(
    () => visibleVouchers.find((item) => item.code === appliedVoucherCode) || null,
    [visibleVouchers, appliedVoucherCode],
  )

  useEffect(() => {
    if (!appliedVoucherCode) return
    if (!visibleVouchers.some((v) => v.code === appliedVoucherCode)) {
      setAppliedVoucherCode('')
      setVoucherHint('Mã không áp dụng cho hạng khách hiện tại.')
    }
  }, [appliedVoucherCode, visibleVouchers])

  const appliedGift = useMemo(
    () => giftVouchers.find((item) => item.code === appliedGiftCode) || null,
    [giftVouchers, appliedGiftCode],
  )

  const giftEligibleSubtotal = useMemo(() => {
    if (!appliedGift) return 0
    const cat = appliedGift.redeemCategorySlug.toLowerCase()
    return cart.reduce((sum, line) => {
      if ((line.variant.category || '').toLowerCase() !== cat) return sum
      return sum + line.variant.unitPrice * line.quantity
    }, 0)
  }, [appliedGift, cart])

  const voucherPreview = useMemo(() => {
    if (appliedGift) return calcGiftDiscount(appliedGift, giftEligibleSubtotal)
    if (!appliedVoucher) return null
    return calcVoucherDiscount(appliedVoucher, subtotal)
  }, [appliedGift, appliedVoucher, giftEligibleSubtotal, subtotal])

  const voucherOff = voucherPreview && 'discount' in voucherPreview ? voucherPreview.discount : 0
  const activeDiscountCode = appliedGiftCode || appliedVoucherCode
  const total = Math.max(0, subtotal - voucherOff)

  const addToCart = (variant: SellerInventoryItem) => {
    if (variant.stock < 1) {
      setError(`Hết hàng: ${variant.productName}`)
      return
    }
    setError('')
    setReceipt(null)
    setReceiptPayment(null)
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

  const applyVoucher = (code: string) => {
    const voucher = visibleVouchers.find((item) => item.code === code)
    if (!voucher) {
      setVoucherHint('Mã không còn hiệu lực')
      return
    }
    const result = calcVoucherDiscount(voucher, subtotal)
    if ('error' in result) {
      setVoucherHint(result.error)
      setAppliedVoucherCode('')
      return
    }
    setAppliedGiftCode('')
    setAppliedVoucherCode(voucher.code)
    setVoucherHint('')
  }

  const applyGift = (code: string) => {
    const gift = giftVouchers.find((item) => item.code === code)
    if (!gift) {
      setVoucherHint('Phiếu không còn hiệu lực')
      return
    }
    const cat = gift.redeemCategorySlug.toLowerCase()
    const eligible = cart.reduce((sum, line) => {
      if ((line.variant.category || '').toLowerCase() !== cat) return sum
      return sum + line.variant.unitPrice * line.quantity
    }, 0)
    const result = calcGiftDiscount(gift, eligible)
    if ('error' in result) {
      setVoucherHint(result.error)
      setAppliedGiftCode('')
      return
    }
    setAppliedVoucherCode('')
    setAppliedGiftCode(gift.code)
    setVoucherHint('')
  }

  const copyVoucher = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code)
      setCopiedCode(code)
      window.setTimeout(() => setCopiedCode(''), 1200)
    } catch {
      setVoucherHint('Không copy được mã')
    }
  }

  const checkout = async () => {
    if (cart.length === 0) {
      setError('Giỏ POS đang trống')
      return
    }
    if (activeDiscountCode && voucherPreview && 'error' in voucherPreview) {
      setError(voucherPreview.error)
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
        voucherCode: activeDiscountCode || undefined,
        items: cart.map((line) => ({ variantId: line.variant.id, quantity: line.quantity })),
      })
      setReceipt(order)
      if (order.paymentMethod === 'QR_TRANSFER') {
        const pay = await fetchOrderPayment(order.code)
        setReceiptPayment(pay)
      } else {
        setReceiptPayment(null)
      }
      setCart([])
      setAppliedVoucherCode('')
      setAppliedGiftCode('')
      setVoucherHint('')
      await load()
    } catch (err) {
      setError(sellerErrorMessage(err))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-4 lg:grid-cols-[1.25fr_0.75fr]">
      <section className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-header text-[18px] font-bold">POS · Bán tại quầy</h2>
            <p className="mt-1 text-[#667085]">Lọc nhanh như kho · chọn biến thể còn hàng · trừ tồn ngay</p>
          </div>
          <button
            type="button"
            onClick={() => void load()}
            className="cursor-pointer rounded-lg border border-[#E5E7EB] px-3 py-2 hover:bg-[#F8FAFC]"
          >
            Làm mới
          </button>
        </div>

        <div className="mt-4">
          <SellerCatalogFilterBar
            query={queryInput}
            onQueryChange={setQueryInput}
            category={category}
            onCategoryChange={(value) => {
              setCategory(value)
              setBrand('')
            }}
            brand={brand}
            onBrandChange={setBrand}
            stockFilter={stockFilter}
            onStockFilterChange={setStockFilter}
            placeholder='Tìm tên / SKU / màu / ROM... vd: "iPhone 16" hoặc "256"'
            resultCount={loading ? undefined : filtered.length}
          />
        </div>

        {error ? <p className="mt-3 text-[13px] text-[#D92D20]">{error}</p> : null}

        {loading ? (
          <p className="mt-6 text-[#667085]">Đang tải kho...</p>
        ) : filtered.length === 0 ? (
          <div className="mt-6 rounded-xl border border-dashed border-[#E5E7EB] px-4 py-10 text-center text-[#667085]">
            Không có biến thể khớp bộ lọc.
          </div>
        ) : (
          <ul className="mt-4 max-h-[560px] space-y-2 overflow-y-auto">
            {filtered.map((item) => {
              const badge = stockBadge(item.stock)
              return (
                <li
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5E7EB] px-3 py-2.5"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <div className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-[#F2F4F7]">
                      {item.productImage ? (
                        <Image
                          src={item.productImage}
                          alt=""
                          width={48}
                          height={48}
                          className="size-12 object-contain"
                          unoptimized
                        />
                      ) : null}
                    </div>
                    <div className="min-w-0">
                      <p className="line-clamp-1 font-medium">{item.productName}</p>
                      <p className="text-[12px] text-[#667085]">
                        {[item.colorName || item.color, item.storage].filter(Boolean).join(' · ')} · tồn {item.stock}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-[#98A2B3]">{item.sku || `ID ${item.id}`}</p>
                      <p className="mt-0.5 text-[13px] text-[#D92D20]">{formatSellerPrice(item.unitPrice)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${badge.className}`}>
                      {badge.label}
                    </span>
                    <button
                      type="button"
                      disabled={item.stock < 1}
                      onClick={() => addToCart(item)}
                      className="cursor-pointer rounded-lg bg-buy-link px-3 py-2 font-medium text-white disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Thêm
                    </button>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </section>

      <section className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm">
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

          {membership ? (
            <button
              type="button"
              onClick={() => setShowVipPopup(true)}
              className="inline-flex cursor-pointer items-center gap-2"
            >
              <MembershipBadge
                tierCode={membership.tierCode}
                tierLabel={membership.tierLabel}
                badge={membership.badge}
                vip={membership.vip}
              />
              <span className="text-[11px] text-[#667085]">×{membership.earnMultiplier}</span>
            </button>
          ) : membershipHint ? (
            <p className="text-[12px] text-[#667085]">{membershipHint}</p>
          ) : null}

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

          <div className="rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[13px] font-semibold text-[#344054]">Voucher / phiếu quà</p>
              {activeDiscountCode ? (
                <button
                  type="button"
                  onClick={() => {
                    setAppliedVoucherCode('')
                    setAppliedGiftCode('')
                    setVoucherHint('')
                  }}
                  className="cursor-pointer text-[12px] text-[#E12D39]"
                >
                  Bỏ mã
                </button>
              ) : null}
            </div>

            {giftVouchers.length > 0 ? (
              <div className="mt-2">
                <p className="text-[12px] font-medium text-[#027A48]">Phiếu theo SĐT</p>
                <ul className="mt-1 max-h-32 space-y-2 overflow-y-auto">
                  {giftVouchers.map((gift) => {
                    const selected = appliedGiftCode === gift.code
                    return (
                      <li
                        key={gift.id}
                        className={`rounded-lg border px-2.5 py-2 ${
                          selected ? 'border-[#027A48] bg-white' : 'border-[#E5E7EB] bg-white'
                        }`}
                      >
                        <p className="font-mono text-[13px] font-semibold text-[#027A48]">{gift.code}</p>
                        <p className="mt-0.5 text-[12px] leading-snug text-[#667085]">{gift.summaryLabel}</p>
                        <button
                          type="button"
                          onClick={() => applyGift(gift.code)}
                          className="mt-2 cursor-pointer rounded-md bg-[#027A48] px-2.5 py-1 text-[12px] font-medium text-white"
                        >
                          Áp phiếu
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ) : customerPhone.replace(/\D/g, '').length === 10 ? (
              <p className="mt-2 text-[12px] text-[#667085]">SĐT này chưa có phiếu quà khả dụng.</p>
            ) : (
              <p className="mt-2 text-[12px] text-[#667085]">Nhập SĐT 10 số để tìm phiếu quà.</p>
            )}

            {visibleVouchers.length === 0 ? (
              <p className="mt-3 text-[12px] text-[#667085]">
                {membership
                  ? 'Không có voucher chung phù hợp hạng khách.'
                  : 'Không có voucher chung đang chạy.'}
              </p>
            ) : (
              <ul className="mt-3 max-h-40 space-y-2 overflow-y-auto border-t border-[#E5E7EB] pt-3">
                {visibleVouchers.map((voucher) => {
                  const selected = appliedVoucherCode === voucher.code
                  return (
                    <li
                      key={voucher.id}
                      className={`rounded-lg border px-2.5 py-2 ${
                        selected ? 'border-buy-link bg-white' : 'border-[#E5E7EB] bg-white'
                      }`}
                    >
                      <p className="font-mono text-[13px] font-semibold text-buy-link">{voucher.code}</p>
                      <p className="mt-0.5 text-[12px] leading-snug text-[#667085]">{voucher.summaryLabel}</p>
                      <p className="mt-0.5 text-[12px] font-medium text-[#344054]">
                        Còn lại {voucher.remainingQuantity}/{voucher.totalQuantity}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          onClick={() => applyVoucher(voucher.code)}
                          className="cursor-pointer rounded-md bg-buy-link px-2.5 py-1 text-[12px] font-medium text-white"
                        >
                          Áp dụng ngay
                        </button>
                        <button
                          type="button"
                          onClick={() => void copyVoucher(voucher.code)}
                          className="cursor-pointer rounded-md border border-[#E5E7EB] px-2.5 py-1 text-[12px] hover:bg-[#F8FAFC]"
                        >
                          {copiedCode === voucher.code ? 'Đã copy' : 'Copy'}
                        </button>
                      </div>
                    </li>
                  )
                })}
              </ul>
            )}
            {voucherHint ? <p className="mt-2 text-[12px] text-[#D92D20]">{voucherHint}</p> : null}
          </div>

          <div className="space-y-1 text-[13px]">
            <div className="flex items-center justify-between text-[#667085]">
              <span>Tạm tính</span>
              <span>{formatSellerPrice(subtotal)}</span>
            </div>
            {voucherOff > 0 ? (
              <div className="flex items-center justify-between text-[#D92D20]">
                <span>Mã {activeDiscountCode}</span>
                <span>−{formatSellerPrice(voucherOff)}</span>
              </div>
            ) : null}
            <div className="flex items-center justify-between pt-1">
              <span className="text-[#667085]">Tổng thu</span>
              <span className="font-header text-[20px] font-bold text-[#D92D20]">{formatSellerPrice(total)}</span>
            </div>
          </div>

          <button
            type="button"
            disabled={submitting || cart.length === 0}
            onClick={() => void checkout()}
            className="w-full cursor-pointer rounded-xl bg-buy-link py-3 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            {submitting ? 'Đang thanh toán...' : paymentMethod === 'QR_TRANSFER' ? 'Tạo đơn QR' : 'Thanh toán & hoàn tất'}
          </button>
        </div>

        {receipt ? (
          <div className="mt-4 rounded-xl border border-[#D1FADF] bg-[#F6FEF9] p-4">
            <p className="font-semibold text-[#027A48]">
              {receipt.paymentMethod === 'QR_TRANSFER' && !receipt.paid && receipt.status !== 'COMPLETED'
                ? receipt.status === 'CANCELLED'
                  ? `QR hết hạn · mã ${receipt.code}`
                  : `Chờ thanh toán QR · mã ${receipt.code}`
                : `Đã bán · mã ${receipt.code}`}
            </p>
            <p className="mt-1 text-[13px] text-[#667085]">
              {paymentMethodLabel(receipt.paymentMethod)} · {formatSellerPrice(receipt.total)}
              {receipt.voucherDiscount > 0
                ? ` · đã trừ ${formatSellerPrice(receipt.voucherDiscount)}${receipt.voucherCode ? ` (${receipt.voucherCode})` : ''}`
                : ''}
            </p>
            <p className="mt-1 text-[13px] text-[#667085]">
              {receipt.customerTitle === 'chi' ? 'Chị' : 'Anh'} {receipt.customerName}
              {receipt.customerPhone ? ` · ${receipt.customerPhone}` : ''}
            </p>
            {receipt.paymentMethod === 'QR_TRANSFER' ? (
              <div className="mt-3 max-w-[180px]">
                {receiptPayment?.qrImageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={receiptPayment.qrImageUrl}
                    alt={`QR POS ${receipt.code}`}
                    className="w-full rounded-lg border border-[#E5E7EB] bg-white p-1"
                  />
                ) : (
                  <p className="text-[12px] text-[#667085]">
                    {receipt.paid || receipt.status === 'COMPLETED'
                      ? `Đã thanh toán QR SePay · mã ${receipt.code}`
                      : `Đang chờ SePay xác nhận · mã ${receipt.code}`}
                  </p>
                )}
              </div>
            ) : null}
            <button
              type="button"
              onClick={() => {
                setReceipt(null)
                setReceiptPayment(null)
              }}
              className="mt-3 cursor-pointer text-[13px] text-buy-link"
            >
              Đóng biên nhận
            </button>
          </div>
        ) : null}
      </section>

      {showVipPopup && membership ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-lg">
            <p className="text-[12px] font-semibold uppercase tracking-wide text-[#667085]">
              {membership.vip ? 'Khách VIP' : 'Thành viên'}
            </p>
            <p className="mt-2 font-header text-[18px] font-bold text-[#111827]">
              {membership.fullName || 'Khách thành viên'}
            </p>
            <p className="mt-1 text-[13px] text-[#667085]">{membership.phone}</p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <MembershipBadge
                tierCode={membership.tierCode}
                tierLabel={membership.tierLabel}
                badge={membership.badge}
                vip={membership.vip}
                size="md"
              />
              <span className="text-[13px] text-[#344054]">Tích điểm ×{membership.earnMultiplier}</span>
            </div>
            <p className="mt-3 text-[13px] text-[#667085]">
              Tổng chi tiêu hoàn tất: {formatSellerPrice(membership.lifetimeSpent)}
            </p>
            <button
              type="button"
              onClick={() => setShowVipPopup(false)}
              className="mt-5 w-full cursor-pointer rounded-xl bg-buy-link py-2.5 text-[13px] font-semibold text-white"
            >
              Đã hiểu
            </button>
          </div>
        </div>
      ) : null}
    </div>
  )
}
