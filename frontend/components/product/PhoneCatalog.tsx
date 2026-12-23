'use client'

import { useEffect, useMemo, useState } from 'react'
import PhoneFilterModal from '@/components/product/PhoneFilterModal'
import PhoneFilters from '@/components/product/PhoneFilters'
import PhoneSortBar from '@/components/product/PhoneSortBar'
import ProductCard from '@/components/product/ProductCard'
import {
  EMPTY_PHONE_FILTERS,
  PHONE_BRANDS,
  applyPhoneFilters,
  filtersFromPhoneQuery,
  phoneBrandChipLabel,
  phoneSeriesLabel,
  seriesForBrand,
  type PhoneFilterState,
} from '@/lib/phone-filters'
import { sortProducts, type Product } from '@/lib/products'

const PAGE_SIZE = 60

function hasActiveFilters(filters: PhoneFilterState) {
  return (
    filters.types.length +
      filters.rams.length +
      (filters.screens?.length || 0) +
      filters.resolutions.length +
      filters.refresh.length +
      filters.storages.length +
      filters.charging.length +
      (filters.batteries?.length || 0) >
      0 ||
    filters.priceKey !== '' ||
    filters.priceMin !== EMPTY_PHONE_FILTERS.priceMin ||
    filters.priceMax !== EMPTY_PHONE_FILTERS.priceMax
  )
}

function writePhoneUrl(filters: PhoneFilterState, sort: string) {
  const params = new URLSearchParams({ category: 'phone' })
  const brand = filters.brands.length === 1 ? filters.brands[0] : ''
  if (brand) params.set('brand', brand)
  if (brand && filters.series && seriesForBrand(brand).some((item) => item.slug === filters.series)) {
    params.set('type', filters.series)
  }
  if (sort && sort !== 'featured') params.set('sort', sort)
  window.history.replaceState(null, '', `/products?${params.toString()}`)
}

function FilterButton({ active, onClick }: { active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex h-9 shrink-0 cursor-pointer items-center gap-1 rounded-[8px] bg-slot-track px-[6px] font-header text-[13px] font-medium text-[#252A31] ${
        active ? 'ring-1 ring-buy-link text-buy-link' : ''
      }`}
    >
      <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M2.5 4.5h11M4.5 8h7M6.5 11.5h3" />
      </svg>
      Lọc
    </button>
  )
}

export default function PhoneCatalog({
  products,
  brand,
  series = '',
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
  const [applied, setApplied] = useState<PhoneFilterState>(() => filtersFromPhoneQuery(brand, series))
  const [draft, setDraft] = useState<PhoneFilterState>(() => filtersFromPhoneQuery(brand, series))

  const selectedBrand = applied.brands.length === 1 ? applied.brands[0] : ''
  const brandSeries = seriesForBrand(selectedBrand)
  const showSeriesBar = brandSeries.length > 0
  const filtered = useMemo(() => applyPhoneFilters(products, applied), [products, applied])
  const sorted = useMemo(() => sortProducts(filtered, sort), [filtered, sort])
  const shown = sorted.slice(0, visible)
  const remaining = Math.max(0, sorted.length - shown.length)
  const draftCount = useMemo(() => applyPhoneFilters(products, draft).length, [products, draft])

  useEffect(() => {
    const next = filtersFromPhoneQuery(brand, series)
    setApplied(next)
    setDraft(next)
    setVisible(PAGE_SIZE)
  }, [brand, series, products])

  useEffect(() => {
    setVisible(PAGE_SIZE)
  }, [sort, applied])

  function applyFilters(next: PhoneFilterState) {
    const brandSlug = next.brands.length === 1 ? next.brands[0] : ''
    const seriesSlug =
      brandSlug && seriesForBrand(brandSlug).some((item) => item.slug === next.series) ? next.series : ''
    const sanitized = { ...next, series: seriesSlug }
    setApplied(sanitized)
    setDraft(sanitized)
    setVisible(PAGE_SIZE)
    writePhoneUrl(sanitized, sort)
  }

  function openFilter() {
    setDraft(applied)
    setOpen(true)
  }

  return (
    <>
      {showSeriesBar ? (
        <div className="flex w-full flex-col gap-2">
          <div className="flex w-full flex-wrap items-center gap-2 py-0.5">
            <FilterButton active={hasActiveFilters(applied)} onClick={openFilter} />
            <button
              type="button"
              onClick={() => applyFilters({ ...applied, brands: [], series: '' })}
              className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1 rounded-full bg-slot-track px-3 font-header text-[13px] font-medium text-[#252A31]"
            >
              {phoneBrandChipLabel(selectedBrand)}
              <span className="text-[15px] leading-none text-on-surface-variant" aria-hidden>
                ×
              </span>
            </button>
            {applied.series ? (
              <button
                type="button"
                onClick={() => applyFilters({ ...applied, series: '' })}
                className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1 rounded-full bg-slot-track px-3 font-header text-[13px] font-medium text-[#252A31]"
              >
                {phoneSeriesLabel(selectedBrand, applied.series)}
                <span className="text-[15px] leading-none text-on-surface-variant" aria-hidden>
                  ×
                </span>
              </button>
            ) : null}
            <button
              type="button"
              onClick={() => applyFilters(EMPTY_PHONE_FILTERS)}
              className="shrink-0 cursor-pointer font-header text-[13px] font-medium text-buy-link hover:underline"
            >
              Xóa tất cả
            </button>
          </div>
          <div className="-mx-0.5 flex w-full items-center gap-2 overflow-x-auto overscroll-x-contain px-0.5 py-0.5 [scrollbar-width:none] [touch-action:pan-x] [&::-webkit-scrollbar]:hidden">
            {brandSeries.map((item) => {
              const selected = applied.series === item.slug
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => applyFilters({ ...applied, series: selected ? '' : item.slug })}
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
        </div>
      ) : (
        <PhoneFilters
          category="phone"
          brands={PHONE_BRANDS}
          brand={selectedBrand}
          sort={sort}
          active={hasActiveFilters(applied)}
          onOpenFilter={openFilter}
          onBrandClick={(slug) => applyFilters(filtersFromPhoneQuery(slug))}
        />
      )}
      <PhoneSortBar
        category="phone"
        brand={selectedBrand}
        extra={showSeriesBar ? applied.series : ''}
        sort={sort}
        onSortChange={setSort}
      />
      {sorted.length === 0 ? (
        <p className="px-4 py-16 text-center font-header text-[14px] text-on-surface-variant">
          Không tìm thấy sản phẩm phù hợp.
        </p>
      ) : (
        <>
          <div className="grid w-full auto-rows-[560.6px] grid-cols-5 content-start gap-[10px]">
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
              Xem thêm {remaining} Điện thoại
              <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M2 4.5 6 8.5 10 4.5" />
              </svg>
            </button>
          ) : null}
        </>
      )}
      <PhoneFilterModal
        open={open}
        draft={draft}
        resultCount={draftCount}
        onChange={setDraft}
        onClose={() => setOpen(false)}
        onClear={() => setDraft(EMPTY_PHONE_FILTERS)}
        onApply={() => {
          applyFilters(draft)
          setOpen(false)
        }}
      />
    </>
  )
}
