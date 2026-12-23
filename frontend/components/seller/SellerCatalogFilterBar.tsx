'use client'

import {
  ACCESSORY_KINDS,
  accessorySubtypesForKind,
} from '@/lib/accessory-filters'
import { CATEGORIES } from '@/lib/products'
import { sellerBrandOptionsForCategory } from '@/lib/product-brand'
import {
  SELLER_CATEGORY_FILTERS,
  type SellerProductStatusFilter,
  type SellerStockFilter,
} from '@/lib/seller-filters'

type Props = {
  query: string
  onQueryChange: (value: string) => void
  category: string
  onCategoryChange: (value: string) => void
  brand: string
  onBrandChange: (value: string) => void
  placeholder?: string
  stockFilter?: SellerStockFilter
  onStockFilterChange?: (value: SellerStockFilter) => void
  statusFilter?: SellerProductStatusFilter
  onStatusFilterChange?: (value: SellerProductStatusFilter) => void
  accessoryKind?: string
  onAccessoryKindChange?: (value: string) => void
  accessorySubtype?: string
  onAccessorySubtypeChange?: (value: string) => void
  resultCount?: number
}

export default function SellerCatalogFilterBar({
  query,
  onQueryChange,
  category,
  onCategoryChange,
  brand,
  onBrandChange,
  placeholder = 'Tìm tên, SKU...',
  stockFilter,
  onStockFilterChange,
  statusFilter,
  onStatusFilterChange,
  accessoryKind = '',
  onAccessoryKindChange,
  accessorySubtype = '',
  onAccessorySubtypeChange,
  resultCount,
}: Props) {
  const showAccessoryFilters = category === 'accessory' && onAccessoryKindChange && onAccessorySubtypeChange
  const subtypeOptions = accessorySubtypesForKind(accessoryKind || 'all')
  const brandOptions = sellerBrandOptionsForCategory(category)

  const baseSelectCount =
    2 +
    (stockFilter !== undefined ? 1 : 0) +
    (statusFilter !== undefined ? 1 : 0) +
    (showAccessoryFilters ? 2 : 0)
  const cols = `lg:grid-cols-[minmax(0,1.5fr)_repeat(${baseSelectCount},minmax(0,1fr))]`

  return (
    <div className="space-y-2">
      <div className={`grid gap-2 ${cols}`}>
        <input
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder={placeholder}
          className="rounded-lg border border-[#E5E7EB] px-3 py-2.5 outline-none focus:border-buy-link"
        />
        <select
          value={category}
          onChange={(event) => onCategoryChange(event.target.value)}
          className="rounded-lg border border-[#E5E7EB] px-3 py-2.5 outline-none focus:border-buy-link"
        >
          <option value="">Tất cả danh mục</option>
          {CATEGORIES.filter((item) => SELLER_CATEGORY_FILTERS.includes(item.slug as (typeof SELLER_CATEGORY_FILTERS)[number])).map(
            (item) => (
              <option key={item.slug} value={item.slug}>
                {item.label}
              </option>
            ),
          )}
        </select>
        {showAccessoryFilters ? (
          <>
            <select
              value={accessoryKind}
              onChange={(event) => onAccessoryKindChange(event.target.value)}
              className="rounded-lg border border-[#E5E7EB] px-3 py-2.5 outline-none focus:border-buy-link"
            >
              <option value="">Mọi nhóm PK</option>
              {ACCESSORY_KINDS.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.label}
                </option>
              ))}
            </select>
            <select
              value={accessorySubtype}
              onChange={(event) => onAccessorySubtypeChange(event.target.value)}
              className="rounded-lg border border-[#E5E7EB] px-3 py-2.5 outline-none focus:border-buy-link"
            >
              <option value="">Mọi loại PK</option>
              {subtypeOptions.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.label}
                </option>
              ))}
            </select>
          </>
        ) : null}
        <select
          value={brand}
          onChange={(event) => onBrandChange(event.target.value)}
          className="rounded-lg border border-[#E5E7EB] px-3 py-2.5 outline-none focus:border-buy-link"
        >
          <option value="">Tất cả thương hiệu</option>
          {brandOptions.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
        {stockFilter !== undefined && onStockFilterChange ? (
          <select
            value={stockFilter}
            onChange={(event) => onStockFilterChange(event.target.value as SellerStockFilter)}
            className="rounded-lg border border-[#E5E7EB] px-3 py-2.5 outline-none focus:border-buy-link"
          >
            <option value="ALL">Tất cả tồn kho</option>
            <option value="IN_STOCK">Còn hàng (&gt; 5)</option>
            <option value="LOW">Sắp hết (1–5)</option>
            <option value="OUT">Hết hàng</option>
          </select>
        ) : null}
        {statusFilter !== undefined && onStatusFilterChange ? (
          <select
            value={statusFilter}
            onChange={(event) => onStatusFilterChange(event.target.value as SellerProductStatusFilter)}
            className="rounded-lg border border-[#E5E7EB] px-3 py-2.5 outline-none focus:border-buy-link"
          >
            <option value="ALL">Mọi trạng thái</option>
            <option value="ACTIVE">Đang bán</option>
            <option value="HIDDEN">Đã ẩn</option>
          </select>
        ) : null}
      </div>
      {typeof resultCount === 'number' ? (
        <p className="text-[12px] text-[#98A2B3]">{resultCount} kết quả khớp bộ lọc</p>
      ) : null}
    </div>
  )
}
