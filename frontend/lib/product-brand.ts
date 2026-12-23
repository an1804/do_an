import { ACCESSORY_BRANDS } from '@/lib/accessory-filters'
import { LAPTOP_BRANDS } from '@/lib/laptop-filters'
import { MONITOR_BRANDS } from '@/lib/monitor-filters'
import { PHONE_BRANDS } from '@/lib/phone-filters'
import { SMARTWATCH_BRANDS } from '@/lib/smartwatch-filters'
import { TABLET_BRANDS } from '@/lib/tablet-filters'
import { categoryLabel, productBrand, type Product } from '@/lib/products'

export const BRAND_SPEC_LABEL = 'Thương hiệu'

export type BrandOption = { slug: string; label: string; src?: string }

const TV_BRANDS: BrandOption[] = [
  { slug: 'samsung', label: 'Samsung' },
  { slug: 'lg', label: 'LG' },
  { slug: 'sony', label: 'Sony' },
  { slug: 'xiaomi', label: 'Xiaomi' },
  { slug: 'tcl', label: 'TCL' },
]

export function brandsForCategory(category: string): BrandOption[] {
  switch ((category || '').trim().toLowerCase()) {
    case 'phone':
      return PHONE_BRANDS
    case 'smartwatch':
      return SMARTWATCH_BRANDS
    case 'laptop':
      return LAPTOP_BRANDS
    case 'tablet':
      return TABLET_BRANDS
    case 'monitor':
      return MONITOR_BRANDS
    case 'accessory':
      return ACCESSORY_BRANDS
    case 'tv':
      return TV_BRANDS
    default:
      return PHONE_BRANDS
  }
}

export function brandLabelForSlug(category: string, slug: string) {
  return brandsForCategory(category).find((item) => item.slug === slug)?.label || slug
}

export function productCatalogSection(product: Product) {
  const categoryName = categoryLabel(product.category)
  const brand = productBrand(product)
  const brandOption = brandsForCategory(product.category).find((item) => item.slug === brand)
  const params = new URLSearchParams({ category: product.category })
  if (brandOption) params.set('brand', brandOption.slug)
  return {
    label: brandOption ? `${categoryName} ${brandOption.label}` : categoryName,
    href: `/products?${params.toString()}`,
  }
}

type SpecLike = { label: string; value: string }

export function brandSlugFromSpecs(specs: SpecLike[] | null | undefined, category = ''): string {
  const raw = (specs || [])
    .find((row) => row.label.trim().toLowerCase() === BRAND_SPEC_LABEL.toLowerCase())
    ?.value?.trim()
  if (!raw) return ''

  const lower = raw.toLowerCase()
  const cat = category.trim().toLowerCase()
  if (cat === 'tablet' && (lower === 'apple' || lower === 'iphone')) return 'ipad'
  if (cat === 'laptop' && (lower === 'apple' || lower === 'iphone')) return 'macbook'

  const options = brandsForCategory(category)
  const bySlug = options.find((item) => item.slug === lower)
  if (bySlug) return bySlug.slug
  const byLabel = options.find((item) => item.label.toLowerCase() === lower)
  if (byLabel) return byLabel.slug
  if (/^[a-z0-9-]+$/.test(lower)) return lower
  return ''
}

export function stripBrandSpec(specs: SpecLike[]) {
  return specs.filter((row) => row.label.trim().toLowerCase() !== BRAND_SPEC_LABEL.toLowerCase())
}

export function upsertBrandSpec(specs: SpecLike[], category: string, brandSlug: string) {
  const cleaned = stripBrandSpec(specs)
  const slug = brandSlug.trim().toLowerCase()
  if (!slug) return cleaned
  const label = brandLabelForSlug(category, slug) || slug
  return [{ label: BRAND_SPEC_LABEL, value: label }, ...cleaned]
}

export function sellerBrandOptionsForCategory(category: string): { value: string; label: string }[] {
  if (!category) {
    // Union of common brands when browsing all categories
    const seen = new Set<string>()
    const merged: { value: string; label: string }[] = []
    for (const cat of ['phone', 'laptop', 'tablet', 'accessory', 'monitor', 'smartwatch', 'tv']) {
      for (const item of brandsForCategory(cat)) {
        if (seen.has(item.slug)) continue
        seen.add(item.slug)
        merged.push({ value: item.slug, label: item.label })
      }
    }
    return merged
  }
  return brandsForCategory(category).map((item) => ({ value: item.slug, label: item.label }))
}
