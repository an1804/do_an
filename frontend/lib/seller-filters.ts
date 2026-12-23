import {
  accessoryKindSlugFromProduct,
  accessorySubtypeSlugFromProduct,
} from '@/lib/accessory-filters'
import { sellerBrandOptionsForCategory } from '@/lib/product-brand'
import { productBrand, type ProductCategory } from '@/lib/products'
import { inventoryStockStatus, type SellerInventoryItem, type SellerProduct } from '@/lib/seller'

/** @deprecated Prefer sellerBrandOptionsForCategory(category) — kept for callers without category context */
export const SELLER_BRAND_OPTIONS = sellerBrandOptionsForCategory('')

export const SELLER_CATEGORY_FILTERS = [
  'phone',
  'laptop',
  'tablet',
  'smartwatch',
  'monitor',
  'accessory',
  'tv',
] as const

export type SellerStockFilter = 'ALL' | 'LOW' | 'OUT' | 'IN_STOCK'
export type SellerProductStatusFilter = 'ALL' | 'ACTIVE' | 'HIDDEN'

export function sellerBrandOfName(
  name: string,
  category: string,
  price = 0,
  specs: { label: string; value: string }[] = [],
) {
  return productBrand({
    id: '0',
    slug: '',
    name,
    category: category as ProductCategory,
    price,
    image: '',
    shortDescription: '',
    specs,
  })
}

export function filterSellerProducts(
  products: SellerProduct[],
  opts: {
    query?: string
    category?: string
    brand?: string
    status?: SellerProductStatusFilter
    accessoryKind?: string
    accessorySubtype?: string
  },
) {
  const q = opts.query?.trim().toLowerCase() || ''
  return products.filter((product) => {
    if (opts.category && product.category !== opts.category) return false
    if (
      opts.brand &&
      sellerBrandOfName(product.name, String(product.category), product.price, product.specs || []) !== opts.brand
    ) {
      return false
    }
    if (opts.status && opts.status !== 'ALL' && product.status !== opts.status) return false
    if (opts.category === 'accessory' || opts.accessoryKind || opts.accessorySubtype) {
      if (opts.accessoryKind) {
        const kind = accessoryKindSlugFromProduct(product)
        if (opts.accessoryKind === 'phone' && kind !== 'phone' && kind !== 'both') return false
        if (opts.accessoryKind === 'laptop' && kind !== 'laptop' && kind !== 'both') return false
      }
      if (opts.accessorySubtype && accessorySubtypeSlugFromProduct(product) !== opts.accessorySubtype) {
        return false
      }
    }
    if (!q) return true
    const hay = `${product.name} ${product.slug} ${product.shortDescription}`.toLowerCase()
    return hay.includes(q)
  })
}

export function filterSellerInventoryItems(
  items: SellerInventoryItem[],
  opts: {
    query?: string
    category?: string
    brand?: string
    stockFilter?: SellerStockFilter
  },
) {
  const q = opts.query?.trim().toLowerCase() || ''
  const stockFilter = opts.stockFilter || 'ALL'
  return items.filter((item) => {
    if (opts.category && item.category !== opts.category) return false
    if (opts.brand && sellerBrandOfName(item.productName, item.category, item.unitPrice) !== opts.brand) {
      return false
    }
    const status = item.stockStatus || inventoryStockStatus(item.stock)
    if (stockFilter !== 'ALL' && status !== stockFilter) return false
    if (!q) return true
    const hay =
      `${item.productName} ${item.productSlug} ${item.sku || ''} ${item.storage} ${item.colorName} ${item.color} ${item.id}`.toLowerCase()
    return hay.includes(q)
  })
}
