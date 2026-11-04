'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { CartIcon, ChevronRightIcon, StarIcon } from '@/components/product/CategoryIcons'
import { useCart } from '@/contexts/CartContext'
import {
  categoryLabel,
  discountPercent,
  formatSold,
  listingMeta,
  listingName,
  listingPrice,
  promoMeta,
  type Product,
} from '@/lib/products'

const COLOR_LABELS: Record<string, string> = {
  '#6B1C2A': 'Đỏ Burgundy',
  '#B8C9D4': 'Băng Thanh',
  '#2C2C2C': 'Đen',
  '#1C1C1C': 'Đen',
  '#1A1A1A': 'Đen',
  '#D9D4CE': 'Titan',
  '#C5A46E': 'Vàng',
  '#4B7BBE': 'Xanh',
  '#2F6FED': 'Xanh',
  '#C0C0C0': 'Bạc',
  '#E8E4DC': 'Trắng',
  '#F5F5F0': 'Trắng',
  '#5B8DEF': 'Xanh',
  '#C4A574': 'Vàng',
  '#E8B4B8': 'Hồng',
  '#FFCC00': 'Vàng',
  '#3D7EAA': 'Xanh',
  '#124191': 'Xanh',
  '#00A3E0': 'Xanh',
  '#007DB8': 'Xanh',
  '#0096D6': 'Xanh',
  '#E2231A': 'Đỏ',
  '#83B81A': 'Xanh',
  '#C8102E': 'Đỏ',
  '#E31E24': 'Đỏ',
  '#111111': 'Đen',
  '#4A90D9': 'Xanh',
  '#5C5C5C': 'Xám',
}

const FALLBACK_COLOR_NAMES = ['Đen', 'Bạc', 'Xanh', 'Vàng']
const PROMOS = [
  'Phiếu mua hàng Apple Watch trị giá 1.000.000đ',
  'Phiếu mua hàng MacBook Air, MacBook Pro trị giá 1.000.000đ',
  'Phiếu mua hàng Apple Watch SE trị giá 500.000đ',
  'Phiếu mua hàng phụ kiện trị giá 500.000đ',
  'Tặng gói bảo hiểm rơi vỡ màn hình 6 tháng',
  'Phiếu mua hàng tai nghe trị giá 200.000đ',
]
const PROMO_PREVIEW = 3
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

type ShippingAddress = {
  city: string
  district: string
  detail: string
  eta: string
  label: string
}

function estimateShippingEta(city: string) {
  if (city === SHOP_CITY) return 'Giao sớm nhất trong 2–4 giờ (từ kho Hà Nội)'
  if (city === 'Bắc Ninh' || city === 'Hưng Yên' || city === 'Hải Phòng' || city === 'Quảng Ninh') {
    return 'Giao sớm nhất trong ngày (từ kho Hà Nội)'
  }
  if (city === 'Đà Nẵng') return 'Giao sớm nhất trong 2 ngày (từ kho Hà Nội)'
  return 'Giao sớm nhất trong 2–3 ngày (từ kho Hà Nội)'
}

function formatPrice(amount: number) {
  return `${formatCount(amount)}đ`
}

function formatCount(count: number) {
  const digits = Math.round(count).toString()
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.')
}

function breadcrumbTail(product: Product) {
  if (product.category === 'phone' && /iphone|apple/i.test(product.name)) return 'Điện thoại iPhone'
  if (product.category === 'laptop' && /macbook|apple/i.test(product.name)) return 'Laptop MacBook'
  return categoryLabel(product.category)
}

function variantOriginal(product: Product, storage: string) {
  if (!product.originalPrice) return undefined
  return listingPrice({ ...product, price: product.originalPrice }, storage)
}

function colorLabel(hex: string, index: number) {
  return COLOR_LABELS[hex.toUpperCase()] ?? FALLBACK_COLOR_NAMES[index] ?? `Màu ${index + 1}`
}

function ChevronTiny() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" className="rotate-90" viewBox="0 0 40 40" fill="none" aria-hidden>
      <path d="M15 11.6666L22.7441 19.4107C23.0695 19.7361 23.0695 20.2638 22.7441 20.5892L15 28.3333" stroke="#2A83E9" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

function GalleryChevron({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 40 40" fill="none" aria-hidden className={direction === 'left' ? 'rotate-180' : undefined}>
      <path
        d="M15 11.6666L22.7441 19.4107C23.0695 19.7361 23.0695 20.2638 22.7441 20.5892L15 28.3333"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  )
}

function CommitIcon({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative h-8 w-8 shrink-0 overflow-hidden">
      <Image src={src} alt={alt} width={32} height={32} className="object-contain" style={{ width: 32, height: 32 }} unoptimized />
    </div>
  )
}

export default function ProductPurchaseForm({
  product,
  related = [],
}: {
  product: Product
  related?: Product[]
}) {
  const extras = listingMeta(product)
  const meta = promoMeta(product)
  const router = useRouter()
  const { addItem } = useCart()
  const [storage, setStorage] = useState(extras.defaultStorage || extras.storages[0]?.label || '')
  const [color, setColor] = useState(extras.colors[0] || '')
  const [tab, setTab] = useState<'desc' | 'spec' | 'info'>('desc')
  const [slide, setSlide] = useState(0)
  const [drag, setDrag] = useState(0)
  const [swiping, setSwiping] = useState(false)
  const [showAllPromos, setShowAllPromos] = useState(false)
  const [shippingOpen, setShippingOpen] = useState(false)
  const [shippingAddress, setShippingAddress] = useState<ShippingAddress | null>(null)
  const [shipCity, setShipCity] = useState<string>(SHOP_CITY)
  const [shipDistrict, setShipDistrict] = useState('')
  const [shipDetail, setShipDetail] = useState('')
  const [shipError, setShipError] = useState('')
  const [warrantyOpen, setWarrantyOpen] = useState(false)
  const startX = useRef<number | null>(null)
  const specSectionId = 'product-spec-panel'

  useEffect(() => {
    if (!shippingOpen && !warrantyOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      if (shippingOpen) setShippingOpen(false)
      if (warrantyOpen) setWarrantyOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [shippingOpen, warrantyOpen])

  const openShippingForm = () => {
    setShipCity(shippingAddress?.city || SHOP_CITY)
    setShipDistrict(shippingAddress?.district || '')
    setShipDetail(shippingAddress?.detail || '')
    setShipError('')
    setShippingOpen(true)
  }

  const saveShippingAddress = () => {
    const district = shipDistrict.trim()
    const detail = shipDetail.trim()
    if (!district || !detail) {
      setShipError('Vui lòng nhập đầy đủ quận/huyện và địa chỉ nhận hàng')
      return
    }
    const label = `${detail}, ${district}, ${shipCity}`
    setShippingAddress({
      city: shipCity,
      district,
      detail,
      label,
      eta: estimateShippingEta(shipCity),
    })
    setShippingOpen(false)
  }

  const unitPrice = extras.storages.length ? listingPrice(product, storage) : product.price
  const unitOriginal = extras.storages.length ? variantOriginal(product, storage) : product.originalPrice
  const displayName = extras.storages.length ? listingName(product, storage) : product.name
  const discount = unitOriginal ? discountPercent({ ...product, price: unitPrice, originalPrice: unitOriginal }) : 0
  const thumbs = Array.from({ length: 6 }, () => product.image)
  const highlights = [product.shortDescription, ...product.specs.map((item) => `${item.label}: ${item.value}`)]
  const colorName = colorLabel(color, extras.colors.indexOf(color))
  const lastSlide = thumbs.length - 1

  const addCurrentToCart = () => {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: displayName,
      image: product.image,
      price: unitPrice,
      storage,
      color,
      colorName,
    })
  }

  const goSlide = (next: number) => {
    setSlide(Math.max(0, Math.min(lastSlide, next)))
  }

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    startX.current = event.clientX
    setSwiping(true)
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (startX.current == null) return
    setDrag(event.clientX - startX.current)
  }

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (startX.current == null) return
    const delta = event.clientX - startX.current
    startX.current = null
    setSwiping(false)
    setDrag(0)
    if (delta < -48) goSlide(slide + 1)
    else if (delta > 48) goSlide(slide - 1)
  }

  return (
    <div className="relative pb-[98px] text-[14px] leading-[21px] text-[#252A31]">
      <div className="mb-2 flex items-center gap-2">
        <Link
          href={`/products?category=${product.category}`}
          className="relative shrink-0 pr-4 text-[#98A2B3] after:absolute after:right-[2px] after:top-[5px] after:size-2 after:rotate-[-135deg] after:border-b-2 after:border-l-2 after:border-[#98A2B3]"
        >
          {categoryLabel(product.category)}
        </Link>
        <span className="text-[#252A31]">{breadcrumbTail(product)}</span>
      </div>

      <div className="flex flex-wrap items-center gap-2 pb-9 pt-2">
        <h1 className="font-header text-[20px] font-bold text-[#333333]">{displayName}</h1>
        <div className="flex items-center gap-2 text-[#98A2B3]">
          <span className="inline-flex items-center gap-1">
            <span className="text-star">
              <StarIcon />
            </span>
            {meta.rating.toFixed(1)}
          </span>
          <span>({formatSold(meta.sold)})</span>
          <button
            type="button"
            onClick={() => {
              setTab('spec')
              document.getElementById(specSectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }}
            className="cursor-pointer text-buy-link"
          >
            Thông số
          </button>
          <button type="button" className="cursor-pointer text-buy-link">
            So sánh
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-5 lg:flex-row">
        <div className="flex w-full flex-col gap-5 lg:w-[720px] lg:shrink-0">
          <section className="rounded-[12px] bg-white p-4">
            <div className="relative">
              <button
                type="button"
                aria-label="Ảnh trước"
                onClick={() => goSlide(slide - 1)}
                className="absolute left-0 top-1/2 z-[1] flex h-[60px] w-[30px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-r-[4px] bg-white text-[#333333] opacity-50 shadow hover:opacity-100"
              >
                <GalleryChevron direction="left" />
              </button>
              <button
                type="button"
                aria-label="Ảnh sau"
                onClick={() => goSlide(slide + 1)}
                className="absolute right-0 top-1/2 z-[1] flex h-[60px] w-[30px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-l-[4px] bg-white text-[#333333] opacity-50 shadow hover:opacity-100"
              >
                <GalleryChevron direction="right" />
              </button>
              <div
                className="relative overflow-hidden [touch-action:pan-y]"
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
              >
                <div
                  className="flex will-change-transform"
                  style={{
                    transform: `translate3d(calc(${-slide * 100}% + ${drag}px), 0, 0)`,
                    transition: swiping ? 'none' : 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  {thumbs.map((src, index) => (
                    <div key={`${src}-${index}`} className="relative h-[470px] w-full min-w-full shrink-0">
                      {index === 0 || Math.abs(index - slide) <= 1 ? (
                        <Image
                          src={src}
                          alt={`${displayName} - ${index + 1}`}
                          fill
                          className="object-contain object-center"
                          sizes="688px"
                          priority={index === 0}
                          unoptimized
                        />
                      ) : null}
                    </div>
                  ))}
                </div>
                <div className="absolute bottom-0 right-4 z-10 rounded-[20px] bg-[#F2F4F7] px-2 text-[12px] leading-5">
                  {slide + 1}/{thumbs.length}
                </div>
              </div>
            </div>
            <div className="relative mx-auto mt-2 max-w-[80%]">
              <button
                type="button"
                aria-label="Thumbnail trước"
                onClick={() => goSlide(slide - 1)}
                className="absolute -left-12 top-0 z-[1] flex size-[44px] cursor-pointer items-center justify-center rounded-full bg-white text-[#333333] shadow"
              >
                <GalleryChevron direction="left" />
              </button>
              <button
                type="button"
                aria-label="Thumbnail sau"
                onClick={() => goSlide(slide + 1)}
                className="absolute -right-12 top-0 z-[1] flex size-[44px] cursor-pointer items-center justify-center rounded-full bg-white text-[#333333] shadow"
              >
                <GalleryChevron direction="right" />
              </button>
              <div className="mx-auto overflow-hidden">
                <div className="flex justify-center gap-2">
                  {thumbs.map((src, index) => (
                    <button
                      key={`${src}-thumb-${index}`}
                      type="button"
                      onClick={() => goSlide(index)}
                      className="h-12 w-12 shrink-0 cursor-pointer"
                    >
                      <Image
                        src={src}
                        alt=""
                        width={48}
                        height={48}
                        className={`rounded-[4px] object-contain transition-all ${
                          slide === index ? 'border border-buy-link' : ''
                        }`}
                        style={{ width: 48, height: 48 }}
                        unoptimized
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="cv-auto rounded-[12px] bg-white p-4 text-[14px] leading-[21px] text-[#252A31]">
            <h2 className="font-header text-[16px] font-bold leading-6">thegioicongnghe cam kết</h2>
            <div className="grid grid-cols-2 gap-x-2 [&>div]:border-b [&>div:last-child]:border-b-0 [&>div:nth-last-child(2):nth-child(odd)]:border-b-0">
              <div className="flex gap-3 py-3">
                <CommitIcon src="/commitments/new-product.png" alt="" />
                <div className="min-w-0">
                  <p>Sản phẩm mới (Cần thanh toán trước khi mở hộp).</p>
                </div>
              </div>
              <div className="flex gap-3 py-3">
                <CommitIcon src="/commitments/exchange.png" alt="" />
                <div className="min-w-0">
                  <p>
                    Hư gì đổi nấy <b>12 tháng</b> tại cửa hàng trên toàn quốc (miễn phí tháng đầu){' '}
                  </p>
                  <button type="button" onClick={() => setWarrantyOpen(true)} className="cursor-pointer text-buy-link">
                    Xem chi tiết
                  </button>
                </div>
              </div>
              <div className="flex gap-3 py-3">
                <CommitIcon src="/commitments/warranty.png" alt="" />
                <div className="min-w-0">
                  <p>
                    Bảo hành <b>chính hãng 1 năm</b> tại các trung tâm bảo hành hãng
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="cv-auto rounded-[12px] bg-white p-4">
            <h2 className="font-header text-[16px] font-bold">Đặc điểm nổi bật</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5">
              {highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section id={specSectionId} className="cv-auto scroll-mt-16">
            <div className="rounded-lg bg-white p-4">
              <div className="flex items-center justify-center gap-[15px] pb-4">
                {[
                  { key: 'desc', label: 'Mô tả' },
                  { key: 'spec', label: 'Thông số kỹ thuật' },
                  { key: 'info', label: 'Thông tin sản phẩm' },
                ].map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setTab(item.key as typeof tab)}
                    className={`h-[42px] min-w-0 flex-1 cursor-pointer rounded-lg border font-header text-[16px] font-bold ${
                      tab === item.key
                        ? 'border-buy-link bg-buy-link-bg text-buy-link'
                        : 'border-[#E5E7EB] bg-white text-[#667085]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              {tab === 'desc' ? (
                <div className="relative max-h-[500px] overflow-hidden">
                  <div className="relative aspect-[16/11] overflow-hidden rounded-lg bg-black">
                    <Image src={product.image} alt={displayName} fill className="object-contain" sizes="688px" unoptimized />
                  </div>
                  <p className="mt-3 text-justify">
                    {displayName}. {product.shortDescription}
                  </p>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent" />
                </div>
              ) : null}
              {tab === 'spec' ? (
                <ul>
                  {product.specs.map((spec) => (
                    <li key={spec.label} className="flex gap-[30px] border-b border-[#F2F4F7] p-2.5 last:border-b-0">
                      <span className="w-[200px] font-semibold text-[#252A31]">{spec.label}:</span>
                      <span className="flex-1">{spec.value}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
              {tab === 'info' ? (
                <div className="space-y-2">
                  <p>
                    <span className="text-[#667085]">Tên: </span>
                    {displayName}
                  </p>
                  <p>
                    <span className="text-[#667085]">Danh mục: </span>
                    {categoryLabel(product.category)}
                  </p>
                  <p>
                    <span className="text-[#667085]">Màu: </span>
                    {colorName}
                  </p>
                  {storage ? (
                    <p>
                      <span className="text-[#667085]">Phiên bản: </span>
                      {storage}
                    </p>
                  ) : null}
                </div>
              ) : null}
              <button type="button" className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 bg-white py-2.5 text-buy-link">
                Xem thêm
                <ChevronTiny />
              </button>
            </div>
          </section>

          <section className="cv-auto flex flex-col gap-4 rounded-[12px] bg-white p-4">
            <h2 className="font-header text-[16px] font-bold leading-8">Đánh giá {displayName}</h2>
            <div className="flex rounded-lg bg-[#F8FAFC]">
              <div className="flex w-[180px] flex-col items-center justify-center px-4 py-5">
                <p className="font-header text-[36px] font-semibold leading-10">
                  5<span className="pb-1 ps-1 text-[14px] text-[#98A2B3]">/5</span>
                </p>
                <p className="mt-1 text-nowrap">{formatCount(meta.sold)} khách hài lòng</p>
                <p className="text-[#98A2B3]">1 đánh giá</p>
              </div>
              <div className="flex flex-1 flex-col justify-center gap-1 py-4">
                {[5, 4, 3, 2, 1].map((star, index) => (
                  <div key={star} className="flex items-center justify-center gap-1 text-[14px]">
                    <span className="text-star">
                      <StarIcon />
                    </span>
                    <span>{star}</span>
                    <span className="mx-2 h-2 w-[50%] overflow-hidden rounded bg-[#F2F4F7]">
                      <span className="block h-full bg-buy-link" style={{ width: index === 0 ? '100%' : '0%' }} />
                    </span>
                    <span className="w-7 font-semibold">{index === 0 ? '100%' : '0%'}</span>
                  </div>
                ))}
              </div>
            </div>
            <button
              type="button"
              className="mx-auto h-10 w-1/2 cursor-pointer rounded-lg bg-buy-link font-header text-[14px] text-white"
            >
              Viết đánh giá
            </button>
          </section>
        </div>

        <aside className="flex w-full flex-col gap-5 lg:w-[460px]">
          <section className="flex flex-col gap-3 rounded-[12px] bg-white p-4">
            <div className="flex flex-col gap-2.5 py-4">
              {extras.storages.length > 0 ? (
                <div className="flex flex-wrap items-center gap-2">
                  {extras.storages.map((item) => {
                    const active = item.label === storage
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => setStorage(item.label)}
                        className={`inline-flex cursor-pointer items-center rounded-3xl border px-4 py-2 text-[14px] ${
                          active ? 'border-buy-link bg-buy-link-bg text-buy-link' : 'border-[#E5E7EB] text-[#333333]'
                        }`}
                      >
                        {item.label}
                      </button>
                    )
                  })}
                </div>
              ) : null}
              {extras.colors.length > 0 ? (
                <div className="flex flex-wrap items-center gap-2">
                  {extras.colors.map((item, index) => {
                    const active = item === color
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setColor(item)}
                        className={`inline-flex cursor-pointer items-center rounded-full border px-2 py-1.5 text-[14px] ${
                          active ? 'border-buy-link bg-buy-link-bg text-buy-link' : 'border-[#E5E7EB] text-[#333333]'
                        }`}
                      >
                        <span className="size-4 rounded-full" style={{ backgroundColor: item }} />
                        <span className="pl-1">{colorLabel(item, index)}</span>
                      </button>
                    )
                  })}
                </div>
              ) : null}
            </div>

            <div className="flex flex-col">
              <span className="font-header text-[24px] font-bold text-[#D92D20]">{formatPrice(unitPrice)}</span>
              {unitOriginal && unitOriginal > unitPrice ? (
                <p className="text-[13px] text-[#667085]">
                  <span className="line-through">{formatPrice(unitOriginal)}</span>
                  {discount > 0 ? <span className="ml-1 text-[#D92D20]">-{discount}%</span> : null}
                </p>
              ) : null}
            </div>

            <div className="mt-3 flex flex-col gap-3 overflow-hidden rounded-[12px] border border-[#E5E7EB] bg-white">
              <div className="flex flex-col bg-[#F2F4F7] px-4 py-3">
                <p className="font-bold">Khuyến mãi</p>
                <p className="text-[12px] text-[#667085]">Giá và khuyến mãi dự kiến áp dụng đến 23:58 | 31/10</p>
              </div>
              <div className="flex flex-col gap-3 bg-white px-4 pb-4">
                {(showAllPromos ? PROMOS : PROMOS.slice(0, PROMO_PREVIEW)).map((item, index) => (
                  <div key={item} className="flex gap-2">
                    <span className="size-4 shrink-0 rounded-full bg-buy-link pt-px text-center text-[10px] leading-[14px] text-white">
                      {index + 1}
                    </span>
                    <span className="max-w-[264px]">{item}</span>
                  </div>
                ))}
                {PROMOS.length > PROMO_PREVIEW ? (
                  <button
                    type="button"
                    onClick={() => setShowAllPromos((open) => !open)}
                    className="mx-auto flex cursor-pointer items-center text-buy-link"
                  >
                    {showAllPromos ? 'Thu gọn' : `Xem thêm ${PROMOS.length - PROMO_PREVIEW} khuyến mãi`}
                    <span className={showAllPromos ? 'inline-flex rotate-180' : 'inline-flex'}>
                      <ChevronTiny />
                    </span>
                  </button>
                ) : null}
              </div>
            </div>

            <div className="flex flex-col gap-2.5 border-t border-[#E5E7EB] pt-3">
              <p className="text-[16px] font-semibold">Thông tin vận chuyển</p>
              <p className="text-[13px] text-[#667085]">Giao từ kho Hà Nội</p>
              <button type="button" onClick={openShippingForm} className="cursor-pointer text-left text-buy-link">
                {shippingAddress ? (
                  <span className="flex flex-col gap-0.5">
                    <span className="font-medium text-[#252A31]">{shippingAddress.label}</span>
                    <span>{shippingAddress.eta}</span>
                    <span className="text-[13px]">Đổi địa chỉ nhận hàng</span>
                  </span>
                ) : (
                  'Nhập địa chỉ nhận hàng để biết thời gian giao'
                )}
              </button>
            </div>

            <div className="border-t border-[#E5E7EB] py-3 leading-[18px]">
              <p>
                <span className="font-bold">+{formatCount(Math.round(unitPrice / 1000))} điểm tích lũy</span>
              </p>
              <p className="mt-1">
                Liên hệ <span className="text-buy-link">1800 0000</span> (7:30 - 22:00) để được tư vấn
              </p>
            </div>
          </section>
        </aside>
      </div>

      {related.length > 0 ? (
        <section className="cv-auto mt-5 rounded-[12px] bg-white p-4">
          <h2 className="font-header text-[16px] font-bold">Sản phẩm đã xem</h2>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {related.slice(0, 4).map((item) => (
              <Link key={item.id} href={`/products/${item.slug}`} className="flex flex-col gap-2">
                <div className="relative aspect-square overflow-hidden rounded-lg bg-slot-track">
                  <Image src={item.image} alt={item.name} fill className="object-contain p-2" sizes="200px" unoptimized />
                </div>
                <p className="line-clamp-2 min-h-10 font-header text-[13px] leading-5">{item.name}</p>
                <p className="font-header text-[14px] font-medium text-[#D92D20]">{formatPrice(item.price)}</p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <div className="scroll-layer fixed inset-x-0 bottom-0 z-10 justify-center bg-white py-[10px]">
        <div className="mx-auto flex w-full max-w-[1200px] gap-2.5 px-4">
          <div className="flex min-w-0 flex-1 gap-2">
            <div className="relative h-12 w-12 shrink-0 overflow-hidden">
              <Image src={product.image} alt="" width={48} height={48} className="aspect-square object-contain" unoptimized />
            </div>
            <div className="flex min-w-0 flex-col justify-center">
              <p className="truncate font-header text-[20px] font-bold text-[#333333]">{displayName}</p>
            </div>
          </div>
          <div className="hidden shrink-0 flex-col items-end justify-end px-4 text-end sm:flex">
            <div className="text-[14px]">Tạm tính</div>
            <div className="font-header text-[16px] font-bold text-[#D92D20]">{formatPrice(unitPrice)}</div>
          </div>
          <button
            type="button"
            aria-label="Thêm vào giỏ hàng"
            onClick={addCurrentToCart}
            className="flex min-h-[48px] w-[100px] shrink-0 cursor-pointer flex-col items-center justify-center rounded-lg border border-buy-link bg-white px-0 py-2 text-buy-link"
          >
            <CartIcon />
            <span className="text-[12px] font-medium">Thêm vào giỏ</span>
          </button>
          <button
            type="button"
            onClick={() => {
              addCurrentToCart()
              router.push('/cart')
            }}
            className="min-h-[48px] min-w-[144px] shrink-0 cursor-pointer truncate rounded-lg bg-[#FC7600] px-[39px] py-2 font-medium text-white"
          >
            Mua ngay
          </button>
          <button
            type="button"
            className="hidden min-h-[48px] w-[160px] shrink-0 cursor-pointer items-center justify-center rounded-lg bg-buy-link px-3 py-2 font-medium text-white sm:flex"
          >
            Trả chậm 0%
            <ChevronRightIcon />
          </button>
        </div>
      </div>

      {warrantyOpen ? (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="Đóng"
            onClick={() => setWarrantyOpen(false)}
            className="absolute inset-0 cursor-pointer bg-[#1A1A1A]/45 backdrop-blur-[2px]"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="warranty-policy-title"
            className="relative max-h-[85vh] w-full max-w-[560px] overflow-y-auto rounded-2xl bg-white p-5 shadow-card"
          >
            <button
              type="button"
              aria-label="Đóng"
              onClick={() => setWarrantyOpen(false)}
              className="sticky top-0 float-right -mr-1 cursor-pointer text-2xl leading-none text-[#9AA0A6]"
            >
              ×
            </button>
            <h2 id="warranty-policy-title" className="font-header pr-8 text-[20px] font-bold text-[#252A31]">
              Chính sách bảo hành
            </h2>
            <p className="mt-2 text-[14px] text-[#344054]">
              Lỗi do nhà sản xuất, Khách hàng chọn 1 trong 3 hình thức
            </p>

            <div className="mt-4 flex flex-col gap-4 text-[14px] leading-6 text-[#344054]">
              <section className="flex flex-col gap-2">
                <h3 className="font-header text-[16px] font-bold text-[#252A31]">
                  Bảo hành có cam kết trong 12 tháng
                </h3>
                <p>(chỉ áp dụng cho sản phẩm chính, KHÔNG áp dụng cho phụ kiện kèm theo)</p>
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>
                    Bảo hành trong vòng 15 ngày (từ lúc Khách hàng mang sản phẩm đến bảo hành đến lúc nhận lại sản phẩm tối
                    đa 15 ngày).
                  </li>
                  <li>Sản phẩm không bảo hành lại lần 2 trong 30 ngày kể từ ngày máy được bảo hành xong.</li>
                  <li>
                    Nếu thegioicongnghe vi phạm cam kết (bảo hành quá 15 ngày hoặc phải bảo hành lại sản phẩm lần nữa trong
                    30 ngày kể từ lần bảo hành trước), Khách hàng được áp dụng phương thức Hư gì đổi nấy ngay và luôn hoặc
                    Hoàn tiền với mức phí giảm 50%.
                  </li>
                  <li>
                    Từ tháng thứ 13 trở đi, không áp dụng bảo hành có cam kết, chỉ áp dụng bảo hành hãng nếu có.
                  </li>
                </ul>
              </section>

              <section className="flex flex-col gap-2">
                <h3 className="font-header text-[16px] font-bold text-[#252A31]">Hư gì đổi nấy ngay & luôn</h3>
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>
                    <span className="font-medium text-[#252A31]">Hư sản phẩm chính:</span> Đổi sản phẩm mới (cùng model,
                    cùng dung lượng, cùng màu sắc) miễn phí tháng đầu tiên, tháng thứ 2 đến tháng 12 chịu phí 10% hoá
                    đơn/tháng. Nếu sản phẩm chính hết hàng thì áp dụng Bảo hành có cam kết hoặc Hoàn tiền với mức phí giảm
                    50%.
                  </li>
                  <li>
                    <span className="font-medium text-[#252A31]">Hư phụ kiện đi kèm:</span> Đổi miễn phí trong vòng 12 tháng
                    kể từ ngày mua sản phẩm chính bằng hàng phụ kiện thegioicongnghe đang kinh doanh mới với công năng
                    tương đương. Nếu không có phụ kiện tương đương hoặc Khách hàng không thích thì áp dụng bảo hành hãng.
                  </li>
                  <li>Lỗi phần mềm không áp dụng, mà chỉ khắc phục lỗi phần mềm.</li>
                  <li>
                    Trường hợp Khách hàng muốn đổi full box (nguyên thùng, nguyên hộp): ngoài việc áp dụng mức phí đổi trả
                    thì Khách hàng sẽ trả thêm phí lấy full box tương đương 20% giá trị hóa đơn.
                  </li>
                </ul>
              </section>

              <section className="flex flex-col gap-2">
                <h3 className="font-header text-[16px] font-bold text-[#252A31]">Hoàn tiền</h3>
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>Tháng đầu tiên kể từ ngày mua: phí 20% giá trị hóa đơn.</li>
                  <li>Tháng thứ 2 đến tháng thứ 12: phí 10% giá trị hóa đơn/tháng.</li>
                </ul>
              </section>

              <section className="flex flex-col gap-2">
                <h3 className="font-header text-[16px] font-bold text-[#252A31]">Sản phẩm không lỗi</h3>
                <p>Khách hàng có thể trả hàng hoàn tiền:</p>
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>Tháng đầu tiên kể từ ngày mua: phí 20% giá trị hóa đơn.</li>
                  <li>Tháng thứ 2 đến tháng thứ 12: phí 10% giá trị hóa đơn/tháng.</li>
                </ul>
              </section>

              <section className="flex flex-col gap-2">
                <h3 className="font-header text-[16px] font-bold text-[#252A31]">Sản phẩm lỗi do người dùng</h3>
                <p>
                  Không bảo hành, đổi trả. thegioicongnghe hỗ trợ gửi hãng bảo hành, Khách hàng trả phí sửa chữa.
                </p>
              </section>
            </div>
          </div>
        </div>
      ) : null}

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
            aria-labelledby="shipping-address-title"
            className="relative w-full max-w-[420px] rounded-2xl bg-white p-5 shadow-card"
          >
            <button
              type="button"
              aria-label="Đóng"
              onClick={() => setShippingOpen(false)}
              className="absolute right-4 top-3 cursor-pointer text-2xl leading-none text-[#9AA0A6]"
            >
              ×
            </button>
            <h2 id="shipping-address-title" className="font-header text-[18px] font-bold text-[#252A31]">
              Nhập địa chỉ nhận hàng
            </h2>
            <p className="mt-1 text-[13px] text-[#667085]">Shop giao từ kho Hà Nội — nhập địa chỉ để xem thời gian dự kiến</p>
            <form
              className="mt-4 flex flex-col gap-3"
              onSubmit={(event) => {
                event.preventDefault()
                saveShippingAddress()
              }}
            >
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
              {shipError ? <p className="text-[13px] text-[#D92D20]">{shipError}</p> : null}
              <p className="text-[13px] text-buy-link">{estimateShippingEta(shipCity)}</p>
              <button
                type="submit"
                className="mt-1 cursor-pointer rounded-xl bg-buy-link py-3 text-[15px] font-semibold text-white"
              >
                Xác nhận địa chỉ
              </button>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  )
}
