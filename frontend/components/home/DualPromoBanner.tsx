'use client'

import Link from 'next/link'
import { useEffect, useMemo, useRef, useState, type TransitionEvent } from 'react'
import SafeBannerImage from '@/components/home/SafeBannerImage'
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/product/CategoryIcons'

export type DualPromoItem = {
  title: string
  href: string
  image: string
}

const DEFAULT_BANNERS: DualPromoItem[] = [
  { title: 'Tháng 10 Deal đúng ý cổ say meee', href: '/products', image: '/banners/dual-deal.jpg' },
  { title: 'moto g37 5G giảm đến 600K', href: '/products?category=phone', image: '/banners/dual-moto.png' },
  { title: 'OPPO Find X10 Series', href: '/products?category=phone', image: '/banners/dual-oppo.png' },
  { title: 'Nâng cấp lên iPhone Duo', href: '/products?category=phone', image: '/banners/dual-iphone-duo.png' },
  { title: 'iPhone 18 Pro', href: '/products?category=phone', image: '/banners/dual-iphone-18.png' },
  { title: 'Tựu trường Deal thơmmm', href: '/products?category=laptop', image: '/banners/dual-student.png' },
]

export const SMARTWATCH_DUAL_BANNERS: DualPromoItem[] = [
  { title: 'Apple Watch Series 12 — Lên đời siêu dễ', href: '/products?category=smartwatch&brand=apple', image: '/banners/smartwatch-dual-apple.webp?v=2' },
  { title: 'Đồng hồ định vị trẻ em', href: '/products?category=smartwatch&brand=kidcare', image: '/banners/smartwatch-dual-kids.webp?v=2' },
  { title: 'Suunto — Đồng hồ thể thao chuyên nghiệp', href: '/products?category=smartwatch', image: '/banners/smartwatch-dual-suunto.webp?v=2' },
  { title: 'HUAWEI Watch GT 7 Series', href: '/products?category=smartwatch&brand=huawei', image: '/banners/smartwatch-dual-huawei-gt.webp?v=2' },
  { title: 'OPPO Watch 5', href: '/products?category=smartwatch&brand=oppo', image: '/banners/smartwatch-dual-oppo.webp?v=2' },
  { title: 'HUAWEI Watch D3 mở bán', href: '/products?category=smartwatch&brand=huawei', image: '/banners/smartwatch-dual-huawei-d3.webp?v=2' },
]

export const TABLET_DUAL_BANNERS: DualPromoItem[] = [
  { title: 'REDMI Pad 2 9.7 inch', href: '/products?category=tablet&brand=xiaomi', image: '/banners/tablet-dual-redmi.webp?v=2' },
  { title: 'Galaxy Tab A11+ Series', href: '/products?category=tablet&brand=samsung', image: '/banners/tablet-dual-galaxy-a11.webp?v=2' },
  { title: 'OPPO Pad Mini', href: '/products?category=tablet&brand=oppo', image: '/banners/tablet-dual-oppo.webp?v=2' },
  { title: 'iPad mini', href: '/products?category=tablet&brand=ipad', image: '/banners/tablet-dual-ipad-mini.webp?v=2' },
  { title: 'Lenovo Idea Tab 5G', href: '/products?category=tablet&brand=lenovo', image: '/banners/tablet-dual-lenovo.webp?v=2' },
  { title: 'Galaxy Tab S12 Series', href: '/products?category=tablet&brand=samsung', image: '/banners/tablet-dual-galaxy-s12.webp?v=2' },
]

export const MONITOR_DUAL_BANNERS: DualPromoItem[] = [
  { title: 'Màn hình Samsung mới', href: '/products?category=monitor&brand=samsung', image: '/banners/monitor-dual-samsung.webp?v=2' },
  { title: 'Màn hình Gigabyte mới', href: '/products?category=monitor', image: '/banners/monitor-dual-gigabyte.webp?v=2' },
  { title: 'Lenovo LOQ 24-10', href: '/products?category=monitor', image: '/banners/monitor-dual-lenovo.webp?v=2' },
  { title: 'Màn hình Samsung mới', href: '/products?category=monitor&brand=samsung', image: '/banners/monitor-dual-samsung.webp?v=2' },
]

export const ACCESSORY_DUAL_BANNERS: DualPromoItem[] = [
  { title: 'Sạc dự phòng AVA+ 10000mAh', href: '/products?category=accessory&type=phone&sub=powerbank', image: '/banners/accessory-dual-powerbank.webp?v=2' },
  { title: 'Phụ kiện giảm đến 50%', href: '/products?category=accessory', image: '/banners/accessory-dual-christmas.webp?v=2' },
  { title: 'AirPods 5', href: '/products?category=accessory&brand=apple&type=phone&sub=earphone', image: '/banners/accessory-dual-airpods.webp?v=2' },
  { title: 'DJI Neo 2', href: '/products?category=accessory', image: '/banners/accessory-dual-dji.webp?v=2' },
  { title: 'Ốp lưng iPhone 18 Pro', href: '/products?category=accessory&type=phone', image: '/banners/accessory-dual-case.webp?v=2' },
  { title: 'Sạc dự phòng AVA+ 10000mAh', href: '/products?category=accessory&type=phone&sub=powerbank', image: '/banners/accessory-dual-powerbank.webp?v=2' },
]

export const PHONE_DUAL_BANNERS: DualPromoItem[] = [
  { title: 'Xiaomi 18 Pro Series', href: '/products?category=phone&brand=xiaomi', image: '/banners/phone-dual-xiaomi-18.webp?v=2' },
  { title: 'Nâng cấp lên iPhone Duo', href: '/products?category=phone&brand=apple', image: '/banners/phone-dual-iphone-duo.webp?v=2' },
  { title: 'vivo V80 | V80 FE', href: '/products?category=phone&brand=vivo', image: '/banners/phone-dual-vivo-v80.webp?v=2' },
  { title: 'realme — Chiến game, chọn realme', href: '/products?category=phone&brand=realme', image: '/banners/phone-dual-realme.webp?v=2' },
  { title: 'OPPO Find X10 Series', href: '/products?category=phone&brand=oppo', image: '/banners/dual-oppo.png' },
  { title: 'Galaxy Z Fold8 Ultra Fold8 Flip8', href: '/products?category=phone&brand=samsung', image: '/banners/phone-dual-galaxy-fold.webp?v=2' },
]

export const LAPTOP_DUAL_BANNERS: DualPromoItem[] = [
  { title: 'Laptop Dell đa nhiệm', href: '/products?category=laptop&brand=dell', image: '/banners/laptop-dual-dell.webp?v=2' },
  { title: 'MacBook Pro M5', href: '/products?category=laptop&brand=macbook', image: '/banners/laptop-dual-macbook-m5.webp?v=2' },
  { title: 'Sạc dự phòng AVA+ 10000mAh', href: '/products?category=accessory&type=phone&sub=powerbank', image: '/banners/laptop-dual-powerbank.webp?v=2' },
  { title: 'Laptop RTX Spark', href: '/products?category=laptop', image: '/banners/laptop-dual-rtx-spark.webp?v=2' },
  { title: 'MacBook Pro 14 M6', href: '/products?category=laptop&brand=macbook', image: '/banners/laptop-dual-macbook-m6.webp?v=2' },
  { title: 'Laptop Dell đa nhiệm', href: '/products?category=laptop&brand=dell', image: '/banners/laptop-dual-dell.webp?v=2' },
]

const FIRST_REAL_INDEX = 1
const SLIDE_MS = 500
const AUTOPLAY_MS = 4500

function toPairs(banners: DualPromoItem[]) {
  const pairs: DualPromoItem[][] = []
  for (let i = 0; i + 1 < banners.length; i += 2) {
    pairs.push([banners[i], banners[i + 1]])
  }
  return pairs
}

export default function DualPromoBanner({ banners = DEFAULT_BANNERS }: { banners?: DualPromoItem[] }) {
  const pairs = useMemo(() => toPairs(banners), [banners])
  const slides = useMemo(() => (pairs.length ? [pairs[pairs.length - 1], ...pairs, pairs[0]] : []), [pairs])
  const lastIndex = slides.length - 1
  const lastRealIndex = pairs.length

  const [index, setIndex] = useState(FIRST_REAL_INDEX)
  const [animate, setAnimate] = useState(true)
  const indexRef = useRef(FIRST_REAL_INDEX)
  const lockedRef = useRef(false)
  const settleTimerRef = useRef(0)
  const unlockTimerRef = useRef(0)
  const goRef = useRef<(direction: number) => void>(() => {})
  const boundsRef = useRef({ lastIndex, lastRealIndex })
  boundsRef.current = { lastIndex, lastRealIndex }

  const clearTimers = () => {
    window.clearTimeout(settleTimerRef.current)
    window.clearTimeout(unlockTimerRef.current)
  }

  const unlockSoon = () => {
    window.clearTimeout(unlockTimerRef.current)
    unlockTimerRef.current = window.setTimeout(() => {
      lockedRef.current = false
    }, 40)
  }

  const jumpTo = (next: number) => {
    setAnimate(false)
    indexRef.current = next
    setIndex(next)
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setAnimate(true)
        unlockSoon()
      })
    })
  }

  const settle = () => {
    window.clearTimeout(settleTimerRef.current)
    const current = indexRef.current
    const { lastIndex: last, lastRealIndex: lastReal } = boundsRef.current
    if (current <= 0) {
      jumpTo(lastReal)
      return
    }
    if (current >= last) {
      jumpTo(FIRST_REAL_INDEX)
      return
    }
    lockedRef.current = false
  }

  const go = (direction: number) => {
    if (lockedRef.current) return

    const { lastIndex: last, lastRealIndex: lastReal } = boundsRef.current
    const current = indexRef.current
    if (current <= 0 || current >= last) {
      lockedRef.current = true
      jumpTo(current <= 0 ? lastReal : FIRST_REAL_INDEX)
      return
    }

    lockedRef.current = true
    setAnimate(true)
    const next = Math.max(0, Math.min(last, current + direction))
    indexRef.current = next
    setIndex(next)
    window.clearTimeout(settleTimerRef.current)
    settleTimerRef.current = window.setTimeout(settle, SLIDE_MS + 80)
  }

  goRef.current = go

  useEffect(() => {
    banners.forEach((banner) => {
      const img = new window.Image()
      img.src = banner.image
    })
  }, [banners])

  useEffect(() => {
    indexRef.current = FIRST_REAL_INDEX
    setIndex(FIRST_REAL_INDEX)
    setAnimate(true)
    lockedRef.current = false
  }, [banners])

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (document.hidden) return
      goRef.current(1)
    }, AUTOPLAY_MS)
    return () => {
      window.clearInterval(timer)
      clearTimers()
    }
  }, [])

  const handleTransitionEnd = (event: TransitionEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return
    if (event.propertyName && event.propertyName !== 'transform') return
    settle()
  }

  if (slides.length === 0) return null

  return (
    <section className="relative mt-5 w-full">
      <div className="overflow-hidden">
        <div
          className={`flex w-full ${
            animate ? 'transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]' : ''
          }`}
          style={{ transform: `translate3d(-${index * 100}%, 0, 0)` }}
          onTransitionEnd={handleTransitionEnd}
        >
          {slides.map((pair, slideIndex) => (
            <div key={slideIndex} className="flex w-full min-w-full shrink-0 gap-3">
              {pair.map((banner) => (
                <div key={`${slideIndex}-${banner.image}`} className="relative min-w-0 flex-1 overflow-hidden rounded-[12px]">
                  <Link href={banner.href} className="relative block aspect-[3/1] w-full bg-[#EEF2F6]" aria-label={banner.title}>
                    <SafeBannerImage
                      src={banner.image}
                      alt={banner.title}
                      fill
                      className="object-cover"
                      sizes="(min-width: 1200px) 594px, 50vw"
                      priority={slideIndex === FIRST_REAL_INDEX}
                    />
                  </Link>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <button
        type="button"
        aria-label="Banner trước"
        onClick={() => go(-1)}
        className="absolute left-2 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-[#252A31] shadow-card hover:bg-[#F8FAFC]"
      >
        <ChevronLeftIcon />
      </button>
      <button
        type="button"
        aria-label="Banner sau"
        onClick={() => go(1)}
        className="absolute right-2 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-[#252A31] shadow-card hover:bg-[#F8FAFC]"
      >
        <ChevronRightIcon />
      </button>
    </section>
  )
}
