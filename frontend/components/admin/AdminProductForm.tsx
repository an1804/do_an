'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'
import {
  adminErrorMessage,
  adminProductListFiltersFromProduct,
  adminProductListHref,
  adminProductReturnHref,
  createAdminProduct,
  listAdminProducts,
  slugifyProductName,
  updateAdminProduct,
  uploadAdminImage,
  type AdminProduct,
} from '@/lib/admin'
import {
  foldSpecCopyText,
  specCopyBrandSlug,
  specCopyFieldCount,
  specCopyFromProduct,
  specCopySourceLabel,
} from '@/lib/admin-spec-copy'
import {
  ACCESSORY_KINDS,
  accessoryGroupSlugFromSpecs,
  accessorySubtypesForKind,
  accessorySubtypeSlugFromProduct,
  upsertAccessorySpecs,
  type AccessorySubtype,
} from '@/lib/accessory-filters'
import {
  CHARGING_OPTIONS,
  EMPTY_PHONE_FORM_ATTRS,
  PHONE_TYPES,
  ramOptionsForPhoneType,
  REFRESH_OPTIONS,
  resolutionOptionsForPhoneType,
  screenSizeOptionsForPhoneType,
  storageOptionsForPhoneType,
  phoneChargesFromSpec,
  readPhoneFormAttrs,
  seriesForBrand,
  seriesForBrandOnly,
  upsertPhoneSpecs,
  type PhoneFormAttrs,
} from '@/lib/phone-filters'
import {
  CPU_OPTIONS,
  EMPTY_LAPTOP_FORM_ATTRS,
  GPU_OPTIONS,
  LAPTOP_TYPES,
  RAM_OPTIONS as LAPTOP_RAM_OPTIONS,
  SCREEN_OPTIONS as LAPTOP_SCREEN_OPTIONS,
  STORAGE_OPTIONS as LAPTOP_STORAGE_OPTIONS,
  readLaptopFormAttrs,
  upsertLaptopSpecs,
  type LaptopFormAttrs,
} from '@/lib/laptop-filters'
import {
  EMPTY_MONITOR_FORM_ATTRS,
  MONITOR_TYPES,
  PANEL_OPTIONS,
  REFRESH_OPTIONS as MONITOR_REFRESH_OPTIONS,
  RESOLUTION_OPTIONS as MONITOR_RESOLUTION_OPTIONS,
  SCREEN_OPTIONS as MONITOR_SCREEN_OPTIONS,
  readMonitorFormAttrs,
  upsertMonitorSpecs,
  type MonitorFormAttrs,
} from '@/lib/monitor-filters'
import {
  EMPTY_TABLET_FORM_ATTRS,
  NETWORK_OPTIONS,
  RAM_OPTIONS as TABLET_RAM_OPTIONS,
  SCREEN_OPTIONS as TABLET_SCREEN_OPTIONS,
  STORAGE_OPTIONS as TABLET_STORAGE_OPTIONS,
  TABLET_TYPES,
  readTabletFormAttrs,
  upsertTabletSpecs,
  type TabletFormAttrs,
} from '@/lib/tablet-filters'
import {
  brandSlugFromSpecs,
  brandsForCategory,
  upsertBrandSpec,
} from '@/lib/product-brand'
import { CATEGORIES, productBrand, sortStorages, type ProductCategory } from '@/lib/products'
import {
  adminTemplateFields,
  mergeAdminSpecs,
  specGroupsFor,
  splitSpecsForAdmin,
} from '@/lib/spec-templates'
import type { UpsertSellerProductInput } from '@/lib/seller'
import {
  BATTERY_OPTIONS,
  EMPTY_SMARTWATCH_FORM_ATTRS,
  FACE_SHAPE_OPTIONS,
  FACE_SIZE_OPTIONS,
  HEALTH_OPTIONS,
  PRODUCT_TYPES,
  SPORT_OPTIONS,
  UTILITY_OPTIONS,
  WATER_OPTIONS,
  readSmartwatchFormAttrs,
  toggleSmartwatchAttr,
  upsertSmartwatchSpecs,
  type SmartwatchFormAttrs,
} from '@/lib/smartwatch-filters'

type SpecRow = { label: string; value: string }

const inputClass =
  'mt-1 w-full rounded-lg border border-[#E5E7EB] px-3 py-2.5 outline-none focus:border-buy-link'

function digitsOnly(value: string) {
  return value.replace(/\D/g, '')
}

function parseAmount(value: string) {
  const amount = Number(digitsOnly(value))
  return amount > 0 ? amount : 0
}

function roundVnd(amount: number) {
  return Math.max(1000, Math.round(amount / 1000) * 1000)
}

function clampPercentInput(value: string) {
  const next = digitsOnly(value)
  if (!next) return ''
  return String(Math.min(99, Number(next)))
}

function saleFromOriginal(original: number, percent: number) {
  if (original < 1) return 0
  const safePercent = Math.min(99, Math.max(0, percent))
  return roundVnd((original * (100 - safePercent)) / 100)
}

function percentFromPrices(sale: number, original: number) {
  if (original <= 0 || sale <= 0 || original <= sale) return ''
  return String(Math.round((1 - sale / original) * 100))
}

function isPreviewableImage(value: string) {
  const src = value.trim()
  return (
    /^https?:\/\//i.test(src) ||
    src.startsWith('/products/') ||
    src.startsWith('/uploads/')
  )
}

function initialAccessoryGroup(product?: AdminProduct) {
  if (!product || product.category !== 'accessory') return ''
  return accessoryGroupSlugFromSpecs(product.specs) || ''
}

function initialAccessorySubtype(product?: AdminProduct): AccessorySubtype | '' {
  if (!product || product.category !== 'accessory') return ''
  return accessorySubtypeSlugFromProduct(product)
}

type VariantColor = { id: string; hex: string; name: string; image: string }

const DEFAULT_VARIANT_COLORS: Omit<VariantColor, 'id'>[] = [
  { hex: '#1A1A1A', name: 'Đen', image: '' },
  { hex: '#C0C0C0', name: 'Bạc', image: '' },
]

const COLOR_NAME_HEX: Record<string, string> = {
  den: '#1A1A1A',
  black: '#1A1A1A',
  trang: '#FFFFFF',
  white: '#FFFFFF',
  'mau trang': '#FFFFFF',
  bac: '#C0C0C0',
  silver: '#C0C0C0',
  xam: '#8A8A8A',
  gray: '#8A8A8A',
  grey: '#8A8A8A',
  xanh: '#2F6FED',
  blue: '#2F6FED',
  'xanh duong': '#2F6FED',
  'xanh la': '#22C55E',
  green: '#22C55E',
  do: '#E2231A',
  red: '#E2231A',
  vang: '#C5A46E',
  gold: '#C5A46E',
  yellow: '#F5C518',
  hong: '#E8B4B8',
  pink: '#E8B4B8',
  tim: '#7C3AED',
  purple: '#7C3AED',
  cam: '#F97316',
  orange: '#F97316',
  nau: '#8B5E3C',
  brown: '#8B5E3C',
  titan: '#D9D4CE',
  titanium: '#D9D4CE',
}

function newColorId() {
  return `color-${Math.random().toString(36).slice(2, 10)}`
}

function foldColorName(value: string) {
  return value
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/đ/gi, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

function hexForColorName(name: string) {
  const folded = foldColorName(name)
  if (!folded) return ''
  if (COLOR_NAME_HEX[folded]) return COLOR_NAME_HEX[folded]
  const keys = Object.keys(COLOR_NAME_HEX).sort((a, b) => b.length - a.length)
  const matched = keys.find((key) => folded === key || folded.startsWith(`${key} `) || folded.endsWith(` ${key}`))
  return matched ? COLOR_NAME_HEX[matched] : ''
}

function normalizeHex(value: string) {
  const raw = value.trim()
  if (!raw) return ''
  const withHash = raw.startsWith('#') ? raw : `#${raw}`
  if (/^#[0-9a-fA-F]{3}$/.test(withHash)) {
    return `#${withHash[1]}${withHash[1]}${withHash[2]}${withHash[2]}${withHash[3]}${withHash[3]}`.toUpperCase()
  }
  if (/^#[0-9a-fA-F]{6}$/.test(withHash)) return withHash.toUpperCase()
  return raw
}

function isValidHex(value: string) {
  return /^#[0-9A-F]{6}$/.test(normalizeHex(value))
}

function pickerHex(value: string) {
  return isValidHex(value) ? normalizeHex(value) : '#FFFFFF'
}

function uniqueStorages(product?: AdminProduct) {
  return sortStorages([...new Set((product?.variants || []).map((row) => row.storage).filter(Boolean))])
}

function initialStorages(product?: AdminProduct) {
  const fromVariants = uniqueStorages(product)
  if (fromVariants.length > 0) return fromVariants
  if (!product) return [] as string[]
  if (product.category === 'phone') return readPhoneFormAttrs(product).storage ? [readPhoneFormAttrs(product).storage] : []
  if (product.category === 'laptop') return readLaptopFormAttrs(product).storage ? [readLaptopFormAttrs(product).storage] : []
  if (product.category === 'tablet') return readTabletFormAttrs(product).storage ? [readTabletFormAttrs(product).storage] : []
  return [] as string[]
}

function initialStoragePrices(product?: AdminProduct) {
  const prices: Record<string, string> = {}
  for (const storage of initialStorages(product)) {
    const rows = (product?.variants || []).filter((row) => row.storage === storage)
    const min = rows.length ? Math.min(...rows.map((row) => row.unitPrice)) : product?.price || 0
    prices[storage] = min ? String(min) : ''
  }
  return prices
}

function initialStorageOriginals(product?: AdminProduct) {
  const originals: Record<string, string> = {}
  for (const storage of initialStorages(product)) {
    const rows = (product?.variants || []).filter((row) => row.storage === storage)
    const fromVariant = rows
      .map((row) => row.originalPrice)
      .filter((value): value is number => typeof value === 'number' && value > 0)
    const sale = rows.length ? Math.min(...rows.map((row) => row.unitPrice)) : product?.price || 0
    const original = fromVariant.length
      ? Math.max(...fromVariant)
      : product?.originalPrice && product.originalPrice > sale
        ? product.originalPrice
        : 0
    originals[storage] = original ? String(original) : ''
  }
  return originals
}

function initialStoragePercents(product?: AdminProduct) {
  const percents: Record<string, string> = {}
  const prices = initialStoragePrices(product)
  const originals = initialStorageOriginals(product)
  for (const storage of initialStorages(product)) {
    percents[storage] = percentFromPrices(parseAmount(prices[storage] || ''), parseAmount(originals[storage] || ''))
  }
  return percents
}

function initialColors(product?: AdminProduct): VariantColor[] {
  const seen = new Set<string>()
  const colors: VariantColor[] = []
  for (const row of product?.variants || []) {
    const hex = row.color?.trim()
    if (!hex || seen.has(hex.toLowerCase())) continue
    seen.add(hex.toLowerCase())
    colors.push({ id: newColorId(), hex, name: row.colorName || hex, image: row.image?.trim() || '' })
  }
  return colors.length > 0 ? colors : DEFAULT_VARIANT_COLORS.map((item) => ({ ...item, id: newColorId() }))
}

function stockFor(product: AdminProduct | undefined, storage: string, color: string, colorName?: string) {
  return product?.variants?.find(
    (row) =>
      row.storage === storage &&
      (row.color === color || (colorName ? row.colorName === colorName : false)),
  )?.stock
}

function initialBrandSlug(product?: AdminProduct) {
  if (!product) return ''
  const fromSpec = brandSlugFromSpecs(product.specs, product.category)
  if (fromSpec) return fromSpec
  const inferred = productBrand({
    id: product.id,
    slug: product.slug,
    name: product.name,
    category: product.category as ProductCategory,
    price: product.price,
    image: product.image,
    shortDescription: product.shortDescription,
    specs: product.specs || [],
  })
  return inferred && inferred !== 'other' ? inferred : ''
}

function MultiCheckGroup({
  title,
  options,
  values,
  onChange,
}: {
  title: string
  options: { key: string; label: string }[]
  values: string[]
  onChange: (next: string[]) => void
}) {
  return (
    <fieldset className="rounded-lg border border-[#E5E7EB] bg-white p-3">
      <legend className="px-1 font-medium text-[#252A31]">{title}</legend>
      <div className="mt-1 grid gap-2 sm:grid-cols-2">
        {options.map((item) => {
          const checked = values.includes(item.key)
          return (
            <label key={item.key} className="flex cursor-pointer items-start gap-2 text-[13px] text-[#344054]">
              <input
                type="checkbox"
                className="mt-0.5"
                checked={checked}
                onChange={() => onChange(toggleSmartwatchAttr(values, item.key))}
              />
              <span>{item.label}</span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

export default function AdminProductForm({
  product,
  returnHref,
}: {
  product?: AdminProduct
  returnHref?: string
}) {
  const searchParams = useSearchParams()
  const editing = Boolean(product)
  const fallbackReturnHref = returnHref || adminProductReturnHref(searchParams, product)
  const [name, setName] = useState(product?.name || '')
  const [slug, setSlug] = useState(product?.slug || '')
  const [slugTouched, setSlugTouched] = useState(Boolean(product?.slug))
  const [category, setCategory] = useState(product?.category || 'phone')
  const [brand, setBrand] = useState(() => initialBrandSlug(product))
  const [accessoryGroup, setAccessoryGroup] = useState<'phone' | 'laptop' | ''>(() => initialAccessoryGroup(product))
  const [accessorySubtype, setAccessorySubtype] = useState<AccessorySubtype | ''>(() =>
    initialAccessorySubtype(product),
  )
  const [watchAttrs, setWatchAttrs] = useState<SmartwatchFormAttrs>(() => readSmartwatchFormAttrs(product))
  const [phoneAttrs, setPhoneAttrs] = useState<PhoneFormAttrs>(() => readPhoneFormAttrs(product))
  const [laptopAttrs, setLaptopAttrs] = useState<LaptopFormAttrs>(() => readLaptopFormAttrs(product))
  const [tabletAttrs, setTabletAttrs] = useState<TabletFormAttrs>(() => readTabletFormAttrs(product))
  const [monitorAttrs, setMonitorAttrs] = useState<MonitorFormAttrs>(() => readMonitorFormAttrs(product))
  const capacityCategory = category === 'phone' || category === 'laptop' || category === 'tablet'
  const storageOptions =
    category === 'laptop'
      ? LAPTOP_STORAGE_OPTIONS
      : category === 'tablet'
        ? TABLET_STORAGE_OPTIONS
        : storageOptionsForPhoneType(phoneAttrs.type)
  const phoneRamOptions = ramOptionsForPhoneType(phoneAttrs.type)
  const phoneScreenOptions = screenSizeOptionsForPhoneType(phoneAttrs.type)
  const phoneResolutionOptions = resolutionOptionsForPhoneType(phoneAttrs.type)
  const featurePhone = category === 'phone' && phoneAttrs.type === 'feature'
  const [selectedStorages, setSelectedStorages] = useState<string[]>(() => initialStorages(product))
  const [storagePrices, setStoragePrices] = useState<Record<string, string>>(() => initialStoragePrices(product))
  const [storageOriginals, setStorageOriginals] = useState<Record<string, string>>(() => initialStorageOriginals(product))
  const [storagePercents, setStoragePercents] = useState<Record<string, string>>(() => initialStoragePercents(product))
  const [bulkPercent, setBulkPercent] = useState('')
  const [variantColors, setVariantColors] = useState<VariantColor[]>(() => initialColors(product))
  const [price, setPrice] = useState(product ? String(product.price) : '')
  const [originalPrice, setOriginalPrice] = useState(
    product?.originalPrice ? String(product.originalPrice) : '',
  )
  const [discountPercent, setDiscountPercent] = useState(() =>
    percentFromPrices(product?.price || 0, product?.originalPrice || 0),
  )
  const [image, setImage] = useState(product?.image || '')
  const [shortDescription, setShortDescription] = useState(product?.shortDescription || '')
  const initialSplit = splitSpecsForAdmin(
    product?.category || 'phone',
    product?.specs,
    product ? accessorySubtypeSlugFromProduct(product) : '',
    product?.category === 'phone' ? readPhoneFormAttrs(product).type : '',
  )
  const [templateValues, setTemplateValues] = useState<Record<string, string>>(initialSplit.values)
  const [specs, setSpecs] = useState<SpecRow[]>(
    initialSplit.extras.length ? initialSplit.extras : [{ label: '', value: '' }],
  )
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const [catalog, setCatalog] = useState<AdminProduct[]>([])
  const [catalogLoading, setCatalogLoading] = useState(true)
  const [catalogError, setCatalogError] = useState('')
  const [copyQuery, setCopyQuery] = useState('')
  const [copyBrandOnly, setCopyBrandOnly] = useState(true)
  const [copySourceId, setCopySourceId] = useState('')
  const [copyNotice, setCopyNotice] = useState('')

  const previewOk = useMemo(() => isPreviewableImage(image), [image])
  const subtypeOptions = accessorySubtypesForKind(accessoryGroup || 'all')
  const brandOptions = useMemo(() => brandsForCategory(category), [category])
  const copyCandidates = useMemo(() => {
    const query = foldSpecCopyText(copyQuery)
    return catalog
      .filter((item) => String(item.category) === category)
      .filter((item) => !product || item.id !== product.id)
      .filter((item) => !copyBrandOnly || !brand || specCopyBrandSlug(item) === brand)
      .filter((item) => {
        if (!query) return true
        return foldSpecCopyText(item.name).includes(query) || foldSpecCopyText(item.slug).includes(query)
      })
      .sort((left, right) => left.name.localeCompare(right.name, 'vi'))
  }, [brand, catalog, category, copyBrandOnly, copyQuery, product])
  const copySource = copyCandidates.find((item) => item.id === copySourceId) || null
  const copyPreview = useMemo(() => (copySource ? specCopyFromProduct(copySource) : null), [copySource])
  const showCopyBrand = !copyBrandOnly || !brand

  const onNameChange = (value: string) => {
    setName(value)
    if (!slugTouched) setSlug(slugifyProductName(value))
  }

  const onCategoryChange = (value: string) => {
    setCategory(value)
    const allowed = new Set(brandsForCategory(value).map((item) => item.slug))
    setBrand((current) => (current && allowed.has(current) ? current : ''))
    if (value !== 'accessory') {
      setAccessoryGroup('')
      setAccessorySubtype('')
    }
    if (value !== 'smartwatch') setWatchAttrs(EMPTY_SMARTWATCH_FORM_ATTRS)
    if (value !== 'phone') setPhoneAttrs(EMPTY_PHONE_FORM_ATTRS)
    if (value !== 'laptop') setLaptopAttrs(EMPTY_LAPTOP_FORM_ATTRS)
    if (value !== 'tablet') setTabletAttrs(EMPTY_TABLET_FORM_ATTRS)
    if (value !== 'monitor') setMonitorAttrs(EMPTY_MONITOR_FORM_ATTRS)
    setSelectedStorages([])
    setStoragePrices({})
    setStorageOriginals({})
    setStoragePercents({})
    setBulkPercent('')
    setTemplateValues({})
    setSpecs([{ label: '', value: '' }])
    setCopyQuery('')
    setCopySourceId('')
    setCopyNotice('')
  }

  const onAccessoryGroupChange = (value: string) => {
    const next = value === 'phone' || value === 'laptop' ? value : ''
    setAccessoryGroup(next)
    setAccessorySubtype('')
  }

  const patchWatch = (patch: Partial<SmartwatchFormAttrs>) => {
    setWatchAttrs((prev) => ({ ...prev, ...patch }))
  }

  const patchPhone = (patch: Partial<PhoneFormAttrs>) => {
    setPhoneAttrs((prev) => ({ ...prev, ...patch }))
  }

  const patchLaptop = (patch: Partial<LaptopFormAttrs>) => {
    setLaptopAttrs((prev) => ({ ...prev, ...patch }))
  }

  const patchTablet = (patch: Partial<TabletFormAttrs>) => {
    setTabletAttrs((prev) => ({ ...prev, ...patch }))
  }

  const patchMonitor = (patch: Partial<MonitorFormAttrs>) => {
    setMonitorAttrs((prev) => ({ ...prev, ...patch }))
  }

  const applyStoragePercent = (storage: string, percentValue: string, originalValue = storageOriginals[storage] || '') => {
    const percent = clampPercentInput(percentValue)
    setStoragePercents((current) => ({ ...current, [storage]: percent }))
    const original = parseAmount(originalValue)
    if (!percent || original < 1) return
    setStoragePrices((current) => ({
      ...current,
      [storage]: String(saleFromOriginal(original, Number(percent))),
    }))
  }

  const applyStorageOriginal = (storage: string, originalValue: string) => {
    const original = digitsOnly(originalValue)
    setStorageOriginals((current) => ({ ...current, [storage]: original }))
    const percent = storagePercents[storage] || ''
    if (percent && parseAmount(original) > 0) {
      applyStoragePercent(storage, percent, original)
      return
    }
    setStoragePercents((current) => ({
      ...current,
      [storage]: percentFromPrices(parseAmount(storagePrices[storage] || ''), parseAmount(original)),
    }))
  }

  const applyStorageSale = (storage: string, saleValue: string) => {
    const sale = digitsOnly(saleValue)
    setStoragePrices((current) => ({ ...current, [storage]: sale }))
    setStoragePercents((current) => ({
      ...current,
      [storage]: percentFromPrices(parseAmount(sale), parseAmount(storageOriginals[storage] || '')),
    }))
  }

  const applyBulkPercent = () => {
    const percent = clampPercentInput(bulkPercent)
    if (!percent) {
      setError('Nhập phần trăm giảm từ 1 đến 99')
      return
    }
    const missingOriginal = selectedStorages.filter((storage) => parseAmount(storageOriginals[storage] || '') < 1)
    if (missingOriginal.length > 0) {
      setError(`Nhập giá gốc trước khi giảm %: ${missingOriginal.join(', ')}`)
      return
    }
    setError('')
    setBulkPercent(percent)
    for (const storage of selectedStorages) {
      applyStoragePercent(storage, percent)
    }
  }

  const applySinglePercent = (percentValue: string, originalValue = originalPrice) => {
    const percent = clampPercentInput(percentValue)
    setDiscountPercent(percent)
    const original = parseAmount(originalValue)
    if (!percent || original < 1) return
    setPrice(String(saleFromOriginal(original, Number(percent))))
  }

  const applySingleOriginal = (originalValue: string) => {
    const original = digitsOnly(originalValue)
    setOriginalPrice(original)
    if (discountPercent && parseAmount(original) > 0) {
      applySinglePercent(discountPercent, original)
      return
    }
    setDiscountPercent(percentFromPrices(parseAmount(price), parseAmount(original)))
  }

  const applySingleSale = (saleValue: string) => {
    const sale = digitsOnly(saleValue)
    setPrice(sale)
    setDiscountPercent(percentFromPrices(parseAmount(sale), parseAmount(originalPrice)))
  }

  useEffect(() => {
    let alive = true
    void listAdminProducts()
      .then((rows) => {
        if (alive) {
          setCatalog(rows)
          setCatalogError('')
        }
      })
      .catch((err) => {
        if (alive) setCatalogError(adminErrorMessage(err) || 'Không tải được danh sách sản phẩm để sao chép thông số')
      })
      .finally(() => {
        if (alive) setCatalogLoading(false)
      })
    return () => {
      alive = false
    }
  }, [])

  useEffect(() => {
    if (copySourceId && !copyCandidates.some((item) => item.id === copySourceId)) {
      setCopySourceId('')
    }
  }, [copyCandidates, copySourceId])

  const hasFilledSpecContent = () => {
    if (Object.values(templateValues).some((value) => value.trim())) return true
    if (specs.some((row) => row.label.trim() || row.value.trim())) return true
    if (category === 'phone' && (phoneAttrs.type || phoneAttrs.series.length || phoneAttrs.ram || phoneAttrs.screen || phoneAttrs.resolution || phoneAttrs.refresh || phoneAttrs.charging.length)) {
      return true
    }
    if (category === 'laptop' && (laptopAttrs.types.length || laptopAttrs.ram || laptopAttrs.cpu || laptopAttrs.screen || laptopAttrs.gpu)) {
      return true
    }
    if (category === 'tablet' && (tabletAttrs.type || tabletAttrs.ram || tabletAttrs.screen || tabletAttrs.network)) {
      return true
    }
    if (category === 'monitor' && (monitorAttrs.types.length || monitorAttrs.screen || monitorAttrs.resolution || monitorAttrs.refresh || monitorAttrs.panel)) {
      return true
    }
    if (
      category === 'smartwatch' &&
      (watchAttrs.type ||
        watchAttrs.sports.length ||
        watchAttrs.utilities.length ||
        watchAttrs.faceSize ||
        watchAttrs.faceShape ||
        watchAttrs.battery ||
        watchAttrs.health.length ||
        watchAttrs.water.length)
    ) {
      return true
    }
    if (category === 'accessory' && (accessoryGroup || accessorySubtype)) return true
    return false
  }

  const applyCopiedSpecs = () => {
    if (!copySource || !copyPreview) {
      setError('Chọn sản phẩm nguồn để sao chép thông số')
      return
    }
    const brandMismatch = Boolean(brand && copyPreview.brand && brand !== copyPreview.brand)
    if (hasFilledSpecContent() || brandMismatch) {
      const brandNote = brandMismatch
        ? ` Nguồn thuộc thương hiệu khác với máy đang nhập.`
        : ''
      const ok = window.confirm(
        `Ghi đè thông số và thuộc tính lọc hiện tại bằng dữ liệu từ “${copySource.name}”?${brandNote} Tên, giá, ảnh, mô tả, tồn kho, dung lượng bán và mã model vẫn giữ nguyên.`,
      )
      if (!ok) return
    }
    if (!brand && copyPreview.brand) setBrand(copyPreview.brand)
    if (category === 'accessory') {
      setAccessoryGroup(copyPreview.accessoryGroup)
      setAccessorySubtype(copyPreview.accessorySubtype)
    }
    if (category === 'phone') {
      const nextBrand = brand || copyPreview.brand
      setPhoneAttrs({
        ...copyPreview.phoneAttrs,
        series: seriesForBrandOnly(nextBrand, copyPreview.phoneAttrs.series || []),
        storage: phoneAttrs.storage,
      })
    }
    if (category === 'laptop') setLaptopAttrs({ ...copyPreview.laptopAttrs, storage: laptopAttrs.storage })
    if (category === 'tablet') setTabletAttrs({ ...copyPreview.tabletAttrs, storage: tabletAttrs.storage })
    if (category === 'monitor') setMonitorAttrs(copyPreview.monitorAttrs)
    if (category === 'smartwatch') setWatchAttrs(copyPreview.watchAttrs)
    setTemplateValues({
      ...copyPreview.templateValues,
      ...(templateValues['Mã model'] ? { 'Mã model': templateValues['Mã model'] } : {}),
    })
    setSpecs(copyPreview.extras.length ? copyPreview.extras : [{ label: '', value: '' }])
    setError('')
    setCopyNotice(
      `Đã sao chép ${specCopyFieldCount(copyPreview)} thông số và thuộc tính lọc từ ${copySource.name}. Tên, giá, ảnh, mô tả, tồn kho, dung lượng bán và mã model không đổi.`,
    )
  }

  const uploadImage = async (file: File | undefined, onUploaded: (url: string) => void) => {
    if (!file) return
    setUploading(true)
    setError('')
    try {
      const uploaded = await uploadAdminImage(file)
      onUploaded(uploaded.url)
    } catch (err) {
      setError(adminErrorMessage(err, 'Không tải được ảnh'))
    } finally {
      setUploading(false)
    }
  }

  const save = async () => {
    setError('')
    const capacityPrices = selectedStorages
      .map((storage) => Number((storagePrices[storage] || '').replace(/\D/g, '')))
      .filter((value) => value > 0)
    const parsedPrice = capacityCategory && capacityPrices.length
      ? Math.min(...capacityPrices)
      : Number(price.replace(/\D/g, ''))
    const cheapestStorage = selectedStorages.reduce<{ storage: string; price: number } | null>((current, storage) => {
      const storagePrice = Number((storagePrices[storage] || '').replace(/\D/g, ''))
      if (!storagePrice) return current
      if (!current || storagePrice < current.price) return { storage, price: storagePrice }
      return current
    }, null)
    const parsedOriginal = capacityCategory
      ? cheapestStorage
        ? Number((storageOriginals[cheapestStorage.storage] || '').replace(/\D/g, '')) || null
        : null
      : originalPrice.trim()
        ? Number(originalPrice.replace(/\D/g, ''))
        : null
    if (!name.trim() || !slug.trim() || !category || !image.trim() || !shortDescription.trim()) {
      setError('Vui lòng nhập đủ thông tin bắt buộc')
      return
    }
    if (!brand.trim()) {
      setError('Vui lòng chọn thương hiệu')
      return
    }
    if (category === 'accessory' && (!accessoryGroup || !accessorySubtype)) {
      setError('Phụ kiện cần chọn nhóm (điện thoại / laptop-PC) và loại sản phẩm')
      return
    }
    if (category === 'smartwatch' && !watchAttrs.type) {
      setError('Đồng hồ thông minh cần chọn loại sản phẩm')
      return
    }
    if (category === 'phone' && !phoneAttrs.type) {
      setError('Điện thoại cần chọn loại sản phẩm')
      return
    }
    if (category === 'phone' && phoneAttrs.type !== 'feature' && !phoneAttrs.ram) {
      setError('Điện thoại cần chọn loại và RAM')
      return
    }
    if (category === 'phone' && seriesForBrand(brand).length > 0 && seriesForBrandOnly(brand, phoneAttrs.series || []).length === 0) {
      setError('Điện thoại iPhone, Samsung, Xiaomi, OPPO cần chọn series')
      return
    }
    if (category === 'laptop' && (laptopAttrs.types.length === 0 || !laptopAttrs.ram)) {
      setError('Laptop cần chọn loại và RAM')
      return
    }
    if (category === 'tablet' && (!tabletAttrs.type || !tabletAttrs.ram)) {
      setError('Tablet cần chọn loại và RAM')
      return
    }
    if (capacityCategory && selectedStorages.length === 0) {
      setError('Chọn ít nhất một dung lượng để bán')
      return
    }
    if (capacityCategory && variantColors.length === 0) {
      setError('Thêm ít nhất một màu sắc')
      return
    }
    if (capacityCategory) {
      const seenHex = new Set<string>()
      for (const color of variantColors) {
        const hex = normalizeHex(color.hex)
        if (!color.name.trim()) {
          setError('Nhập tên màu cho từng phiên bản')
          return
        }
        if (!isValidHex(hex)) {
          setError(`Mã màu của ${color.name.trim()} chưa hợp lệ`)
          return
        }
        if (seenHex.has(hex)) {
          setError(`Mã màu ${hex} đang bị trùng`)
          return
        }
        seenHex.add(hex)
      }
    }
    if (capacityCategory) {
      for (const storage of selectedStorages) {
        const storagePrice = Number((storagePrices[storage] || '').replace(/\D/g, ''))
        if (!storagePrice || storagePrice < 1) {
          setError(`Nhập giá bán cho dung lượng ${storage}`)
          return
        }
        const storageOriginal = Number((storageOriginals[storage] || '').replace(/\D/g, ''))
        if (storageOriginals[storage]?.trim() && storageOriginal < storagePrice) {
          setError(`Giá gốc ${storage} phải lớn hơn hoặc bằng giá bán`)
          return
        }
      }
    }
    if (category === 'monitor' && (monitorAttrs.types.length === 0 || !monitorAttrs.screen)) {
      setError('Màn hình cần chọn loại và kích thước')
      return
    }
    if (!capacityCategory && (!parsedPrice || parsedPrice < 1)) {
      setError('Giá bán không hợp lệ')
      return
    }
    if (parsedOriginal != null && parsedPrice > 0 && parsedOriginal < parsedPrice) {
      setError('Giá gốc phải lớn hơn hoặc bằng giá bán')
      return
    }

    const cleanedSpecs = specs
      .map((row) => ({ label: row.label.trim(), value: row.value.trim() }))
      .filter((row) => row.label && row.value)

    let managedSpecs = upsertBrandSpec([], category, brand)
    if (category === 'accessory') {
      managedSpecs = upsertAccessorySpecs(managedSpecs, accessoryGroup, accessorySubtype)
    } else if (category === 'smartwatch') {
      managedSpecs = upsertSmartwatchSpecs(managedSpecs, watchAttrs)
    } else if (category === 'phone') {
      managedSpecs = upsertPhoneSpecs(managedSpecs, {
        ...phoneAttrs,
        series: seriesForBrandOnly(brand, phoneAttrs.series || []),
        storage: sortStorages(selectedStorages).join(', '),
      })
    } else if (category === 'laptop') {
      managedSpecs = upsertLaptopSpecs(managedSpecs, { ...laptopAttrs, storage: sortStorages(selectedStorages).join(', ') })
    } else if (category === 'tablet') {
      managedSpecs = upsertTabletSpecs(managedSpecs, { ...tabletAttrs, storage: sortStorages(selectedStorages).join(', ') })
    } else if (category === 'monitor') {
      managedSpecs = upsertMonitorSpecs(managedSpecs, monitorAttrs)
    }
    const nextSpecs = mergeAdminSpecs({
      category,
      accessorySubtype,
      phoneType: category === 'phone' ? phoneAttrs.type : '',
      templateValues,
      extras: cleanedSpecs,
      managedSpecs,
    })

    const variants = capacityCategory
      ? selectedStorages.flatMap((storage) =>
          variantColors.map((color) => ({
            storage,
            color: normalizeHex(color.hex),
            colorName: color.name.trim() || normalizeHex(color.hex),
            stock: stockFor(product, storage, normalizeHex(color.hex), color.name.trim()) ?? 10,
            unitPrice: Number((storagePrices[storage] || '').replace(/\D/g, '')),
            originalPrice: Number((storageOriginals[storage] || '').replace(/\D/g, '')) || null,
            image: color.image.trim() || null,
          })),
        )
      : (product?.variants || []).map((row) => ({
          storage: row.storage || 'Standard',
          color: row.color || '#1A1A1A',
          colorName: row.colorName || 'Đen',
          stock: row.stock,
          unitPrice: parsedPrice,
          image: row.image || null,
        }))

    const payload: UpsertSellerProductInput = {
      name: name.trim(),
      slug: slug.trim(),
      category,
      price: parsedPrice,
      originalPrice: parsedOriginal,
      image: image.trim(),
      shortDescription: shortDescription.trim(),
      specs: nextSpecs,
      variants: variants.length > 0 ? variants : undefined,
    }

    setSaving(true)
    try {
      const saved =
        editing && product ? await updateAdminProduct(product.id, payload) : await createAdminProduct(payload)
      const savedFilters = adminProductListFiltersFromProduct(saved)
      window.location.assign(
        adminProductListHref({
          category: savedFilters.category || category,
          brand: savedFilters.brand || brand,
          accessoryKind: category === 'accessory' ? savedFilters.accessoryKind || accessoryGroup : '',
          accessorySubtype: category === 'accessory' ? savedFilters.accessorySubtype || accessorySubtype : '',
          status: saved.status === 'HIDDEN' || product?.status === 'HIDDEN' ? 'HIDDEN' : 'ACTIVE',
        }),
      )
    } catch (err) {
      setError(adminErrorMessage(err))
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="rounded-2xl bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-header text-[18px] font-bold">{editing ? 'Sửa sản phẩm' : 'Thêm sản phẩm'}</h2>
        <Link href={fallbackReturnHref} className="text-buy-link">
          ← Danh sách
        </Link>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_240px]">
        <div className="flex flex-col gap-4">
          <label className="font-medium">
            Tên sản phẩm *
            <input className={inputClass} value={name} onChange={(e) => onNameChange(e.target.value)} />
          </label>
          <label className="font-medium">
            Slug *
            <input
              className={inputClass}
              value={slug}
              onChange={(e) => {
                setSlugTouched(true)
                setSlug(slugifyProductName(e.target.value))
              }}
            />
          </label>
          <label className="font-medium">
            Danh mục *
            <select className={inputClass} value={category} onChange={(e) => onCategoryChange(e.target.value)}>
              {CATEGORIES.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>

          <label className="font-medium">
            Thương hiệu *
            <select
              className={inputClass}
              value={brand}
              onChange={(e) => {
                const nextBrand = e.target.value
                setBrand(nextBrand)
                if (category === 'phone') {
                  setPhoneAttrs((prev) => ({ ...prev, series: seriesForBrandOnly(nextBrand, prev.series) }))
                }
                setCopyNotice('')
              }}
            >
              <option value="">Chọn thương hiệu</option>
              {brandOptions.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>

          {category === 'accessory' ? (
            <div className="grid gap-4 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-3 sm:grid-cols-2">
              <label className="font-medium">
                Nhóm phụ kiện *
                <select
                  className={inputClass}
                  value={accessoryGroup}
                  onChange={(e) => onAccessoryGroupChange(e.target.value)}
                >
                  <option value="">Chọn nhóm</option>
                  {ACCESSORY_KINDS.map((item) => (
                    <option key={item.slug} value={item.slug}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="font-medium">
                Loại phụ kiện *
                <select
                  className={inputClass}
                  value={accessorySubtype}
                  onChange={(e) => setAccessorySubtype((e.target.value || '') as AccessorySubtype | '')}
                  disabled={!accessoryGroup}
                >
                  <option value="">{accessoryGroup ? 'Chọn loại' : 'Chọn nhóm trước'}</option>
                  {subtypeOptions.map((item) => (
                    <option key={item.slug} value={item.slug}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </label>
              <p className="sm:col-span-2 text-[12px] text-[#667085]">
                Điện thoại: sạc dự phòng, củ sạc, dây sạc, tai nghe · Laptop/PC: túi đựng, tai nghe, chuột, bàn phím, USB
              </p>
            </div>
          ) : null}

          {category === 'phone' ? (
            <div className="flex flex-col gap-3 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-3">
              <p className="font-medium text-[#252A31]">Thuộc tính điện thoại (lọc khách hàng)</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="font-medium">
                  Loại sản phẩm *
                  <select
                    className={inputClass}
                    value={phoneAttrs.type}
                    onChange={(e) => {
                      const nextType = e.target.value
                      const nextRamOptions = ramOptionsForPhoneType(nextType)
                      const nextScreenOptions = screenSizeOptionsForPhoneType(nextType)
                      const nextResolutionOptions = resolutionOptionsForPhoneType(nextType)
                      const nextStorages = storageOptionsForPhoneType(nextType)
                      patchPhone({
                        type: nextType,
                        ram: nextRamOptions.includes(phoneAttrs.ram) ? phoneAttrs.ram : '',
                        screen: nextScreenOptions.includes(phoneAttrs.screen) ? phoneAttrs.screen : '',
                        resolution: nextResolutionOptions.includes(phoneAttrs.resolution) ? phoneAttrs.resolution : '',
                        refresh: nextType === 'feature' ? '' : phoneAttrs.refresh,
                        charging: nextType === 'feature' ? [] : phoneAttrs.charging,
                      })
                      setSelectedStorages((current) => current.filter((item) => nextStorages.includes(item)))
                    }}
                  >
                    <option value="">Chọn loại</option>
                    {PHONE_TYPES.map((item) => (
                      <option key={item.key} value={item.key}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </label>
                {seriesForBrand(brand).length > 0 ? (
                  <div className="sm:col-span-2">
                    <MultiCheckGroup
                      title="Series *"
                      options={seriesForBrand(brand).map((item) => ({ key: item.slug, label: item.label }))}
                      values={phoneAttrs.series || []}
                      onChange={(series) => patchPhone({ series })}
                    />
                    <p className="mt-1 text-[12px] font-normal text-[#667085]">
                      Chọn đúng series của máy. Máy thuộc nhiều nhóm, ví dụ Galaxy S25 và Galaxy S, thì chọn hết các nhóm đó.
                    </p>
                  </div>
                ) : brand ? (
                  <p className="self-end text-[12px] font-normal text-[#667085] sm:col-span-1">
                    Hãng này không lọc theo series.
                  </p>
                ) : (
                  <p className="self-end text-[12px] font-normal text-[#667085] sm:col-span-1">
                    Chọn thương hiệu để gắn series.
                  </p>
                )}
                <label className="font-medium">
                  {featurePhone ? 'RAM' : 'RAM *'}
                  <select
                    className={inputClass}
                    value={phoneAttrs.ram}
                    onChange={(e) => patchPhone({ ram: e.target.value })}
                  >
                    <option value="">{featurePhone ? 'Không bắt buộc' : 'Chọn RAM'}</option>
                    {phoneRamOptions.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>
                <p className="self-end text-[12px] font-normal text-[#667085] sm:col-span-1">
                  {featurePhone
                    ? 'Máy phổ thông dùng RAM MB. Dung lượng bán setup ở mục phiên bản bên dưới.'
                    : 'Dung lượng bán setup ở mục phiên bản bên dưới.'}
                </p>
                <label className="font-medium">
                  Kích thước màn hình
                  <select
                    className={inputClass}
                    value={phoneAttrs.screen}
                    onChange={(e) => patchPhone({ screen: e.target.value })}
                  >
                    <option value="">Chọn kích thước</option>
                    {[...new Set([phoneAttrs.screen, ...phoneScreenOptions].filter(Boolean))].map((item) => (
                      <option key={item} value={item}>
                        {item} inch
                      </option>
                    ))}
                  </select>
                </label>
                <label className="font-medium">
                  Độ phân giải
                  <select
                    className={inputClass}
                    value={phoneAttrs.resolution}
                    onChange={(e) => patchPhone({ resolution: e.target.value })}
                  >
                    <option value="">Chọn độ phân giải</option>
                    {phoneResolutionOptions.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>
                {featurePhone ? null : (
                  <label className="font-medium">
                    Tần số quét
                    <select
                      className={inputClass}
                      value={phoneAttrs.refresh}
                      onChange={(e) => patchPhone({ refresh: e.target.value })}
                    >
                      <option value="">Chọn tần số</option>
                      {REFRESH_OPTIONS.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </label>
                )}
                {featurePhone ? null : (
                  <div className="sm:col-span-2">
                    <MultiCheckGroup
                      title="Pin & sạc"
                      options={CHARGING_OPTIONS}
                      values={phoneAttrs.charging}
                      onChange={(charging) => patchPhone({ charging })}
                    />
                    <p className="mt-1 text-[12px] font-normal text-[#667085]">
                      Chọn được nhiều kiểu. Mô tả sạc hiện cho khách nằm ở ô Sạc bên dưới.
                    </p>
                  </div>
                )}
              </div>
            </div>
          ) : null}

          {category === 'laptop' ? (
            <div className="flex flex-col gap-3 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-3">
              <p className="font-medium text-[#252A31]">Thuộc tính laptop (lọc khách hàng)</p>
              <MultiCheckGroup
                title="Loại sản phẩm *"
                options={LAPTOP_TYPES}
                values={laptopAttrs.types}
                onChange={(types) => patchLaptop({ types })}
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="font-medium">
                  RAM *
                  <select
                    className={inputClass}
                    value={laptopAttrs.ram}
                    onChange={(e) => patchLaptop({ ram: e.target.value })}
                  >
                    <option value="">Chọn RAM</option>
                    {LAPTOP_RAM_OPTIONS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>
                <p className="self-end text-[12px] font-normal text-[#667085]">
                  Ổ cứng bán setup ở mục phiên bản bên dưới.
                </p>
                <label className="font-medium">
                  CPU
                  <select
                    className={inputClass}
                    value={laptopAttrs.cpu}
                    onChange={(e) => patchLaptop({ cpu: e.target.value })}
                  >
                    <option value="">Chọn CPU</option>
                    {CPU_OPTIONS.map((item) => (
                      <option key={item.key} value={item.key}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="font-medium">
                  Màn hình
                  <select
                    className={inputClass}
                    value={laptopAttrs.screen}
                    onChange={(e) => patchLaptop({ screen: e.target.value })}
                  >
                    <option value="">Chọn kích thước</option>
                    {LAPTOP_SCREEN_OPTIONS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="font-medium sm:col-span-2">
                  GPU
                  <select
                    className={inputClass}
                    value={laptopAttrs.gpu}
                    onChange={(e) => patchLaptop({ gpu: e.target.value })}
                  >
                    <option value="">Chọn GPU</option>
                    {GPU_OPTIONS.map((item) => (
                      <option key={item.key} value={item.key}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <p className="text-[12px] text-[#667085]">
                Có thể chọn nhiều loại (vd. Laptop AI + Gaming). Giá trị lưu vào thông số để bộ lọc trang khách đọc đúng.
              </p>
            </div>
          ) : null}

          {category === 'tablet' ? (
            <div className="flex flex-col gap-3 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-3">
              <p className="font-medium text-[#252A31]">Thuộc tính tablet (lọc khách hàng)</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="font-medium">
                  Loại sản phẩm *
                  <select
                    className={inputClass}
                    value={tabletAttrs.type}
                    onChange={(e) => patchTablet({ type: e.target.value })}
                  >
                    <option value="">Chọn loại</option>
                    {TABLET_TYPES.map((item) => (
                      <option key={item.key} value={item.key}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="font-medium">
                  RAM *
                  <select
                    className={inputClass}
                    value={tabletAttrs.ram}
                    onChange={(e) => patchTablet({ ram: e.target.value })}
                  >
                    <option value="">Chọn RAM</option>
                    {TABLET_RAM_OPTIONS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>
                <p className="self-end text-[12px] font-normal text-[#667085]">
                  Bộ nhớ bán setup ở mục phiên bản bên dưới.
                </p>
                <label className="font-medium">
                  Màn hình
                  <select
                    className={inputClass}
                    value={tabletAttrs.screen}
                    onChange={(e) => patchTablet({ screen: e.target.value })}
                  >
                    <option value="">Chọn kích thước</option>
                    {TABLET_SCREEN_OPTIONS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="font-medium sm:col-span-2">
                  Kết nối
                  <select
                    className={inputClass}
                    value={tabletAttrs.network}
                    onChange={(e) => patchTablet({ network: e.target.value })}
                  >
                    <option value="">Chọn kết nối</option>
                    {NETWORK_OPTIONS.map((item) => (
                      <option key={item.key} value={item.key}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>
          ) : null}

          {category === 'monitor' ? (
            <div className="flex flex-col gap-3 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-3">
              <p className="font-medium text-[#252A31]">Thuộc tính màn hình (lọc khách hàng)</p>
              <MultiCheckGroup
                title="Loại sản phẩm *"
                options={MONITOR_TYPES}
                values={monitorAttrs.types}
                onChange={(types) => patchMonitor({ types })}
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="font-medium">
                  Kích thước *
                  <select
                    className={inputClass}
                    value={monitorAttrs.screen}
                    onChange={(e) => patchMonitor({ screen: e.target.value })}
                  >
                    <option value="">Chọn kích thước</option>
                    {MONITOR_SCREEN_OPTIONS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="font-medium">
                  Độ phân giải
                  <select
                    className={inputClass}
                    value={monitorAttrs.resolution}
                    onChange={(e) => patchMonitor({ resolution: e.target.value })}
                  >
                    <option value="">Chọn độ phân giải</option>
                    {MONITOR_RESOLUTION_OPTIONS.map((item) => (
                      <option key={item.key} value={item.key}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="font-medium">
                  Tần số quét
                  <select
                    className={inputClass}
                    value={monitorAttrs.refresh}
                    onChange={(e) => patchMonitor({ refresh: e.target.value })}
                  >
                    <option value="">Chọn tần số</option>
                    {MONITOR_REFRESH_OPTIONS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="font-medium">
                  Tấm nền
                  <select
                    className={inputClass}
                    value={monitorAttrs.panel}
                    onChange={(e) => patchMonitor({ panel: e.target.value })}
                  >
                    <option value="">Chọn tấm nền</option>
                    {PANEL_OPTIONS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <p className="text-[12px] text-[#667085]">
                Có thể chọn nhiều loại (vd. Gaming + Đồ họa). Giá trị lưu vào thông số để bộ lọc trang khách đọc đúng.
              </p>
            </div>
          ) : null}

          {category === 'smartwatch' ? (
            <div className="flex flex-col gap-3 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-3">
              <p className="font-medium text-[#252A31]">Thuộc tính đồng hồ (lọc khách hàng)</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="font-medium">
                  Loại sản phẩm *
                  <select
                    className={inputClass}
                    value={watchAttrs.type}
                    onChange={(e) => patchWatch({ type: e.target.value })}
                  >
                    <option value="">Chọn loại</option>
                    {PRODUCT_TYPES.map((item) => (
                      <option key={item.key} value={item.key}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="font-medium">
                  Kích thước mặt
                  <select
                    className={inputClass}
                    value={watchAttrs.faceSize}
                    onChange={(e) => patchWatch({ faceSize: e.target.value })}
                  >
                    <option value="">Chọn kích thước</option>
                    {FACE_SIZE_OPTIONS.map((item) => (
                      <option key={item.key} value={item.key}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="font-medium">
                  Hình dáng mặt
                  <select
                    className={inputClass}
                    value={watchAttrs.faceShape}
                    onChange={(e) => patchWatch({ faceShape: e.target.value })}
                  >
                    <option value="">Chọn hình dáng</option>
                    {FACE_SHAPE_OPTIONS.map((item) => (
                      <option key={item.key} value={item.key}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="font-medium">
                  Thời lượng pin
                  <select
                    className={inputClass}
                    value={watchAttrs.battery}
                    onChange={(e) => patchWatch({ battery: e.target.value })}
                  >
                    <option value="">Chọn thời lượng</option>
                    {BATTERY_OPTIONS.map((item) => (
                      <option key={item.key} value={item.key}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <MultiCheckGroup
                title="Môn thể thao"
                options={SPORT_OPTIONS}
                values={watchAttrs.sports}
                onChange={(sports) => patchWatch({ sports })}
              />
              <MultiCheckGroup
                title="Tiện ích"
                options={UTILITY_OPTIONS}
                values={watchAttrs.utilities}
                onChange={(utilities) => patchWatch({ utilities })}
              />
              <MultiCheckGroup
                title="Theo dõi sức khoẻ"
                options={HEALTH_OPTIONS}
                values={watchAttrs.health}
                onChange={(health) => patchWatch({ health })}
              />
              <MultiCheckGroup
                title="Kháng nước"
                options={WATER_OPTIONS}
                values={watchAttrs.water}
                onChange={(water) => patchWatch({ water })}
              />
              <p className="text-[12px] text-[#667085]">
                Các thuộc tính này được lưu vào thông số sản phẩm để bộ lọc trang khách đọc đúng.
              </p>
            </div>
          ) : null}

          {capacityCategory ? (
            <div className="rounded-xl border border-[#E5E7EB] p-4">
              <p className="font-medium text-[#252A31]">Phiên bản bán</p>
              <p className="mt-1 text-[12px] text-[#667085]">
                Chọn các dung lượng model này bán. Khách sẽ thấy chung một sản phẩm, bấm dung lượng để đổi giá.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {storageOptions.map((item) => {
                  const active = selectedStorages.includes(item)
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        setSelectedStorages((current) =>
                          current.includes(item) ? current.filter((value) => value !== item) : [...current, item],
                        )
                        setStoragePrices((current) =>
                          current[item] ? current : { ...current, [item]: price || '' },
                        )
                        setStorageOriginals((current) => (current[item] ? current : { ...current, [item]: '' }))
                        setStoragePercents((current) => (current[item] ? current : { ...current, [item]: '' }))
                      }}
                      className={`cursor-pointer rounded-lg border px-3 py-2 text-[13px] ${
                        active ? 'border-buy-link bg-buy-link-bg text-buy-link' : 'border-[#E5E7EB] text-[#333333]'
                      }`}
                    >
                      {item}
                    </button>
                  )
                })}
              </div>
              {selectedStorages.length > 0 ? (
                <div className="mt-3 grid gap-3">
                  <div className="flex flex-wrap items-end gap-2 rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-3">
                    <label className="min-w-[140px] flex-1 font-medium">
                      Giảm % cho tất cả dung lượng
                      <input
                        className={inputClass}
                        inputMode="numeric"
                        value={bulkPercent}
                        onChange={(e) => setBulkPercent(clampPercentInput(e.target.value))}
                        placeholder="10"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={applyBulkPercent}
                      className="cursor-pointer rounded-lg bg-buy-link px-4 py-2.5 text-white"
                    >
                      Áp dụng %
                    </button>
                  </div>
                  {selectedStorages.map((storage) => (
                    <div key={storage} className="grid gap-3 sm:grid-cols-3">
                      <label className="font-medium">
                        Giá gốc {storage}
                        <input
                          className={inputClass}
                          inputMode="numeric"
                          value={storageOriginals[storage] || ''}
                          onChange={(e) => applyStorageOriginal(storage, e.target.value)}
                          placeholder="22990000"
                        />
                      </label>
                      <label className="font-medium">
                        Giảm % {storage}
                        <input
                          className={inputClass}
                          inputMode="numeric"
                          value={storagePercents[storage] || ''}
                          onChange={(e) => applyStoragePercent(storage, e.target.value)}
                          placeholder="10"
                        />
                      </label>
                      <label className="font-medium">
                        Giá bán {storage} *
                        <input
                          className={inputClass}
                          inputMode="numeric"
                          value={storagePrices[storage] || ''}
                          onChange={(e) => applyStorageSale(storage, e.target.value)}
                          placeholder="19990000"
                        />
                      </label>
                    </div>
                  ))}
                </div>
              ) : null}
              <div className="mt-4">
                <div className="flex items-center justify-between">
                  <p className="font-medium">Màu sắc</p>
                  <button
                    type="button"
                    onClick={() => setVariantColors((rows) => [...rows, { id: newColorId(), hex: '', name: '', image: '' }])}
                    className="cursor-pointer text-buy-link"
                  >
                    + Thêm màu
                  </button>
                </div>
                <p className="mt-1 text-[12px] text-[#667085]">Gõ tên như Trắng hoặc Đen để tự điền mã màu. Có thể chọn màu hoặc nhập mã hex.</p>
                <div className="mt-2 flex flex-col gap-2">
                  {variantColors.map((color, index) => (
                    <div key={color.id} className="grid gap-2 rounded-lg border border-[#E5E7EB] p-2 sm:grid-cols-[40px_108px_1fr_52px_auto_auto]">
                      <label className="mt-1 inline-flex size-[40px] cursor-pointer overflow-hidden rounded-lg border border-[#E5E7EB]" title="Chọn mã màu">
                        <input
                          type="color"
                          aria-label={`Chọn mã màu ${color.name || index + 1}`}
                          className="h-12 w-12 -translate-x-1 -translate-y-1 cursor-pointer border-0 bg-transparent p-0"
                          value={pickerHex(color.hex)}
                          onChange={(e) =>
                            setVariantColors((rows) =>
                              rows.map((item, i) => (i === index ? { ...item, hex: e.target.value.toUpperCase() } : item)),
                            )
                          }
                        />
                      </label>
                      <input
                        className={inputClass}
                        value={color.hex}
                        onChange={(e) =>
                          setVariantColors((rows) =>
                            rows.map((item, i) => (i === index ? { ...item, hex: e.target.value } : item)),
                          )
                        }
                        onBlur={() =>
                          setVariantColors((rows) =>
                            rows.map((item, i) => (i === index ? { ...item, hex: normalizeHex(item.hex) } : item)),
                          )
                        }
                        placeholder="#FFFFFF"
                        aria-label="Mã màu"
                      />
                      <input
                        className={inputClass}
                        value={color.name}
                        onChange={(e) => {
                          const name = e.target.value
                          const mapped = hexForColorName(name)
                          setVariantColors((rows) =>
                            rows.map((item, i) => (i === index ? { ...item, name, hex: mapped || item.hex } : item)),
                          )
                        }}
                        placeholder="Tên màu"
                      />
                      <div className="relative mt-1 size-[52px] overflow-hidden rounded-lg bg-[#F2F4F7]">
                        {isPreviewableImage(color.image) ? (
                          <Image src={color.image} alt="" fill className="object-contain p-1" sizes="52px" unoptimized />
                        ) : (
                          <span className="flex h-full items-center justify-center text-[11px] text-[#98A2B3]">Ảnh</span>
                        )}
                      </div>
                      <label className="mt-1 inline-flex cursor-pointer items-center justify-center rounded-lg border border-[#E5E7EB] px-3 text-[13px]">
                        {uploading ? 'Đang tải...' : 'Chọn ảnh'}
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          className="hidden"
                          disabled={uploading}
                          onChange={(e) => {
                            const file = e.target.files?.[0]
                            e.target.value = ''
                            void uploadImage(file, (url) =>
                              setVariantColors((rows) =>
                                rows.map((item, i) => (i === index ? { ...item, image: url } : item)),
                              ),
                            )
                          }}
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => setVariantColors((rows) => rows.filter((_, i) => i !== index))}
                        className="mt-1 cursor-pointer rounded-lg border border-[#E5E7EB] px-3 text-[#E12D39]"
                        aria-label="Xóa màu"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : null}

          <div className={`grid gap-4 ${capacityCategory ? '' : 'sm:grid-cols-3'}`}>
            {capacityCategory ? (
              <label className="font-medium">
                Giá từ
                <input
                  className={inputClass}
                  inputMode="numeric"
                  value={price}
                  onChange={(e) => setPrice(e.target.value.replace(/\D/g, ''))}
                  placeholder="19990000"
                />
              </label>
            ) : (
              <>
                <label className="font-medium">
                  Giá gốc
                  <input
                    className={inputClass}
                    inputMode="numeric"
                    value={originalPrice}
                    onChange={(e) => applySingleOriginal(e.target.value)}
                    placeholder="22990000"
                  />
                </label>
                <label className="font-medium">
                  Giảm %
                  <input
                    className={inputClass}
                    inputMode="numeric"
                    value={discountPercent}
                    onChange={(e) => applySinglePercent(e.target.value)}
                    placeholder="10"
                  />
                </label>
                <label className="font-medium">
                  Giá bán *
                  <input
                    className={inputClass}
                    inputMode="numeric"
                    value={price}
                    onChange={(e) => applySingleSale(e.target.value)}
                    placeholder="19990000"
                  />
                </label>
              </>
            )}
          </div>
          <label className="font-medium">
            URL ảnh *
            <input
              className={inputClass}
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="/products/ten-san-pham.jpg hoặc https://..."
            />
            <span className="mt-2 flex flex-wrap items-center gap-2">
              <label className="inline-flex cursor-pointer items-center rounded-lg border border-[#E5E7EB] px-3 py-2 text-[13px] font-medium">
                {uploading ? 'Đang tải...' : 'Chọn ảnh từ máy'}
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  disabled={uploading}
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    e.target.value = ''
                    void uploadImage(file, setImage)
                  }}
                />
              </label>
              <span className="text-[12px] font-normal text-[#667085]">
                JPG, PNG hoặc WEBP, tối đa 5MB. Vẫn dán URL nếu ảnh đã có sẵn.
              </span>
            </span>
          </label>
          <label className="font-medium">
            Mô tả ngắn *
            <textarea
              className={`${inputClass} min-h-[96px] resize-y`}
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              maxLength={500}
            />
          </label>

          <div className="rounded-xl border border-[#E5E7EB] p-3">
            <p className="font-medium text-[#252A31]">Thông số kỹ thuật</p>
            <p className="mt-1 text-[12px] text-[#667085]">
              Điền theo mẫu ngành hàng. Tên dòng giữ cố định để trang khách hiện cùng kiểu bảng như siêu thị điện máy.
            </p>
            <div className="mt-3 rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-3">
              <p className="font-medium text-[#252A31]">Sao chép từ sản phẩm có sẵn</p>
              <p className="mt-1 text-[12px] text-[#667085]">
                Lấy thông số và thuộc tính lọc từ máy cùng danh mục. Tên, giá, ảnh, mô tả, tồn kho, dung lượng bán và mã model giữ nguyên.
              </p>
              {catalogLoading ? <p className="mt-2 text-[12px] text-[#667085]">Đang tải danh sách sản phẩm nguồn...</p> : null}
              {catalogError ? <p className="mt-2 text-[12px] text-[#D92D20]">{catalogError}</p> : null}
              {!brand ? (
                <p className="mt-2 text-[12px] text-[#667085]">
                  Chưa chọn thương hiệu nên danh sách hiện mọi máy cùng danh mục. Chọn thương hiệu trước để lọc máy cùng hãng.
                </p>
              ) : null}
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <label className="font-medium">
                  Tìm sản phẩm nguồn
                  <input
                    className={inputClass}
                    value={copyQuery}
                    onChange={(e) => setCopyQuery(e.target.value)}
                    placeholder="Tên hoặc slug"
                  />
                </label>
                <label className="font-medium">
                  Sản phẩm nguồn
                  <select
                    className={inputClass}
                    value={copySourceId}
                    onChange={(e) => {
                      setCopySourceId(e.target.value)
                      setCopyNotice('')
                    }}
                  >
                    <option value="">
                      {catalogLoading
                        ? 'Đang tải...'
                        : copyCandidates.length
                          ? 'Chọn sản phẩm'
                          : 'Không có sản phẩm phù hợp'}
                    </option>
                    {copyCandidates.map((item) => (
                      <option key={item.id} value={item.id}>
                        {specCopySourceLabel(item, showCopyBrand)}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <label className="mt-3 flex cursor-pointer items-center gap-2 text-[13px] text-[#344054]">
                <input
                  type="checkbox"
                  checked={copyBrandOnly}
                  onChange={(e) => setCopyBrandOnly(e.target.checked)}
                />
                Chỉ hiện sản phẩm cùng thương hiệu
              </label>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={applyCopiedSpecs}
                  disabled={!copySource}
                  className="cursor-pointer rounded-lg bg-buy-link px-3 py-2 text-[13px] font-medium text-white disabled:cursor-not-allowed disabled:bg-[#98A2B3]"
                >
                  Áp dụng thông số
                </button>
                {copyPreview ? (
                  <span className="text-[12px] text-[#667085]">
                    Sẽ điền {specCopyFieldCount(copyPreview)} thông số và thuộc tính lọc từ {copyPreview.sourceName}
                  </span>
                ) : null}
              </div>
              {copyNotice ? <p className="mt-2 text-[12px] text-[#027A48]">{copyNotice}</p> : null}
            </div>
            <div className="mt-3 flex flex-col gap-4">
              {specGroupsFor(category, accessorySubtype, phoneAttrs.type).map((group) => {
                const fields = group.fields.filter((field) =>
                  adminTemplateFields(category, accessorySubtype, phoneAttrs.type).some((item) => item.label === field.label),
                )
                if (fields.length === 0) return null
                return (
                  <div key={group.title}>
                    <p className="text-[13px] font-semibold text-[#667085]">{group.title}</p>
                    <div className="mt-2 grid gap-3 sm:grid-cols-2">
                      {fields.map((field) => (
                        <label key={field.label} className="font-medium">
                          {field.label}
                          <input
                            className={inputClass}
                            value={templateValues[field.label] || ''}
                            placeholder={field.placeholder || ''}
                            onChange={(e) => {
                              const value = e.target.value
                              setTemplateValues((current) => ({ ...current, [field.label]: value }))
                              if (category === 'phone' && field.label === 'Sạc') {
                                patchPhone({ charging: phoneChargesFromSpec(value) })
                              }
                            }}
                          />
                        </label>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <p className="font-medium">Thông số kỹ thuật khác</p>
              <button
                type="button"
                onClick={() => setSpecs((rows) => [...rows, { label: '', value: '' }])}
                className="cursor-pointer text-buy-link"
              >
                + Thêm dòng
              </button>
            </div>
            <div className="mt-2 flex flex-col gap-2">
              {specs.map((row, index) => (
                <div key={index} className="grid grid-cols-[1fr_1fr_auto] gap-2">
                  <input
                    className={inputClass}
                    placeholder="Nhãn (VD: RAM)"
                    value={row.label}
                    onChange={(e) =>
                      setSpecs((rows) => rows.map((item, i) => (i === index ? { ...item, label: e.target.value } : item)))
                    }
                  />
                  <input
                    className={inputClass}
                    placeholder="Giá trị (VD: 8GB)"
                    value={row.value}
                    onChange={(e) =>
                      setSpecs((rows) => rows.map((item, i) => (i === index ? { ...item, value: e.target.value } : item)))
                    }
                  />
                  <button
                    type="button"
                    onClick={() => setSpecs((rows) => rows.filter((_, i) => i !== index))}
                    className="mt-1 cursor-pointer rounded-lg border border-[#E5E7EB] px-3 text-[#E12D39]"
                    aria-label="Xóa dòng"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-[#E5E7EB] p-3">
          <p className="mb-2 font-medium">Xem trước ảnh</p>
          <div className="relative aspect-square overflow-hidden rounded-lg bg-[#F2F4F7]">
            {previewOk ? (
              <Image src={image} alt="" fill className="object-contain p-2" sizes="240px" unoptimized />
            ) : (
              <p className="flex h-full items-center justify-center px-3 text-center text-[13px] text-[#98A2B3]">
                Chọn ảnh từ máy hoặc dán URL để xem trước
              </p>
            )}
          </div>
        </div>
      </div>

      {error ? <p className="mt-4 text-[13px] text-[#D92D20]">{error}</p> : null}

      <div className="mt-5 flex flex-wrap gap-2">
        <button
          type="button"
          disabled={saving}
          onClick={() => void save()}
          className="cursor-pointer rounded-xl bg-buy-link px-5 py-3 font-semibold text-white disabled:opacity-50"
        >
          {saving ? 'Đang lưu...' : editing ? 'Cập nhật' : 'Tạo sản phẩm'}
        </button>
        <Link href={fallbackReturnHref} className="rounded-xl border border-[#E5E7EB] px-5 py-3">
          Hủy
        </Link>
      </div>
    </div>
  )
}
