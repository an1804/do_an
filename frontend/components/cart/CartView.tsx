'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'
import CartVariantModal from '@/components/cart/CartVariantModal'
import ProductImage from '@/components/product/ProductImage'
import { useAuth } from '@/contexts/AuthContext'
import { useCart } from '@/contexts/CartContext'
import { formatCartPrice, type CartItem } from '@/lib/cart'
import {
  giftCampaignMatchesBrand,
  giftCampaignProductLabel,
  listPublicActiveGiftCampaigns,
  type GiftCampaign,
} from '@/lib/gift-vouchers'
import { productBrand, type ProductCategory } from '@/lib/products'
import { getCustomerLoyalty, type CustomerLoyalty } from '@/lib/loyalty'
import { createOrder, orderErrorMessage, rememberOrderPhone } from '@/lib/orders'
import { readPendingPayment, savePendingPayment } from '@/lib/pending-payment'
import { defaultPaymentForDelivery, type PaymentMethod } from '@/lib/payment'
import {
  calcVoucherDiscount,
  isVoucherVisibleForTier,
  listPublicActiveVouchers,
  type Voucher,
} from '@/lib/vouchers'

const SHOP_CITY = 'Hà Nội'
const SHIPPING_CITIES = [
  'Hà Nội',
  'Hải Phòng',
  'Quảng Ninh',
  'Bắc Ninh',
  'Hưng Yên',
  'Đà Nẵng',
  'Khác',
] as const
const HANOI_STORES = [
  'Siêu thị Cầu Giấy, Hà Nội',
  'Siêu thị Đống Đa, Hà Nội',
  'Siêu thị Hai Bà Trưng, Hà Nội',
  'Siêu thị Hà Đông, Hà Nội',
] as const

type ShippingInfo = {
  title: 'anh' | 'chi'
  name: string
  phone: string
  city: string
  district: string
  detail: string
  label: string
}

type AppliedVoucher = {
  code: string
  label: string
  discount: number
}

function CircleCheck({ checked }: { checked: boolean }) {
  return (
    <span
      className={`inline-flex size-5 shrink-0 items-center justify-center overflow-hidden rounded-full border transition-colors ${
        checked ? 'border-buy-link bg-buy-link text-white' : 'border-[#D0D5DD] bg-white text-transparent'
      }`}
    >
      <svg viewBox="0 0 12 12" className="size-3" fill="none" aria-hidden>
        <path d="M2.5 6.2 4.8 8.5 9.5 3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  )
}

function RadioDot({ checked }: { checked: boolean }) {
  return (
    <span
      className={`flex size-5 items-center justify-center rounded-full border ${
        checked ? 'border-buy-link bg-buy-link-bg' : 'border-slate-300'
      }`}
    >
      <span className={`size-2 rounded-full bg-buy-link ${checked ? 'opacity-100' : 'opacity-0'}`} />
    </span>
  )
}

export default function CartView() {
  const router = useRouter()
  const { user, openAuthPrompt } = useAuth()
  const isCustomer = user?.role === 'CUSTOMER'
  const { items, selectedKeys, setQty, toggleSelect, toggleSelectAll, removeSelected, clear, updateVariant } = useCart()
  const [delivery, setDelivery] = useState<'ship' | 'store'>('ship')
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('QR_TRANSFER')
  const [giftCampaigns, setGiftCampaigns] = useState<GiftCampaign[]>([])
  const [usePoints, setUsePoints] = useState(false)
  const [loyalty, setLoyalty] = useState<CustomerLoyalty | null>(null)
  const [shippingOpen, setShippingOpen] = useState(false)
  const [voucherOpen, setVoucherOpen] = useState(false)
  const [variantItem, setVariantItem] = useState<CartItem | null>(null)
  const [voucherInput, setVoucherInput] = useState('')
  const [voucherError, setVoucherError] = useState('')
  const [activeVouchers, setActiveVouchers] = useState<Voucher[]>([])
  const [appliedVoucher, setAppliedVoucher] = useState<AppliedVoucher | null>(null)
  const [shippingInfo, setShippingInfo] = useState<ShippingInfo | null>(null)
  const [shipTitle, setShipTitle] = useState<'anh' | 'chi'>('anh')
  const [shipName, setShipName] = useState('')
  const [shipPhone, setShipPhone] = useState('')
  const [shipCity, setShipCity] = useState<string>(SHOP_CITY)
  const [shipDistrict, setShipDistrict] = useState('')
  const [shipDetail, setShipDetail] = useState('')
  const [shipError, setShipError] = useState('')
  const [placing, setPlacing] = useState(false)
  const [placeError, setPlaceError] = useState('')

  const selected = items.filter((item) => selectedKeys.includes(item.key))
  const subtotal = selected.reduce((sum, item) => sum + item.price * item.qty, 0)
  const voucherOff = appliedVoucher?.discount ?? 0
  const availablePointsVnd = loyalty?.redeemableVnd ?? 0
  const pointsOff = usePoints ? Math.min(availablePointsVnd, Math.max(0, subtotal - voucherOff)) : 0
  // Align preview with whole points (same as backend)
  const redeemUnit = loyalty?.redeemVndPerPoint || 1
  const alignedPointsOff =
    usePoints && redeemUnit > 0 ? Math.floor(pointsOff / redeemUnit) * redeemUnit : 0
  const total = Math.max(0, subtotal - voucherOff - alignedPointsOff)
  const allSelected = items.length > 0 && selectedKeys.length === items.length

  useEffect(() => {
    if (!shippingOpen && !voucherOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      if (shippingOpen) setShippingOpen(false)
      if (voucherOpen) setVoucherOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [shippingOpen, voucherOpen])

  useEffect(() => {
    let cancelled = false
    void listPublicActiveGiftCampaigns()
      .then((rows) => {
        if (!cancelled) setGiftCampaigns(rows)
      })
      .catch(() => {
        if (!cancelled) setGiftCampaigns([])
      })
    return () => {
      cancelled = true
    }
  }, [])

  const giftsForItem = (item: { category?: string; name: string; slug: string; productId: string }) => {
    if (!item.category) return [] as GiftCampaign[]
    const brand = productBrand({
      id: item.productId,
      slug: item.slug,
      name: item.name,
      category: item.category as ProductCategory,
      price: 0,
      image: '',
      shortDescription: '',
      specs: [],
    })
    return giftCampaigns.filter(
      (campaign) =>
        campaign.triggerCategorySlug.toLowerCase() === item.category!.toLowerCase() &&
        giftCampaignMatchesBrand(campaign, brand),
    )
  }

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        if (user?.role === 'CUSTOMER') {
          try {
            const data = await getCustomerLoyalty()
            if (!cancelled) setLoyalty(data)
          } catch {
            if (!cancelled) {
              setLoyalty(null)
              setUsePoints(false)
            }
          }
        } else {
          setLoyalty(null)
          setUsePoints(false)
        }

        if (user?.role !== 'CUSTOMER') {
          if (!cancelled) {
            setActiveVouchers([])
            setAppliedVoucher(null)
          }
          return
        }

        const rows = await listPublicActiveVouchers()
        if (cancelled) return
        // Backend đã lọc theo JWT; lọc thêm theo hạng loyalty nếu đã có
        setActiveVouchers(rows)
      } catch {
        if (!cancelled) setActiveVouchers([])
      }
    })()
    return () => {
      cancelled = true
    }
  }, [user?.role])

  const visibleVouchers = useMemo(() => {
    const tier = loyalty?.membershipTierCode || (user?.role === 'CUSTOMER' ? undefined : 'STANDARD')
    if (!tier) return activeVouchers
    return activeVouchers.filter((v) => isVoucherVisibleForTier(v, tier))
  }, [activeVouchers, loyalty?.membershipTierCode, user?.role])

  useEffect(() => {
    if (!appliedVoucher) return
    const stillOk = visibleVouchers.some((v) => v.code === appliedVoucher.code)
    if (!stillOk) setAppliedVoucher(null)
  }, [appliedVoucher, visibleVouchers])

  const openVoucherForm = () => {
    if (!isCustomer) {
      openAuthPrompt()
      return
    }
    setVoucherInput(appliedVoucher?.code || '')
    setVoucherError('')
    setVoucherOpen(true)
  }

  const applyVoucher = (code: string) => {
    const normalized = code.trim().toUpperCase()
    const voucher = visibleVouchers.find((item) => item.code === normalized)
    if (!voucher) {
      setVoucherError('Mã giảm không hợp lệ')
      return
    }
    const result = calcVoucherDiscount(voucher, subtotal)
    if ('error' in result) {
      setVoucherError(result.error)
      return
    }
    setAppliedVoucher({ code: result.code, label: result.label, discount: result.discount })
    setVoucherOpen(false)
  }

  const openShippingForm = () => {
    setShipTitle(shippingInfo?.title || 'anh')
    setShipName(shippingInfo?.name || '')
    setShipPhone(shippingInfo?.phone || '')
    setShipCity(shippingInfo?.city || SHOP_CITY)
    setShipDistrict(shippingInfo?.district || '')
    setShipDetail(
      delivery === 'store'
        ? HANOI_STORES.find((store) => store === shippingInfo?.detail) || HANOI_STORES[0]
        : shippingInfo?.detail || '',
    )
    setShipError('')
    setShippingOpen(true)
  }

  const saveShippingInfo = () => {
    const name = shipName.trim()
    const phone = shipPhone.trim()
    if (!name || !phone) {
      setShipError('Vui lòng nhập họ tên và số điện thoại')
      return
    }
    if (!/^0\d{9}$/.test(phone)) {
      setShipError('Số điện thoại không hợp lệ (10 số, bắt đầu bằng 0)')
      return
    }
    if (delivery === 'store') {
      const store = shipDetail.trim() || HANOI_STORES[0]
      setShippingInfo({
        title: shipTitle,
        name,
        phone,
        city: SHOP_CITY,
        district: 'Siêu thị',
        detail: store,
        label: store,
      })
      setShippingOpen(false)
      return
    }
    const district = shipDistrict.trim()
    const detail = shipDetail.trim()
    if (!district || !detail) {
      setShipError('Vui lòng nhập đủ quận/huyện và địa chỉ nhận hàng')
      return
    }
    setShippingInfo({
      title: shipTitle,
      name,
      phone,
      city: shipCity,
      district,
      detail,
      label: `${detail}, ${district}, ${shipCity}`,
    })
    setShippingOpen(false)
  }

  const shipHonorific = (info: ShippingInfo) => (info.title === 'anh' ? 'Anh' : 'Chị')

  const placeOrder = async () => {
    if (selected.length === 0 || placing) return
    if (!shippingInfo) {
      setPlaceError('Vui lòng cung cấp thông tin nhận hàng trước khi đặt mua')
      openShippingForm()
      return
    }
    const pendingQr = readPendingPayment()
    if (pendingQr) {
      setPlaceError(
        `Bạn còn đơn ${pendingQr.code} chưa thanh toán QR. Hãy thanh toán xong (hoặc chờ hết hạn) trước khi đặt đơn mới.`,
      )
      return
    }
    setPlacing(true)
    setPlaceError('')
    try {
      const order = await createOrder({
        deliveryType: delivery === 'ship' ? 'SHIP' : 'STORE',
        paymentMethod: delivery === 'ship' ? 'QR_TRANSFER' : paymentMethod,
        customerTitle: shippingInfo.title,
        customerName: shippingInfo.name,
        customerPhone: shippingInfo.phone,
        city: shippingInfo.city,
        district: shippingInfo.district,
        address: shippingInfo.detail,
        voucherCode: appliedVoucher?.code,
        usePoints: Boolean(
          usePoints &&
            isCustomer &&
            user?.phone &&
            shippingInfo.phone.replace(/\D/g, '') === user.phone.replace(/\D/g, ''),
        ),
        items: selected.map((item) => ({
          productId: item.productId,
          storage: item.storage,
          color: item.color,
          colorName: item.colorName,
          quantity: item.qty,
          unitPrice: item.price,
        })),
      })
      removeSelected()
      rememberOrderPhone(order.code, order.customerPhone || shippingInfo.phone)
      const method = String(order.paymentMethod || '').toUpperCase()
      if (method === 'QR_TRANSFER') {
        savePendingPayment({ code: order.code, amount: order.total })
      }
      router.push(`/orders/${order.code}`)
    } catch (error) {
      setPlaceError(orderErrorMessage(error))
    } finally {
      setPlacing(false)
    }
  }

  return (
    <main className="relative mx-auto min-h-screen w-full max-w-[1200px] py-5 text-[14px] text-[#252A31]">
      <Link href="/" className="flex w-full cursor-pointer items-center py-4 font-header text-[24px] font-semibold text-[#111827]">
        <svg className="mr-2 h-6 w-6 shrink-0 rotate-180" viewBox="0 0 40 40" fill="none" aria-hidden>
          <path d="M15 11.67 22.74 19.41a.83.83 0 0 1 0 1.18L15 28.33" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
        Giỏ hàng
      </Link>

      {items.length === 0 ? (
        <div className="flex flex-col items-center rounded-2xl bg-white px-6 py-12 text-center">
          <img
            src="/cart-empty.png"
            alt=""
            width={280}
            height={227}
            className="h-auto w-[220px] object-contain md:w-[280px]"
          />
          <h2 className="mt-6 font-header text-[24px] font-bold text-[#252A31]">Giỏ hàng trống</h2>
          <p className="mt-2 text-[#667085]">Không có sản phẩm nào trong giỏ hàng</p>
          <Link href="/" className="mt-6 inline-flex h-11 items-center rounded-lg bg-buy-link px-6 font-medium text-white">
            Về trang chủ
          </Link>
          <p className="mt-8 max-w-md text-[13px] text-[#667085]">
            Khi cần trợ giúp vui lòng gọi <span className="font-medium text-[#252A31]">1800 0000</span> (7:30 - 22:00)
          </p>
        </div>
      ) : (
        <div className="flex flex-col items-start justify-between gap-4 lg:flex-row">
          <div className="mb-4 flex w-full max-w-[848px] flex-col gap-4 lg:mr-4 lg:w-[calc(100%-432px)]">
            <div className="flex flex-col gap-4 overflow-hidden rounded-2xl bg-white p-4">
              <div className="font-header text-[18px] font-bold leading-[22px]">Danh sách sản phẩm</div>
              <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-4">
                <button type="button" onClick={toggleSelectAll} className="inline-flex cursor-pointer items-center gap-2">
                  <CircleCheck checked={allSelected} />
                  Chọn tất cả
                </button>
                <p>
                  Đã chọn: <span className="font-bold">{selected.length} sản phẩm</span>
                </p>
              </div>

              {items.map((item) => (
                <div key={item.key} className="flex flex-col gap-4">
                  <div className="flex items-start gap-3">
                    <button type="button" onClick={() => toggleSelect(item.key)} className="mt-1 cursor-pointer">
                      <CircleCheck checked={selectedKeys.includes(item.key)} />
                    </button>
                    <div className="flex w-20 flex-col gap-4">
                      <Link href={`/products/${item.slug}`} className="relative size-20 overflow-hidden">
                        <ProductImage src={item.image} alt="" width={80} height={80} className="size-20 object-contain" />
                      </Link>
                      <div className="flex items-center justify-between rounded-lg bg-[#F2F4F7]">
                        <button
                          type="button"
                          onClick={() => setQty(item.key, item.qty - 1)}
                          className="flex size-[30px] cursor-pointer items-center justify-center rounded-full text-[18px] leading-none"
                        >
                          −
                        </button>
                        <input
                          inputMode="numeric"
                          value={item.qty}
                          onChange={(event) => {
                            const next = Number(event.target.value.replace(/\D/g, ''))
                            if (next) setQty(item.key, next)
                          }}
                          className="size-[26px] bg-white text-center outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setQty(item.key, item.qty + 1)}
                          className="flex size-[30px] cursor-pointer items-center justify-center rounded-full text-[18px] leading-none"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col gap-3">
                      <Link href={`/products/${item.slug}`} className="line-clamp-1 cursor-pointer">
                        {item.name}
                      </Link>
                      {[item.storage, item.colorName].filter(Boolean).length > 0 ? (
                        <div>
                          <button
                            type="button"
                            onClick={() => setVariantItem(item)}
                            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#F2F4F7] px-2 py-1 text-[#667085]"
                          >
                            <span className="line-clamp-1 max-w-[154px]">
                              {[item.storage, item.colorName].filter(Boolean).join('/')}
                            </span>
                            <svg className="size-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden>
                              <path
                                d="M6 3.25 10.75 8 6 12.75"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </button>
                        </div>
                      ) : null}
                      <p className="font-header text-[16px] font-bold leading-6 text-[#D92D20]">{formatCartPrice(item.price)}</p>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center rounded-t-lg bg-buy-link-bg px-2 py-1 text-[12px] md:text-[14px]">
                      <p className="font-medium">Dịch vụ đi kèm</p>
                    </div>
                    <div className="rounded-b-lg border border-[#E5E7EB] p-2 text-[12px] text-[#667085]">
                      <p className="font-medium">Gói tiêu chuẩn</p>
                    </div>
                  </div>

                  {giftsForItem(item).length > 0 ? (
                    <div className="relative mb-4 mt-2 flex w-full flex-col rounded-[12px] border border-[#E5E7EB] bg-white">
                      <div className="absolute -top-3 left-2 flex w-fit items-center gap-1 rounded-full border border-[#E5E7EB] bg-white px-1.5 py-0.5">
                        <p className="text-[12px] text-buy-link">Tặng kèm phiếu mua hàng</p>
                      </div>
                      <div className="flex flex-col justify-center gap-3 p-4 pt-5">
                        {giftsForItem(item).map((campaign) => (
                          <div
                            key={campaign.id}
                            className="grid grid-cols-[max-content_1fr] items-start gap-2"
                          >
                            <span className="mt-1.5 block size-1.5 rounded-full bg-[#D0D5DD]" />
                            <p className="text-[13px] text-[#667085]">{giftCampaignProductLabel(campaign)}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="mb-4" />
                  )}
                </div>
              ))}

              <div className="flex items-center justify-center">
                <button type="button" onClick={clear} className="cursor-pointer text-[16px] text-[#E12D39] underline">
                  Xóa tất cả sản phẩm
                </button>
              </div>
            </div>
          </div>

          <aside className="sticky top-[150px] flex w-full max-w-[416px] flex-col gap-4 self-start">
            <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white">
              <div className="flex bg-[#F2F4F7]">
                <button
                  type="button"
                  onClick={() => {
                    setDelivery('ship')
                    setPaymentMethod('QR_TRANSFER')
                  }}
                  className="flex w-full cursor-pointer items-center gap-2 bg-white py-3 pl-4 pr-2"
                >
                  <RadioDot checked={delivery === 'ship'} />
                  Giao tận nơi
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDelivery('store')
                    setPaymentMethod(defaultPaymentForDelivery('store'))
                  }}
                  className="flex w-full cursor-pointer items-center gap-2 border-l border-[#E5E7EB] py-3 pl-4 pr-2"
                >
                  <RadioDot checked={delivery === 'store'} />
                  Nhận tại siêu thị
                </button>
              </div>
              <button
                type="button"
                onClick={openShippingForm}
                className="flex w-full cursor-pointer items-center justify-between p-4 text-left"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="11" height="14" viewBox="0 0 11 14" fill="none" aria-hidden>
                    <path d="M5.25 0C2.68 0 0 2.04 0 4.96C0 8.45 5.25 13.71 5.25 13.71C5.25 13.71 10.51 8.46 10.5 4.96C10.5 2.04 7.82 0 5.25 0ZM5.25 7.29A2.33 2.33 0 1 1 5.25 2.63a2.33 2.33 0 0 1 0 4.66Z" fill="#FC7600" />
                  </svg>
                  <div className="min-w-0">
                    <p className="line-clamp-1">{shippingInfo?.city || SHOP_CITY}</p>
                    {shippingInfo ? (
                      <>
                        <p className="line-clamp-1 font-medium text-[#252A31]">
                          {shipHonorific(shippingInfo)} {shippingInfo.name} · {shippingInfo.phone}
                        </p>
                        <p className="line-clamp-2 text-[#FC7600]">{shippingInfo.label}</p>
                      </>
                    ) : (
                      <p className="text-[#FC7600]">
                        {delivery === 'ship' ? 'Vui lòng cung cấp thông tin nhận hàng' : 'Vui lòng chọn siêu thị nhận hàng'}
                      </p>
                    )}
                  </div>
                </div>
                <span className="shrink-0 text-[#FC7600]">›</span>
              </button>
            </div>

            <div className="flex flex-col gap-4 rounded-2xl bg-white p-4">
              <button
                type="button"
                onClick={openVoucherForm}
                className="flex w-full cursor-pointer items-center justify-between border-b border-[#E5E7EB] pb-4 text-left"
              >
                <span className="min-w-0">
                  <span className="block">Mã giảm</span>
                  {appliedVoucher ? (
                    <span className="mt-0.5 block text-[13px] text-buy-link">
                      {appliedVoucher.code} (−{formatCartPrice(appliedVoucher.discount)})
                    </span>
                  ) : null}
                </span>
                <span className="shrink-0">›</span>
              </button>
              {isCustomer && loyalty && loyalty.points > 0 ? (
                <div className="flex items-center justify-between gap-3">
                  <label htmlFor="cart-points-toggle" className="min-w-0 cursor-pointer">
                    <span className="block">Dùng điểm tích lũy</span>
                    <span className="mt-0.5 block text-[13px] text-[#667085]">
                      {loyalty.points.toLocaleString('vi-VN')} điểm ≈ {formatCartPrice(availablePointsVnd)}
                      {usePoints && alignedPointsOff > 0 ? ` · −${formatCartPrice(alignedPointsOff)}` : ''}
                    </span>
                  </label>
                  <div className="relative inline-block h-[22px] w-[38px] shrink-0">
                    <input
                      id="cart-points-toggle"
                      type="checkbox"
                      checked={usePoints}
                      onChange={(event) => setUsePoints(event.target.checked)}
                      className="peer size-full cursor-pointer appearance-none rounded-full bg-slate-100 transition-colors checked:bg-buy-link"
                    />
                    <span className="pointer-events-none absolute left-0 top-1/2 size-5 -translate-y-1/2 rounded-full border border-slate-300 bg-white shadow-sm transition-transform peer-checked:translate-x-[18px] peer-checked:border-buy-link" />
                  </div>
                </div>
              ) : (
                <p className="text-[13px] text-[#667085]">
                  {isCustomer
                    ? 'Chưa có điểm tích lũy. Điểm được cộng tự động khi đơn hoàn tất.'
                    : 'Đăng nhập tài khoản khách để dùng điểm tích lũy.'}
                </p>
              )}
            </div>

            <div className="rounded-2xl bg-white p-4">
              <p className="font-header text-[16px] font-bold">Hình thức thanh toán</p>
              {delivery === 'ship' ? (
                <div className="mt-3 flex items-start gap-2 rounded-xl border border-buy-link bg-buy-link-bg px-3 py-3">
                  <RadioDot checked />
                  <div>
                    <p className="font-medium">QR chuyển khoản online</p>
                    <p className="mt-0.5 text-[13px] text-[#667085]">
                      Giao tận nơi chỉ hỗ trợ thanh toán QR trước khi giao hàng
                    </p>
                  </div>
                </div>
              ) : (
                <div className="mt-3 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('STORE_CASH')}
                    className={`flex cursor-pointer items-start gap-2 rounded-xl border px-3 py-3 text-left ${
                      paymentMethod === 'STORE_CASH' ? 'border-buy-link bg-buy-link-bg' : 'border-[#E5E7EB]'
                    }`}
                  >
                    <RadioDot checked={paymentMethod === 'STORE_CASH'} />
                    <div>
                      <p className="font-medium">Thanh toán tại cửa hàng</p>
                      <p className="mt-0.5 text-[13px] text-[#667085]">Nhận hàng và thanh toán tại siêu thị</p>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('QR_TRANSFER')}
                    className={`flex cursor-pointer items-start gap-2 rounded-xl border px-3 py-3 text-left ${
                      paymentMethod === 'QR_TRANSFER' ? 'border-buy-link bg-buy-link-bg' : 'border-[#E5E7EB]'
                    }`}
                  >
                    <RadioDot checked={paymentMethod === 'QR_TRANSFER'} />
                    <div>
                      <p className="font-medium">QR chuyển khoản online</p>
                      <p className="mt-0.5 text-[13px] text-[#667085]">Thanh toán trước, đến siêu thị nhận máy</p>
                    </div>
                  </button>
                </div>
              )}
            </div>

            <div className="rounded-2xl bg-white p-4">
              <div className="flex flex-col gap-4">
                <p className="font-header text-[18px] font-bold">Chi tiết thanh toán</p>
                <p className="flex justify-between border-b border-[#E5E7EB] pb-3 text-[#667085]">
                  <span>Tổng tiền hàng</span>
                  <span>{formatCartPrice(subtotal)}</span>
                </p>
                {voucherOff > 0 ? (
                  <p className="flex justify-between text-[#667085]">
                    <span>Mã giảm ({appliedVoucher?.code})</span>
                    <span className="text-[#D92D20]">−{formatCartPrice(voucherOff)}</span>
                  </p>
                ) : null}
                {alignedPointsOff > 0 ? (
                  <p className="flex justify-between text-[#667085]">
                    <span>Điểm tích lũy</span>
                    <span className="text-[#D92D20]">−{formatCartPrice(alignedPointsOff)}</span>
                  </p>
                ) : null}
                <p className="flex justify-between text-[#667085]">
                  <span>Tổng thanh toán</span>
                  <span className="font-bold text-[#D92D20]">{formatCartPrice(total)}</span>
                </p>
                {placeError ? (
                  <div className="rounded-lg border border-[#FECDCA] bg-[#FEF3F2] px-3 py-2 text-[13px] text-[#B42318]">
                    <p>{placeError}</p>
                    {readPendingPayment() ? (
                      <Link
                        href={`/orders/${encodeURIComponent(readPendingPayment()!.code)}`}
                        className="mt-1 inline-flex font-semibold text-buy-link underline-offset-2 hover:underline"
                      >
                        Đi thanh toán đơn đang chờ →
                      </Link>
                    ) : null}
                  </div>
                ) : null}
                <button
                  type="button"
                  disabled={selected.length === 0 || placing}
                  onClick={() => void placeOrder()}
                  className="cursor-pointer rounded-[12px] bg-buy-link py-3 text-[18px] font-semibold text-white disabled:cursor-not-allowed disabled:opacity-30"
                >
                  {placing ? 'Đang đặt hàng...' : 'Đặt mua'}
                </button>
              </div>
            </div>
          </aside>
        </div>
      )}

      {shippingOpen ? (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="Đóng"
            onClick={() => setShippingOpen(false)}
            className="absolute inset-0 cursor-pointer bg-[#1A1A1A]/45 backdrop-blur-[2px]"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-shipping-title"
            className="relative max-h-[90vh] w-full max-w-[420px] overflow-y-auto rounded-2xl bg-white p-5 shadow-card"
          >
            <button
              type="button"
              aria-label="Đóng"
              onClick={() => setShippingOpen(false)}
              className="absolute right-4 top-3 cursor-pointer text-2xl leading-none text-[#9AA0A6]"
            >
              ×
            </button>
            <h2 id="cart-shipping-title" className="font-header pr-8 text-[18px] font-bold text-[#252A31]">
              Thông tin đặt hàng
            </h2>
            <p className="mt-1 text-[13px] text-[#667085]">
              {delivery === 'ship' ? 'Thông tin nhận hàng · giao từ kho Hà Nội' : 'Nhận tại siêu thị · kho Hà Nội'}
            </p>
            <form
              className="mt-4 flex flex-col gap-3"
              onSubmit={(event) => {
                event.preventDefault()
                saveShippingInfo()
              }}
            >
              <div className="flex gap-4">
                {([
                  ['anh', 'Anh'],
                  ['chi', 'Chị'],
                ] as const).map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setShipTitle(value)}
                    className="flex cursor-pointer items-center gap-2 text-[14px]"
                  >
                    <RadioDot checked={shipTitle === value} />
                    {label}
                  </button>
                ))}
              </div>
              <label className="flex flex-col gap-1 text-[13px] font-medium text-[#344054]">
                Họ và tên *
                <input
                  value={shipName}
                  onChange={(event) => setShipName(event.target.value)}
                  placeholder="Nguyễn Văn A"
                  className="rounded-lg border border-[#E5E7EB] px-3 py-2.5 text-[14px] font-normal text-[#252A31] outline-none placeholder:text-[#98A2B3] focus:border-buy-link"
                />
              </label>
              <label className="flex flex-col gap-1 text-[13px] font-medium text-[#344054]">
                Số điện thoại *
                <input
                  value={shipPhone}
                  onChange={(event) => setShipPhone(event.target.value.replace(/\D/g, '').slice(0, 10))}
                  inputMode="numeric"
                  placeholder="09xxxxxxxx"
                  className="rounded-lg border border-[#E5E7EB] px-3 py-2.5 text-[14px] font-normal text-[#252A31] outline-none placeholder:text-[#98A2B3] focus:border-buy-link"
                />
              </label>
              {delivery === 'store' ? (
                <label className="flex flex-col gap-1 text-[13px] font-medium text-[#344054]">
                  Siêu thị nhận hàng
                  <select
                    value={shipDetail || HANOI_STORES[0]}
                    onChange={(event) => setShipDetail(event.target.value)}
                    className="rounded-lg border border-[#E5E7EB] px-3 py-2.5 text-[14px] font-normal text-[#252A31] outline-none focus:border-buy-link"
                  >
                    {HANOI_STORES.map((store) => (
                      <option key={store} value={store}>
                        {store}
                      </option>
                    ))}
                  </select>
                </label>
              ) : (
                <>
                  <label className="flex flex-col gap-1 text-[13px] font-medium text-[#344054]">
                    Tỉnh / Thành phố
                    <select
                      value={shipCity}
                      onChange={(event) => setShipCity(event.target.value)}
                      className="rounded-lg border border-[#E5E7EB] px-3 py-2.5 text-[14px] font-normal text-[#252A31] outline-none focus:border-buy-link"
                    >
                      {SHIPPING_CITIES.map((city) => (
                        <option key={city} value={city}>
                          {city}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="flex flex-col gap-1 text-[13px] font-medium text-[#344054]">
                    Quận / Huyện
                    <input
                      value={shipDistrict}
                      onChange={(event) => setShipDistrict(event.target.value)}
                      placeholder="VD: Cầu Giấy"
                      className="rounded-lg border border-[#E5E7EB] px-3 py-2.5 text-[14px] font-normal text-[#252A31] outline-none placeholder:text-[#98A2B3] focus:border-buy-link"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-[13px] font-medium text-[#344054]">
                    Địa chỉ nhận hàng
                    <input
                      value={shipDetail}
                      onChange={(event) => setShipDetail(event.target.value)}
                      placeholder="Số nhà, tên đường, phường/xã..."
                      className="rounded-lg border border-[#E5E7EB] px-3 py-2.5 text-[14px] font-normal text-[#252A31] outline-none placeholder:text-[#98A2B3] focus:border-buy-link"
                    />
                  </label>
                </>
              )}
              {shipError ? <p className="text-[13px] text-[#D92D20]">{shipError}</p> : null}
              <button
                type="submit"
                className="mt-1 cursor-pointer rounded-xl bg-buy-link py-3 text-[15px] font-semibold text-white"
              >
                Xác nhận
              </button>
            </form>
          </div>
        </div>
      ) : null}

      {variantItem ? (
        <CartVariantModal
          item={variantItem}
          items={items}
          onClose={() => setVariantItem(null)}
          onConfirm={(next) => {
            updateVariant(variantItem.key, next)
            setVariantItem(null)
          }}
        />
      ) : null}

      {voucherOpen ? (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="Đóng"
            onClick={() => setVoucherOpen(false)}
            className="absolute inset-0 cursor-pointer bg-[#1A1A1A]/45 backdrop-blur-[2px]"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-voucher-title"
            className="relative max-h-[90vh] w-full max-w-[420px] overflow-y-auto rounded-2xl bg-white p-5 shadow-card"
          >
            <button
              type="button"
              aria-label="Đóng"
              onClick={() => setVoucherOpen(false)}
              className="absolute right-4 top-3 cursor-pointer text-2xl leading-none text-[#9AA0A6]"
            >
              ×
            </button>
            <h2 id="cart-voucher-title" className="font-header pr-8 text-[18px] font-bold text-[#252A31]">
              Mã giảm giá
            </h2>
            <form
              className="mt-4 flex gap-2"
              onSubmit={(event) => {
                event.preventDefault()
                applyVoucher(voucherInput)
              }}
            >
              <input
                value={voucherInput}
                onChange={(event) => {
                  setVoucherInput(event.target.value.toUpperCase())
                  setVoucherError('')
                }}
                placeholder="Nhập mã giảm"
                className="min-w-0 flex-1 rounded-lg border border-[#E5E7EB] px-3 py-2.5 text-[14px] outline-none placeholder:text-[#98A2B3] focus:border-buy-link"
              />
              <button type="submit" className="shrink-0 cursor-pointer rounded-lg bg-buy-link px-4 py-2.5 font-semibold text-white">
                Áp dụng
              </button>
            </form>
            {voucherError ? <p className="mt-2 text-[13px] text-[#D92D20]">{voucherError}</p> : null}
            {appliedVoucher ? (
              <button
                type="button"
                onClick={() => {
                  setAppliedVoucher(null)
                  setVoucherInput('')
                  setVoucherError('')
                }}
                className="mt-2 cursor-pointer text-[13px] text-[#E12D39]"
              >
                Bỏ mã {appliedVoucher.code}
              </button>
            ) : null}
            <p className="mt-4 text-[13px] font-medium text-[#344054]">Mã gợi ý</p>
            <ul className="mt-2 flex flex-col gap-2">
              {visibleVouchers.length === 0 ? (
                <li className="rounded-xl border border-dashed border-[#E5E7EB] px-3 py-4 text-[13px] text-[#667085]">
                  Hiện không có mã đang chạy.
                </li>
              ) : (
                visibleVouchers.map((voucher) => {
                  const selected = appliedVoucher?.code === voucher.code
                  return (
                    <li key={voucher.code}>
                      <button
                        type="button"
                        onClick={() => applyVoucher(voucher.code)}
                        className={`flex w-full cursor-pointer flex-col gap-0.5 rounded-xl border px-3 py-3 text-left ${
                          selected ? 'border-buy-link bg-buy-link-bg' : 'border-[#E5E7EB] hover:border-buy-link'
                        }`}
                      >
                        <span className="font-semibold text-buy-link">{voucher.code}</span>
                        <span className="text-[13px] text-[#667085]">{voucher.summaryLabel}</span>
                      </button>
                    </li>
                  )
                })
              )}
            </ul>
          </div>
        </div>
      ) : null}
    </main>
  )
}
