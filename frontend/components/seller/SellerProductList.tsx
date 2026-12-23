'use client'

import Link from 'next/link'
import { useCallback, useEffect, useMemo, useState } from 'react'
import ProductImage from '@/components/product/ProductImage'
import SellerCatalogFilterBar from '@/components/seller/SellerCatalogFilterBar'
import { accessoryAdminLabel } from '@/lib/accessory-filters'
import { laptopAdminLabel } from '@/lib/laptop-filters'
import { monitorAdminLabel } from '@/lib/monitor-filters'
import { phoneAdminLabel } from '@/lib/phone-filters'
import { smartwatchAdminLabel } from '@/lib/smartwatch-filters'
import { tabletAdminLabel } from '@/lib/tablet-filters'
import { categoryLabel, type ProductCategory } from '@/lib/products'
import { filterSellerProducts, type SellerProductStatusFilter } from '@/lib/seller-filters'
import { formatSellerPrice, listSellerProducts, sellerErrorMessage, type SellerProduct } from '@/lib/seller'

export default function SellerProductList() {
  const [products, setProducts] = useState<SellerProduct[]>([])
  const [queryInput, setQueryInput] = useState('')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [brand, setBrand] = useState('')
  const [accessoryKind, setAccessoryKind] = useState('')
  const [accessorySubtype, setAccessorySubtype] = useState('')
  const [statusFilter, setStatusFilter] = useState<SellerProductStatusFilter>('ACTIVE')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const timer = window.setTimeout(() => setQuery(queryInput.trim()), 250)
    return () => window.clearTimeout(timer)
  }, [queryInput])

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      setProducts(await listSellerProducts())
    } catch (err) {
      setError(sellerErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  const filtered = useMemo(
    () =>
      filterSellerProducts(products, {
        query,
        category,
        brand,
        status: statusFilter,
        accessoryKind,
        accessorySubtype,
      }),
    [accessoryKind, accessorySubtype, brand, category, products, query, statusFilter],
  )

  return (
    <div className="mx-auto max-w-6xl rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-header text-[18px] font-bold">Sản phẩm cửa hàng</h2>
          <p className="mt-1 text-[#667085]">
            {products.length} sản phẩm · chỉ xem (thêm/sửa/ẩn do Admin) · lọc nhóm/loại phụ kiện
          </p>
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
            setAccessoryKind('')
            setAccessorySubtype('')
          }}
          brand={brand}
          onBrandChange={setBrand}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          accessoryKind={accessoryKind}
          onAccessoryKindChange={(value) => {
            setAccessoryKind(value)
            setAccessorySubtype('')
          }}
          accessorySubtype={accessorySubtype}
          onAccessorySubtypeChange={setAccessorySubtype}
          placeholder='Tìm tên / slug... vd: "iPhone 16 Pro Max"'
          resultCount={loading ? undefined : filtered.length}
        />
      </div>

      {error ? <p className="mt-3 text-[13px] text-[#D92D20]">{error}</p> : null}

      {loading ? (
        <p className="mt-6 text-[#667085]">Đang tải sản phẩm...</p>
      ) : filtered.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-[#E5E7EB] px-4 py-10 text-center text-[#667085]">
          Không có sản phẩm khớp bộ lọc.
        </div>
      ) : (
        <ul className="mt-4 divide-y divide-[#E5E7EB]">
          {filtered.map((product) => (
            <li key={product.id} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center">
              <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-[#F2F4F7]">
                <ProductImage src={product.image} alt="" width={64} height={64} className="size-16 object-contain" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="line-clamp-1 font-medium">{product.name}</p>
                <p className="mt-0.5 text-[13px] text-[#667085]">
                  {categoryLabel(product.category as ProductCategory)}
                  {accessoryAdminLabel(product) ||
                  phoneAdminLabel(product) ||
                  laptopAdminLabel(product) ||
                  tabletAdminLabel(product) ||
                  monitorAdminLabel(product) ||
                  smartwatchAdminLabel(product)
                    ? ` · ${
                        accessoryAdminLabel(product) ||
                        phoneAdminLabel(product) ||
                        laptopAdminLabel(product) ||
                        tabletAdminLabel(product) ||
                        monitorAdminLabel(product) ||
                        smartwatchAdminLabel(product)
                      }`
                    : ''}{' '}
                  · {product.slug}
                </p>
                <p className="mt-1 font-medium text-[#D92D20]">{formatSellerPrice(product.price)}</p>
                <span
                  className={`mt-1 inline-flex rounded-full px-2 py-0.5 text-[12px] ${
                    product.status === 'ACTIVE' ? 'bg-buy-link-bg text-buy-link' : 'bg-[#F2F4F7] text-[#667085]'
                  }`}
                >
                  {product.status === 'ACTIVE' ? 'Đang bán' : 'Đã ẩn'}
                </span>
              </div>
              <Link
                href={`/products/${product.slug}`}
                className="rounded-lg border border-[#E5E7EB] px-3 py-2 hover:bg-[#F2F4F7]"
                target="_blank"
              >
                Xem
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
