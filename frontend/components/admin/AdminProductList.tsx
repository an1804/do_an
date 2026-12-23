'use client'

import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useCallback, useEffect, useMemo, useState } from 'react'
import ProductImage from '@/components/product/ProductImage'
import SellerCatalogFilterBar from '@/components/seller/SellerCatalogFilterBar'
import {
  adminErrorMessage,
  adminProductFormHref,
  adminProductListFiltersFromSearch,
  adminProductListHref,
  formatAdminPrice,
  hideAdminProduct,
  listAdminProducts,
  type AdminProduct,
  type AdminProductListFilters,
} from '@/lib/admin'
import { accessoryAdminLabel } from '@/lib/accessory-filters'
import { laptopAdminLabel } from '@/lib/laptop-filters'
import { monitorAdminLabel } from '@/lib/monitor-filters'
import { phoneAdminLabel } from '@/lib/phone-filters'
import { smartwatchAdminLabel } from '@/lib/smartwatch-filters'
import { tabletAdminLabel } from '@/lib/tablet-filters'
import { catalogDisplayPrice, categoryLabel, type Product, type ProductCategory } from '@/lib/products'
import { filterSellerProducts, type SellerProductStatusFilter } from '@/lib/seller-filters'

export default function AdminProductList() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const filters = adminProductListFiltersFromSearch(searchParams)
  const category = filters.category || ''
  const brand = filters.brand || ''
  const accessoryKind = filters.accessoryKind || ''
  const accessorySubtype = filters.accessorySubtype || ''
  const statusFilter = (filters.status || 'ACTIVE') as SellerProductStatusFilter
  const [products, setProducts] = useState<AdminProduct[]>([])
  const [queryInput, setQueryInput] = useState('')
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [busyId, setBusyId] = useState<string | null>(null)

  const replaceFilters = (patch: AdminProductListFilters) => {
    router.replace(adminProductListHref({ ...filters, ...patch }))
  }

  useEffect(() => {
    const timer = window.setTimeout(() => setQuery(queryInput.trim()), 250)
    return () => window.clearTimeout(timer)
  }, [queryInput])

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      setProducts(await listAdminProducts())
    } catch (err) {
      setError(adminErrorMessage(err))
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

  const hide = async (product: AdminProduct) => {
    if (product.status === 'HIDDEN') return
    if (!window.confirm(`Ẩn sản phẩm "${product.name}" khỏi cửa hàng?`)) return
    setBusyId(product.id)
    setError('')
    try {
      await hideAdminProduct(product.id)
      await load()
    } catch (err) {
      setError(adminErrorMessage(err))
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div className="rounded-2xl bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-header text-[18px] font-bold">Quản lý sản phẩm</h2>
          <p className="mt-1 text-[#667085]">
            {loading ? products.length : filtered.length} sản phẩm
            {category || brand ? ' · đang lọc danh mục/thương hiệu' : ' · lọc danh mục · nhóm/loại phụ kiện · hãng · trạng thái'}
          </p>
        </div>
        <Link
          href={adminProductFormHref('/admin/products/new', filters)}
          className="rounded-xl bg-buy-link px-4 py-2.5 font-semibold text-white"
        >
          + Thêm sản phẩm
        </Link>
      </div>

      <div className="mt-4">
        <SellerCatalogFilterBar
          query={queryInput}
          onQueryChange={setQueryInput}
          category={category}
          onCategoryChange={(value) =>
            replaceFilters({
              category: value,
              brand: '',
              accessoryKind: '',
              accessorySubtype: '',
            })
          }
          brand={brand}
          onBrandChange={(value) => replaceFilters({ brand: value })}
          statusFilter={statusFilter}
          onStatusFilterChange={(value) => replaceFilters({ status: value })}
          accessoryKind={accessoryKind}
          onAccessoryKindChange={(value) => replaceFilters({ accessoryKind: value, accessorySubtype: '' })}
          accessorySubtype={accessorySubtype}
          onAccessorySubtypeChange={(value) => replaceFilters({ accessorySubtype: value })}
          placeholder='Tìm tên / slug... vd: "iPhone 16 Pro Max"'
          resultCount={loading ? undefined : filtered.length}
        />
      </div>

      {error ? <p className="mt-3 text-[13px] text-[#D92D20]">{error}</p> : null}

      {loading ? (
        <p className="mt-6 text-[#667085]">Đang tải sản phẩm...</p>
      ) : products.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-[#E5E7EB] px-4 py-10 text-center text-[#667085]">
          Chưa có sản phẩm. Bấm “Thêm sản phẩm” để đăng bán.
        </div>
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
                <p className="mt-1 font-medium text-[#D92D20]">{formatAdminPrice(catalogDisplayPrice(product as Product))}</p>
                <span
                  className={`mt-1 inline-flex rounded-full px-2 py-0.5 text-[12px] ${
                    product.status === 'ACTIVE' ? 'bg-buy-link-bg text-buy-link' : 'bg-[#F2F4F7] text-[#667085]'
                  }`}
                >
                  {product.status === 'ACTIVE' ? 'Đang bán' : 'Đã ẩn'}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link
                  href={`/products/${product.slug}`}
                  className="rounded-lg border border-[#E5E7EB] px-3 py-2 hover:bg-[#F2F4F7]"
                  target="_blank"
                >
                  Xem
                </Link>
                <Link
                  href={adminProductFormHref(`/admin/products/${product.id}/edit`, filters)}
                  className="rounded-lg border border-[#E5E7EB] px-3 py-2 hover:bg-[#F2F4F7]"
                >
                  Sửa
                </Link>
                <button
                  type="button"
                  disabled={product.status === 'HIDDEN' || busyId === product.id}
                  onClick={() => void hide(product)}
                  className="cursor-pointer rounded-lg border border-[#E5E7EB] px-3 py-2 text-[#E12D39] hover:bg-[#FEF3F2] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {product.status === 'HIDDEN' ? 'Đã ẩn' : busyId === product.id ? 'Đang ẩn...' : 'Ẩn'}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
