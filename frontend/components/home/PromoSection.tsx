'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import FlashSaleBadge from '@/components/home/FlashSaleBadge'
import FlashSaleSlots from '@/components/home/FlashSaleSlots'
import PromoCategoryBanner from '@/components/home/PromoCategoryBanner'
import PromoProductCard from '@/components/home/PromoProductCard'
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/product/CategoryIcons'
import PausedNotice from '@/components/product/PausedNotice'
import {
  listPublicFlashSaleProducts,
  listPublicFlashSaleSlots,
  type FlashSaleSlot,
} from '@/lib/flash-sales'
import { CATEGORIES, filterProducts, type Product, type ProductCategory } from '@/lib/products'

type Tab = 'sale' | ProductCategory

const PAGE_SIZE = 12

export default function PromoSection({ products: catalog }: { products: Product[] }) {
  const [tab, setTab] = useState<Tab>('sale')
  const [page, setPage] = useState(0)
  const [slots, setSlots] = useState<FlashSaleSlot[]>([])
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null)
  const [flashProducts, setFlashProducts] = useState<Product[]>([])
  const [flashLoading, setFlashLoading] = useState(true)
  const [slotsTick, setSlotsTick] = useState(0)
  const loadedSlotId = useRef<string | null>(null)

  const loadSlots = useCallback(async () => {
    try {
      const rows = await listPublicFlashSaleSlots(5)
      setSlots(rows)
      setSelectedSlotId((prev) => {
        if (prev && rows.some((s) => s.id === prev)) return prev
        const live = rows.find((s) => s.status === 'LIVE')
        return live?.id || rows[0]?.id || null
      })
      setSlotsTick((tick) => tick + 1)
    } catch {
      setSlots([])
      setSelectedSlotId(null)
    }
  }, [])

  useEffect(() => {
    void loadSlots()
    const timer = window.setInterval(() => void loadSlots(), 60_000)
    return () => window.clearInterval(timer)
  }, [loadSlots])

  useEffect(() => {
    if (!selectedSlotId || tab !== 'sale') {
      loadedSlotId.current = null
      setFlashProducts([])
      setFlashLoading(false)
      return
    }
    let cancelled = false
    const slotChanged = loadedSlotId.current !== selectedSlotId
    if (slotChanged) {
      setFlashProducts([])
      setFlashLoading(true)
    }
    ;(async () => {
      try {
        const rows = await listPublicFlashSaleProducts(selectedSlotId)
        if (!cancelled) {
          loadedSlotId.current = selectedSlotId
          setFlashProducts(rows)
        }
      } catch {
        if (!cancelled) setFlashProducts([])
      } finally {
        if (!cancelled) setFlashLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [selectedSlotId, tab, slotsTick])

  const products = useMemo(() => {
    if (tab === 'sale') return flashProducts
    return filterProducts(catalog, undefined, tab)
  }, [catalog, flashProducts, tab])

  const flashQuotaByProduct = useMemo(() => {
    const quotas = new Map<string, { sold: number; total: number }>()
    if (tab !== 'sale' || !selectedSlotId) return quotas
    const slot = slots.find((item) => item.id === selectedSlotId)
    if (!slot) return quotas
    for (const item of slot.items) {
      quotas.set(item.productId, {
        sold: Math.max(0, item.soldQuantity),
        total: Math.max(0, item.quantity),
      })
    }
    return quotas
  }, [selectedSlotId, slots, tab])

  const pageCount = Math.max(1, Math.ceil(products.length / PAGE_SIZE))
  const currentPage = Math.min(page, pageCount - 1)
  const visible = products.slice(currentPage * PAGE_SIZE, currentPage * PAGE_SIZE + PAGE_SIZE)
  const showPager = products.length > PAGE_SIZE

  const selectTab = (next: Tab) => {
    if (next === 'sale') setFlashLoading(true)
    setTab(next)
    setPage(0)
  }

  return (
    <section>
      <div className="py-5">
        <h2 className="home-season-heading font-header text-[24px] font-bold leading-9 text-[#252A31]">Khuyến mãi online</h2>
      </div>
      <div className="flex w-full flex-col overflow-hidden rounded-[16px] bg-white">
        <div className="flex h-[59px] w-full shrink-0 items-center border-b border-[#E5E7EB]">
          <button
            type="button"
            onClick={() => selectTab('sale')}
            className={`flex h-full shrink-0 cursor-pointer items-center justify-center px-3 ${
              tab === 'sale' ? 'bg-primary-container' : 'bg-transparent'
            }`}
            aria-label="Flash Sale Giá Sốc"
          >
            <FlashSaleBadge className="h-[46px] w-[104px] shrink-0" />
          </button>
          {CATEGORIES.map((category) => (
            <button
              key={category.slug}
              type="button"
              onClick={() => selectTab(category.slug)}
              className={`flex h-full flex-1 cursor-pointer items-center justify-center font-header text-[14px] ${
                tab === category.slug
                  ? 'bg-primary-container font-semibold text-sale'
                  : 'bg-transparent font-medium text-on-surface-variant hover:text-[#252A31]'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {tab === 'sale' ? (
          <FlashSaleSlots
            slots={slots}
            selectedId={selectedSlotId}
            onSelect={(id) => {
              setSelectedSlotId(id)
              setFlashLoading(true)
              setPage(0)
            }}
          />
        ) : tab === 'phone' || tab === 'laptop' || tab === 'accessory' ? (
          <PromoCategoryBanner category={tab} />
        ) : null}

        <div className="relative p-[10px]">
          {showPager ? (
            <>
              <button
                type="button"
                aria-label="Sản phẩm trước"
                disabled={currentPage === 0}
                onClick={() => setPage((value) => Math.max(0, value - 1))}
                className="absolute left-1 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-[#252A31] shadow-card enabled:hover:bg-[#F8FAFC] disabled:cursor-default disabled:opacity-30"
              >
                <ChevronLeftIcon />
              </button>
              <button
                type="button"
                aria-label="Sản phẩm sau"
                disabled={currentPage >= pageCount - 1}
                onClick={() => setPage((value) => Math.min(pageCount - 1, value + 1))}
                className="absolute right-1 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-[#252A31] shadow-card enabled:hover:bg-[#F8FAFC] disabled:cursor-default disabled:opacity-30"
              >
                <ChevronRightIcon />
              </button>
            </>
          ) : null}
          {tab === 'tv' ? (
            <PausedNotice title="TV" />
          ) : tab === 'sale' && flashLoading ? (
            <p className="px-4 py-10 text-center text-on-surface-variant">Đang tải Flash Sale...</p>
          ) : visible.length ? (
            <div className="grid grid-cols-2 gap-[10px] px-8 sm:grid-cols-3 lg:grid-cols-6">
              {visible.map((product) => (
                <PromoProductCard
                  key={product.id}
                  product={product}
                  quota={tab === 'sale' ? flashQuotaByProduct.get(product.id) : undefined}
                />
              ))}
            </div>
          ) : (
            <p className="px-4 py-10 text-center text-on-surface-variant">
              {tab === 'sale'
                ? 'Khung này chưa có sản phẩm flash.'
                : 'Không tìm thấy sản phẩm phù hợp.'}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
