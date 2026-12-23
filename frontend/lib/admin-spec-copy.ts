import type { AdminProduct } from '@/lib/admin'
import {
  accessoryGroupSlugFromSpecs,
  accessoryKindSlugFromProduct,
  accessorySubtypeSlugFromProduct,
  type AccessorySubtype,
} from '@/lib/accessory-filters'
import { readLaptopFormAttrs, type LaptopFormAttrs } from '@/lib/laptop-filters'
import { readMonitorFormAttrs, type MonitorFormAttrs } from '@/lib/monitor-filters'
import { readPhoneFormAttrs, type PhoneFormAttrs } from '@/lib/phone-filters'
import { brandSlugFromSpecs, brandsForCategory } from '@/lib/product-brand'
import { productBrand, type Product, type ProductCategory } from '@/lib/products'
import { readSmartwatchFormAttrs, type SmartwatchFormAttrs } from '@/lib/smartwatch-filters'
import { adminTemplateFields, splitSpecsForAdmin, type SpecRow } from '@/lib/spec-templates'
import { readTabletFormAttrs, type TabletFormAttrs } from '@/lib/tablet-filters'

export type SpecCopyPayload = {
  sourceId: string
  sourceName: string
  category: string
  brand: string
  accessoryGroup: 'phone' | 'laptop' | ''
  accessorySubtype: AccessorySubtype | ''
  phoneAttrs: PhoneFormAttrs
  laptopAttrs: LaptopFormAttrs
  tabletAttrs: TabletFormAttrs
  monitorAttrs: MonitorFormAttrs
  watchAttrs: SmartwatchFormAttrs
  templateValues: Record<string, string>
  extras: SpecRow[]
}

function asCatalogProduct(product: AdminProduct): Product {
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    category: product.category as ProductCategory,
    price: product.price,
    image: product.image,
    shortDescription: product.shortDescription,
    specs: product.specs || [],
    variants: product.variants,
  }
}

export function foldSpecCopyText(value: string) {
  return value
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/đ/gi, 'd')
    .toLowerCase()
    .trim()
}

export function specCopyBrandSlug(product: AdminProduct) {
  const fromSpec = brandSlugFromSpecs(product.specs, String(product.category))
  if (fromSpec) return fromSpec
  const inferred = productBrand(asCatalogProduct(product))
  return inferred && inferred !== 'other' ? inferred : ''
}

export function specCopySourceLabel(product: AdminProduct, showBrand: boolean) {
  if (!showBrand) return product.name
  const slug = specCopyBrandSlug(product)
  const brand = brandsForCategory(String(product.category)).find((item) => item.slug === slug)?.label
  return brand ? `${product.name} · ${brand}` : product.name
}

function accessoryGroupFromProduct(product: AdminProduct): 'phone' | 'laptop' | '' {
  const fromSpec = accessoryGroupSlugFromSpecs(product.specs)
  if (fromSpec) return fromSpec
  const kind = accessoryKindSlugFromProduct(product)
  return kind === 'phone' || kind === 'laptop' ? kind : ''
}

export const SPEC_COPY_SKIP_LABELS = new Set(['mã model'])

function filledCount(values: Array<string | string[] | undefined>) {
  return values.filter((value) => (Array.isArray(value) ? value.length > 0 : Boolean(value?.trim()))).length
}

export function specCopyFromProduct(product: AdminProduct): SpecCopyPayload {
  const category = String(product.category)
  const catalogProduct = asCatalogProduct(product)
  const accessorySubtype = category === 'accessory' ? accessorySubtypeSlugFromProduct(product) : ''
  const phoneType = category === 'phone' ? readPhoneFormAttrs(catalogProduct).type : ''
  const split = splitSpecsForAdmin(category, product.specs, accessorySubtype, phoneType)
  const allowedLabels = new Set(adminTemplateFields(category, accessorySubtype, phoneType).map((field) => field.label))
  const templateValues = Object.fromEntries(
    Object.entries(split.values).filter(
      ([label, value]) =>
        allowedLabels.has(label) && !SPEC_COPY_SKIP_LABELS.has(label.trim().toLowerCase()) && Boolean(value.trim()),
    ),
  )
  return {
    sourceId: product.id,
    sourceName: product.name,
    category,
    brand: specCopyBrandSlug(product),
    accessoryGroup: category === 'accessory' ? accessoryGroupFromProduct(product) : '',
    accessorySubtype,
    phoneAttrs: readPhoneFormAttrs(catalogProduct),
    laptopAttrs: readLaptopFormAttrs(catalogProduct),
    tabletAttrs: readTabletFormAttrs(catalogProduct),
    monitorAttrs: readMonitorFormAttrs(catalogProduct),
    watchAttrs: readSmartwatchFormAttrs(catalogProduct),
    templateValues,
    extras: split.extras,
  }
}

export function specCopyFieldCount(payload: SpecCopyPayload) {
  const templateCount = Object.values(payload.templateValues).filter((value) => value.trim()).length
  const extraCount = payload.extras.filter((row) => row.label.trim() && row.value.trim()).length
  let attrCount = 0
  if (payload.category === 'phone') {
    attrCount = filledCount([
      payload.phoneAttrs.type,
      payload.phoneAttrs.series,
      payload.phoneAttrs.ram,
      payload.phoneAttrs.screen,
      payload.phoneAttrs.resolution,
      payload.phoneAttrs.refresh,
      payload.phoneAttrs.charging,
    ])
  } else if (payload.category === 'laptop') {
    attrCount = filledCount([
      payload.laptopAttrs.types,
      payload.laptopAttrs.ram,
      payload.laptopAttrs.cpu,
      payload.laptopAttrs.screen,
      payload.laptopAttrs.gpu,
    ])
  } else if (payload.category === 'tablet') {
    attrCount = filledCount([
      payload.tabletAttrs.type,
      payload.tabletAttrs.ram,
      payload.tabletAttrs.screen,
      payload.tabletAttrs.network,
    ])
  } else if (payload.category === 'monitor') {
    attrCount = filledCount([
      payload.monitorAttrs.types,
      payload.monitorAttrs.screen,
      payload.monitorAttrs.resolution,
      payload.monitorAttrs.refresh,
      payload.monitorAttrs.panel,
    ])
  } else if (payload.category === 'smartwatch') {
    attrCount = filledCount([
      payload.watchAttrs.type,
      payload.watchAttrs.faceSize,
      payload.watchAttrs.faceShape,
      payload.watchAttrs.battery,
      payload.watchAttrs.sports,
      payload.watchAttrs.utilities,
      payload.watchAttrs.health,
      payload.watchAttrs.water,
    ])
  } else if (payload.category === 'accessory') {
    attrCount = filledCount([payload.accessoryGroup, payload.accessorySubtype])
  }
  return templateCount + extraCount + attrCount
}
