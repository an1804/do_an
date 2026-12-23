'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/product/CategoryIcons'
import ProductImage from '@/components/product/ProductImage'
import { useAuth } from '@/contexts/AuthContext'
import {
  clearRecentlyViewed,
  listRecentlyViewed,
  RECENTLY_VIEWED_EVENT,
  removeRecentlyViewed,
  setRecentlyViewedViewer,
  shouldShowRecentlyViewed,
  type RecentlyViewedItem,
} from '@/lib/recently-viewed'

const HOME_PAGE_SIZE = 4
const PRODUCT_PAGE_SIZE = 2

function formatPrice(amount: number, dong = '₫') {
  return `${Math.round(amount).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}${dong}`
}

function currentProductSlug(pathname: string | null) {
  if (!pathname) return ''
  const match = pathname.match(/^\/products\/([^/?#]+)/)
  return match ? decodeURIComponent(match[1]) : ''
}

export default function RecentlyViewedBar({ variant = 'home' }: { variant?: 'home' | 'product' }) {
  const pathname = usePathname()
  const { user, isAuthenticated, isLoading } = useAuth()
  const [items, setItems] = useState<RecentlyViewedItem[]>([])
  const [page, setPage] = useState(0)
  const productPage = variant === 'product'
  const pageSize = productPage ? PRODUCT_PAGE_SIZE : HOME_PAGE_SIZE

  const viewer = isAuthenticated ? user : null
  const visibleForViewer = shouldShowRecentlyViewed(viewer)

  const refresh = useCallback(() => {
    if (!visibleForViewer) {
      setItems([])
      return
    }
    const exclude = currentProductSlug(pathname)
    setItems(listRecentlyViewed(exclude || undefined))
  }, [pathname, visibleForViewer])

  useEffect(() => {
    if (isLoading) return
    setRecentlyViewedViewer(viewer)
  }, [isLoading, viewer])

  useEffect(() => {
    refresh()
    const onChange = () => refresh()
    window.addEventListener(RECENTLY_VIEWED_EVENT, onChange)
    window.addEventListener('storage', onChange)
    return () => {
      window.removeEventListener(RECENTLY_VIEWED_EVENT, onChange)
      window.removeEventListener('storage', onChange)
    }
  }, [refresh])

  const pageCount = Math.max(1, Math.ceil(items.length / pageSize))

  useEffect(() => {
    setPage((current) => Math.min(current, Math.max(0, pageCount - 1)))
  }, [pageCount, items.length])

  const visible = useMemo(() => {
    const start = page * pageSize
    return items.slice(start, start + pageSize)
  }, [items, page, pageSize])

  const canPrev = page > 0
  const canNext = page < pageCount - 1

  if (!visibleForViewer || items.length === 0) return null

  return (
    <section
      className={
        productPage
          ? 'relative flex w-full flex-col rounded-[12px] bg-white p-4'
          : 'relative mt-4 flex min-h-[184px] w-full flex-col justify-center rounded-lg bg-white px-7 py-5 transition-all'
      }
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2
          className={
            productPage
              ? 'font-header text-[16px] font-bold leading-6 text-[#252A31]'
              : 'font-header text-[24px] font-bold leading-9 text-[#252A31]'
          }
        >
          Sản phẩm đã xem
        </h2>
        <button
          type="button"
          onClick={() => {
            clearRecentlyViewed()
            setItems([])
            setPage(0)
          }}
          className="cursor-pointer text-[14px] text-[#667085] hover:text-[#D92D20]"
        >
          Xóa lịch sử
        </button>
      </div>

      <div className="relative">
        <div className={productPage ? 'grid grid-cols-1 gap-3' : 'grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4'}>
          {visible.map((item) => (
            <div
              key={item.slug}
              className={
                productPage
                  ? 'relative flex h-[96px] min-w-0 items-center rounded-lg border border-[#E5E7EB] bg-white px-3 py-2.5'
                  : 'relative flex h-[88px] min-w-0 items-center rounded-lg bg-[#F3F4F6] px-[5px] py-[10px] transition-all'
              }
            >
              <button
                type="button"
                aria-label={`Xóa ${item.name} khỏi lịch sử`}
                onClick={() => {
                  removeRecentlyViewed(item.slug)
                  refresh()
                }}
                className={
                  productPage
                    ? 'absolute right-2 top-2 z-[1] inline-flex size-5 cursor-pointer items-center justify-center rounded-full bg-[#98A2B3] text-white hover:bg-[#667085]'
                    : 'absolute right-2 top-2 z-[1] inline-flex size-5 cursor-pointer items-center justify-center rounded-full bg-white text-[#667085] shadow-sm hover:bg-[#FEE4E2] hover:text-[#B42318]'
                }
              >
                <svg viewBox="0 0 12 12" className="size-2.5" fill="none" aria-hidden>
                  <path d="M2.5 2.5l7 7M9.5 2.5l-7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </button>
              <Link href={`/products/${item.slug}`} className="flex h-full min-w-0 flex-1 items-center gap-3 pr-6">
                <div className="relative size-[68px] shrink-0 overflow-hidden rounded-md bg-white">
                  <ProductImage src={item.image} alt="" fill className="object-contain p-1" sizes="68px" />
                </div>
                <div className="min-w-0">
                  <p className="line-clamp-2 font-header text-[14px] leading-5 text-[#252A31]">{item.name}</p>
                  <p className="mt-1 font-header text-[16px] font-bold leading-6 text-[#D92D20]">
                    {formatPrice(item.price, productPage ? 'đ' : '₫')}
                  </p>
                </div>
              </Link>
            </div>
          ))}
        </div>

        {canPrev ? (
          <button
            type="button"
            aria-label="Trang trước"
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            className="absolute -left-3 top-1/2 z-10 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-[#252A31] shadow-card hover:bg-[#F8FAFC] sm:-left-4 sm:size-11"
          >
            <ChevronLeftIcon />
          </button>
        ) : null}

        {canNext ? (
          <button
            type="button"
            aria-label="Trang sau"
            onClick={() => setPage((p) => Math.min(pageCount - 1, p + 1))}
            className="absolute -right-3 top-1/2 z-10 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-[#252A31] shadow-card hover:bg-[#F8FAFC] sm:-right-4 sm:size-11"
          >
            <ChevronRightIcon />
          </button>
        ) : null}
      </div>
    </section>
  )
}
