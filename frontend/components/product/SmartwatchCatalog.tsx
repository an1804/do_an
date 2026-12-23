'use client'

import Image from 'next/image'
import { useEffect, useMemo, useRef, useState } from 'react'
import PhoneSortBar from '@/components/product/PhoneSortBar'
import ProductCard from '@/components/product/ProductCard'
import SmartwatchFilterModal from '@/components/product/SmartwatchFilterModal'
import {
  EMPTY_SMARTWATCH_FILTERS,
  SMARTWATCH_BRANDS,
  applySmartwatchFilters,
  filtersFromBrand,
  hasActiveSmartwatchFilters,
  seriesForBrand,
  smartwatchBrandLabel,
  type SmartwatchFilterState,
} from '@/lib/smartwatch-filters'
import { sortProducts, type Product } from '@/lib/products'

const PAGE_SIZE = 60
const PRODUCTS_SECTION_ID = 'smartwatch-products'

function writeUrl(filters: SmartwatchFilterState, sort: string) {
  const params = new URLSearchParams({ category: 'smartwatch' })
  const brand = filters.brands[0] || ''
  if (brand) params.set('brand', brand)
  if (filters.series) params.set('type', filters.series)
  if (sort && sort !== 'featured') params.set('sort', sort)
  window.history.replaceState(null, '', `/products?${params.toString()}`)
}

function scrollToProducts() {
  const el = document.getElementById(PRODUCTS_SECTION_ID)
  if (!el) return
  // Wait a frame so filter chips / series row paint before scrolling.
  window.requestAnimationFrame(() => {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  })
}

export default function SmartwatchCatalog({
  products,
  brand: initialBrand,
  series: initialSeries = '',
  sort: initialSort,
}: {
  products: Product[]
  brand: string
  series?: string
  sort: string
}) {
  const [sort, setSort] = useState(initialSort)
  const [visible, setVisible] = useState(PAGE_SIZE)
  const [open, setOpen] = useState(false)
  const [applied, setApplied] = useState<SmartwatchFilterState>(() => filtersFromBrand(initialBrand, initialSeries))
  const [draft, setDraft] = useState<SmartwatchFilterState>(() => filtersFromBrand(initialBrand, initialSeries))
  const didAutoScroll = useRef(false)

  useEffect(() => {
    const next = filtersFromBrand(initialBrand, initialSeries)
    setApplied(next)
    setDraft(next)
    setSort(initialSort)
    setVisible(PAGE_SIZE)
  }, [initialBrand, initialSeries, initialSort, products])

  useEffect(() => {
    if (didAutoScroll.current) return
    if (!initialBrand) return
    didAutoScroll.current = true
    scrollToProducts()
  }, [initialBrand])

  const brand = applied.brands[0] || ''
  const brandSeries = useMemo(() => seriesForBrand(brand), [brand])
  const filtered = useMemo(() => applySmartwatchFilters(products, applied), [products, applied])
  const draftCount = useMemo(() => applySmartwatchFilters(products, draft).length, [products, draft])
  const sorted = useMemo(() => sortProducts(filtered, sort), [filtered, sort])
  const shown = sorted.slice(0, visible)
  const remaining = Math.max(0, sorted.length - shown.length)
  const active = hasActiveSmartwatchFilters(applied)

  const selectBrand = (slug: string) => {
    const nextBrand = brand === slug ? '' : slug
    const next = filtersFromBrand(nextBrand)
    setApplied(next)
    setDraft(next)
    setVisible(PAGE_SIZE)
    writeUrl(next, sort)
    if (nextBrand) scrollToProducts()
  }

  const clearAll = () => {
    setApplied(EMPTY_SMARTWATCH_FILTERS)
    setDraft(EMPTY_SMARTWATCH_FILTERS)
    setVisible(PAGE_SIZE)
    writeUrl(EMPTY_SMARTWATCH_FILTERS, sort)
  }

  const selectSeries = (slug: string) => {
    const nextSeries = applied.series === slug ? '' : slug
    const next = { ...applied, series: nextSeries }
    setApplied(next)
    setDraft(next)
    setVisible(PAGE_SIZE)
    writeUrl(next, sort)
    scrollToProducts()
  }

  return (
    <div className="flex w-full flex-col gap-5">
      <section className="w-full">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="font-header text-[18px] font-bold text-[#252A31]">Thương hiệu nổi bật</h2>
          <button
            type="button"
            onClick={clearAll}
            className="inline-flex cursor-pointer items-center gap-0.5 font-header text-[14px] font-medium text-buy-link hover:underline"
          >
            Xem tất cả
            <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              <path d="M4.5 2.5 8 6 4.5 9.5" />
            </svg>
          </button>
        </div>
        <div className="rounded-xl border border-[#E5E7EB] bg-white p-3 sm:p-4">
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7">
            {SMARTWATCH_BRANDS.map((item) => {
              const selected = brand === item.slug
              return (
                <button
                  key={item.slug}
                  type="button"
                  aria-label={item.label}
                  aria-pressed={selected}
                  onClick={() => selectBrand(item.slug)}
                  className={`flex h-12 cursor-pointer items-center justify-center rounded-lg border bg-white px-2 transition ${
                    selected
                      ? 'border-buy-link ring-1 ring-buy-link'
                      : 'border-[#E5E7EB] hover:border-[#D0D5DD]'
                  }`}
                >
                  <Image
                    src={item.src}
                    alt={item.label}
                    width={90}
                    height={24}
                    className="h-6 w-[90px] object-contain"
                    unoptimized
                  />
                </button>
              )
            })}
          </div>
        </div>
      </section>

      <div className="relative w-full overflow-hidden rounded-xl">
        <Image
          src="/banners/smartwatch-promo.png"
          alt="Mới ra mắt — Diện mạo bắt mắt, công nghệ bắt trend"
          width={1200}
          height={280}
          className="h-auto w-full object-cover"
          unoptimized
          priority
        />
      </div>

      <div
        id={PRODUCTS_SECTION_ID}
        className="w-full scroll-mt-28 rounded-lg bg-white px-4 pb-4 pt-3 sm:scroll-mt-32"
      >
        <div className="mb-1 flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setDraft(applied)
                setOpen(true)
              }}
              className={`flex h-9 cursor-pointer items-center gap-1 rounded-[8px] bg-slot-track px-[6px] font-header text-[13px] font-medium text-[#252A31] ${
                active ? 'ring-1 ring-buy-link text-buy-link' : ''
              }`}
            >
              <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                <path d="M2.5 4.5h11M4.5 8h7M6.5 11.5h3" />
              </svg>
              Lọc
            </button>
            {brand ? (
              <>
                <button
                  type="button"
                  onClick={clearAll}
                  className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-full bg-slot-track px-3 font-header text-[13px] font-medium text-[#252A31]"
                >
                  {smartwatchBrandLabel(brand)}
                  <span className="text-[15px] leading-none text-on-surface-variant" aria-hidden>
                    ×
                  </span>
                </button>
                <button
                  type="button"
                  onClick={clearAll}
                  className="cursor-pointer font-header text-[13px] font-medium text-buy-link hover:underline"
                >
                  Xóa tất cả
                </button>
              </>
            ) : null}
          </div>

          {brand && brandSeries.length > 0 ? (
            <div className="-mx-0.5 flex w-full items-center gap-2 overflow-x-auto overscroll-x-contain px-0.5 py-0.5 [scrollbar-width:none] [touch-action:pan-x] [&::-webkit-scrollbar]:hidden">
              {brandSeries.map((item) => {
                const selected = applied.series === item.slug
                return (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => selectSeries(item.slug)}
                    className={`h-9 shrink-0 cursor-pointer rounded-full border px-3 font-header text-[13px] ${
                      selected
                        ? 'border-buy-link bg-buy-link-bg text-buy-link'
                        : 'border-[#E5E7EB] bg-white text-[#333333] hover:border-[#D0D5DD]'
                    }`}
                  >
                    {item.label}
                  </button>
                )
              })}
            </div>
          ) : null}

          <PhoneSortBar
            category="smartwatch"
            brand={brand}
            extra={applied.series}
            sort={sort}
            onSortChange={(next) => {
              setSort(next)
              setVisible(PAGE_SIZE)
            }}
          />
        </div>

        {sorted.length === 0 ? (
          <p className="px-4 py-16 text-center font-header text-[14px] text-on-surface-variant">
            Không tìm thấy sản phẩm phù hợp.
          </p>
        ) : (
          <>
            <div className="grid w-full auto-rows-[560.6px] grid-cols-2 content-start gap-[10px] sm:grid-cols-3 lg:grid-cols-5">
              {shown.map((product) => (
                <div
                  key={product.id}
                  className="flex h-full w-full flex-col overflow-hidden rounded-[6px] border border-outline bg-white p-[10px] text-start !font-normal transition-shadow duration-200 hover:shadow-card"
                >
                  <ProductCard product={product} listing />
                </div>
              ))}
            </div>
            {remaining > 0 ? (
              <button
                type="button"
                onClick={() => setVisible((count) => count + PAGE_SIZE)}
                className="relative mx-auto mt-4 flex h-[47px] cursor-pointer items-center justify-center gap-1 overflow-hidden rounded-lg bg-buy-link px-10 py-3 font-header text-[14px] font-medium text-white transition hover:bg-buy-link/90"
              >
                Xem thêm {remaining} Smartwatch
                <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                  <path d="M2 4.5 6 8.5 10 4.5" />
                </svg>
              </button>
            ) : null}
          </>
        )}
      </div>

      <SmartwatchFilterModal
        open={open}
        draft={draft}
        resultCount={draftCount}
        onChange={setDraft}
        onClose={() => setOpen(false)}
        onClear={() => setDraft(EMPTY_SMARTWATCH_FILTERS)}
        onApply={() => {
          setApplied(draft)
          setVisible(PAGE_SIZE)
          setOpen(false)
          writeUrl(draft, sort)
          scrollToProducts()
        }}
      />
    </div>
  )
}
