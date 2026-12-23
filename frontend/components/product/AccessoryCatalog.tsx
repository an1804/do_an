'use client'

import Image from 'next/image'
import { useEffect, useMemo, useState } from 'react'
import PhoneSortBar from '@/components/product/PhoneSortBar'
import ProductCard from '@/components/product/ProductCard'
import {
  ACCESSORY_BRANDS,
  ACCESSORY_KINDS,
  accessorySubtypesForKind,
  filterAccessories,
} from '@/lib/accessory-filters'
import { sortProducts, type Product } from '@/lib/products'

const PAGE_SIZE = 60

function hrefFor(kind: string, brand: string, sort: string, subtype = '') {
  const params = new URLSearchParams({ category: 'accessory' })
  if (kind) params.set('type', kind)
  if (subtype) params.set('sub', subtype)
  if (brand) params.set('brand', brand)
  if (sort && sort !== 'featured') params.set('sort', sort)
  return `/products?${params.toString()}`
}

function normalizeKind(value: string) {
  return value === 'phone' || value === 'laptop' ? value : ''
}

export default function AccessoryCatalog({
  products,
  type,
  sub: initialSub,
  brand: initialBrand,
  sort: initialSort,
}: {
  products: Product[]
  type: string
  sub: string
  brand: string
  sort: string
}) {
  const [kind, setKind] = useState(() => normalizeKind(type))
  const [subtype, setSubtype] = useState(initialSub)
  const [brand, setBrand] = useState(initialBrand)
  const [sort, setSort] = useState(initialSort)
  const [visible, setVisible] = useState(PAGE_SIZE)

  const subtypes = accessorySubtypesForKind(kind)
  const activeSubtype = subtypes.some((item) => item.slug === subtype) ? subtype : ''

  useEffect(() => {
    setKind(normalizeKind(type))
  }, [type])

  useEffect(() => {
    setSubtype(initialSub)
  }, [initialSub])

  useEffect(() => {
    setBrand(initialBrand)
  }, [initialBrand])

  useEffect(() => {
    setSort(initialSort)
  }, [initialSort])

  const filtered = useMemo(
    () => filterAccessories(products, kind || 'all', brand, activeSubtype),
    [products, kind, brand, activeSubtype],
  )
  const sorted = useMemo(() => sortProducts(filtered, sort), [filtered, sort])
  const shown = sorted.slice(0, visible)
  const remaining = Math.max(0, sorted.length - shown.length)

  useEffect(() => {
    setVisible(PAGE_SIZE)
  }, [kind, brand, sort, activeSubtype, products])

  const writeUrl = (nextKind: string, nextBrand: string, nextSort: string, nextSubtype: string) => {
    window.history.replaceState(null, '', hrefFor(nextKind, nextBrand, nextSort, nextSubtype))
  }

  const selectKind = (next: string) => {
    const normalized = normalizeKind(next)
    setKind(normalized)
    setSubtype('')
    setVisible(PAGE_SIZE)
    writeUrl(normalized, brand, sort, '')
  }

  const selectSubtype = (next: string) => {
    setSubtype(next)
    setVisible(PAGE_SIZE)
    writeUrl(kind, brand, sort, next)
  }

  const selectBrand = (slug: string) => {
    const next = brand === slug ? '' : slug
    setBrand(next)
    setVisible(PAGE_SIZE)
    writeUrl(kind, next, sort, activeSubtype)
  }

  return (
    <>
      <div className="flex flex-wrap gap-2 border-b border-[#E5E7EB] px-1 pb-3">
        <button
          type="button"
          onClick={() => selectKind('')}
          className={`cursor-pointer rounded-md px-3 py-2 font-header text-[14px] ${
            !kind ? 'bg-primary-container font-semibold text-sale' : 'text-on-surface-variant hover:text-[#252A31]'
          }`}
        >
          Tất cả
        </button>
        {ACCESSORY_KINDS.map((item) => (
          <button
            key={item.slug}
            type="button"
            onClick={() => selectKind(item.slug)}
            className={`cursor-pointer rounded-md px-3 py-2 font-header text-[14px] ${
              kind === item.slug
                ? 'bg-primary-container font-semibold text-sale'
                : 'text-on-surface-variant hover:text-[#252A31]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap gap-2 px-1">
        <button
          type="button"
          onClick={() => selectSubtype('')}
          className={`cursor-pointer rounded-full border px-3 py-1.5 font-header text-[13px] ${
            !activeSubtype
              ? 'border-[#111827] bg-[#111827] text-white'
              : 'border-[#E5E7EB] text-[#667085] hover:border-[#111827] hover:text-[#111827]'
          }`}
        >
          Tất cả loại
        </button>
        {subtypes.map((item) => (
          <button
            key={`${kind}-${item.slug}`}
            type="button"
            onClick={() => selectSubtype(item.slug)}
            className={`cursor-pointer rounded-full border px-3 py-1.5 font-header text-[13px] ${
              activeSubtype === item.slug
                ? 'border-buy-link bg-buy-link-bg text-buy-link'
                : 'border-[#E5E7EB] text-[#667085] hover:border-buy-link hover:text-buy-link'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="-mx-0.5 mt-3 flex w-full items-center gap-[10px] overflow-x-auto overscroll-x-contain px-0.5 py-0.5 [scrollbar-width:none] [touch-action:pan-x] [&::-webkit-scrollbar]:hidden">
        {ACCESSORY_BRANDS.map((item) => {
          const selected = brand === item.slug
          return (
            <button
              key={item.slug}
              type="button"
              aria-label={item.label}
              onClick={() => selectBrand(item.slug)}
              className={`flex h-9 shrink-0 cursor-pointer items-center justify-center rounded-[8px] bg-slot-track px-[6px] ${
                selected ? 'ring-1 ring-[#252A31]/20' : ''
              }`}
            >
              {item.src ? (
                <Image
                  src={item.src}
                  alt={item.label}
                  width={63}
                  height={20}
                  className="h-5 w-[62.5px] object-contain"
                  unoptimized
                />
              ) : (
                <span className="px-2 font-header text-[13px] font-medium text-[#252A31]">{item.label}</span>
              )}
            </button>
          )
        })}
      </div>

      <PhoneSortBar
        category="accessory"
        brand={brand}
        extra={kind}
        sub={activeSubtype}
        sort={sort}
        onSortChange={(next) => {
          setSort(next)
          writeUrl(kind, brand, next, activeSubtype)
        }}
      />

      {sorted.length === 0 ? (
        <p className="px-4 py-16 text-center font-header text-[14px] text-on-surface-variant">
          Không tìm thấy sản phẩm phù hợp.
        </p>
      ) : (
        <>
          <div className="grid w-full auto-rows-[560.6px] grid-cols-2 content-start gap-[10px] sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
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
              Xem thêm {remaining} phụ kiện
              <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M2 4.5 6 8.5 10 4.5" />
              </svg>
            </button>
          ) : null}
        </>
      )}
    </>
  )
}
