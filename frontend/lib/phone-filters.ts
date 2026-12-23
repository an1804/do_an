import { batteryMahFromProduct, matchesBatteryBuckets, type BatteryBucket } from '@/lib/battery-capacity'
import { catalogDisplayPrice, productBrand, sortStorages, storagesFromCapacitySpec, type Product } from '@/lib/products'

export type PhoneFilterState = {
  brands: string[]
  series: string
  priceKey: string
  priceMin: number
  priceMax: number
  types: string[]
  rams: string[]
  resolutions: string[]
  refresh: string[]
  storages: string[]
  charging: string[]
  batteries: string[]
}

export const PRICE_MIN = 400_000
export const PRICE_MAX = 104_000_000

export const EMPTY_PHONE_FILTERS: PhoneFilterState = {
  brands: [],
  series: '',
  priceKey: '',
  priceMin: PRICE_MIN,
  priceMax: PRICE_MAX,
  types: [],
  rams: [],
  resolutions: [],
  refresh: [],
  storages: [],
  charging: [],
  batteries: [],
}

export const PHONE_BRANDS = [
  { slug: 'apple', label: 'iPhone', src: '/brands/iphone.png' },
  { slug: 'samsung', label: 'Samsung', src: '/brands/samsung.png' },
  { slug: 'xiaomi', label: 'Xiaomi', src: '/brands/xiaomi.png' },
  { slug: 'oppo', label: 'OPPO', src: '/brands/oppo.png' },
  { slug: 'vivo', label: 'vivo', src: '/brands/vivo.png' },
  { slug: 'realme', label: 'realme', src: '/brands/realme.png' },
  { slug: 'nokia', label: 'Nokia', src: '/brands/nokia.png' },
]

export type PhoneSeries = {
  slug: string
  label: string
}

export const PHONE_SERIES: Record<string, PhoneSeries[]> = {
  apple: [
    { slug: 'iphone-duo', label: 'iPhone Duo' },
    { slug: 'iphone-18', label: 'iPhone 18 (Pro Max/Pro)' },
    { slug: 'iphone-17', label: 'iPhone 17 (Pro Max/Pro/e)' },
    { slug: 'iphone-air', label: 'iPhone Air' },
    { slug: 'iphone-16', label: 'iPhone 16 (Plus/Pro/Pro Max/e)' },
    { slug: 'iphone-15', label: 'iPhone 15 (Plus, Pro, Pro Max)' },
  ],
  samsung: [
    { slug: 'galaxy-s26', label: 'Galaxy S26 series' },
    { slug: 'galaxy-ai', label: 'Galaxy AI' },
    { slug: 'galaxy-s25', label: 'Galaxy S25 series' },
    { slug: 'galaxy-z', label: 'Galaxy Z (Màn hình gập)' },
    { slug: 'galaxy-s', label: 'Galaxy S' },
    { slug: 'galaxy-a', label: 'Galaxy A' },
  ],
  xiaomi: [
    { slug: 'xiaomi-18', label: 'Dòng 18 Series' },
    { slug: 'xiaomi-17', label: 'Dòng 17 Series' },
    { slug: 'xiaomi-15', label: 'Xiaomi 15 Series' },
    { slug: 'redmi-note-17', label: 'Redmi Note 17' },
    { slug: 'redmi-note-15', label: 'Redmi Note 15' },
    { slug: 'redmi', label: 'Redmi Series' },
    { slug: 'poco', label: 'POCO Series' },
  ],
  oppo: [
    { slug: 'find-n', label: 'Find N Series' },
    { slug: 'oppo-a', label: 'A Series' },
    { slug: 'find-x', label: 'Find X Series' },
    { slug: 'reno', label: 'Reno Series' },
  ],
}

export function seriesForBrand(brand: string) {
  return PHONE_SERIES[brand] ?? []
}

export function phoneBrandChipLabel(brand: string) {
  if (brand === 'apple') return 'iPhone (Apple)'
  return PHONE_BRANDS.find((item) => item.slug === brand)?.label || brand
}

export function phoneSeriesLabel(brand: string, series: string) {
  return seriesForBrand(brand).find((item) => item.slug === series)?.label || ''
}

export function filtersFromPhoneQuery(brand: string, series = ''): PhoneFilterState {
  const next: PhoneFilterState = { ...EMPTY_PHONE_FILTERS, brands: brand ? [brand] : [] }
  if (brand && seriesForBrand(brand).some((item) => item.slug === series)) next.series = series
  return next
}

const KNOWN_PHONE_SERIES = new Set(Object.values(PHONE_SERIES).flatMap((items) => items.map((item) => item.slug)))

export function phoneSeriesSlugs(product: Pick<Product, 'specs'> | PhoneProductLike) {
  const raw =
    product.specs?.find((item) => item.label.trim().toLowerCase() === PHONE_SERIES_SPEC.toLowerCase())?.value || ''
  return [
    ...new Set(
      raw
        .split(',')
        .map((item) => item.trim())
        .filter((item) => KNOWN_PHONE_SERIES.has(item)),
    ),
  ]
}

export function seriesForBrandOnly(brand: string, series: string[]) {
  const allowed = new Set(seriesForBrand(brand).map((item) => item.slug))
  return series.filter((slug) => allowed.has(slug))
}

export function matchesPhoneSeries(product: Product, _brand: string, series: string) {
  if (!series) return true
  return phoneSeriesSlugs(product).includes(series)
}

export const PRICE_CHIPS = [
  { key: 'u2', label: 'Dưới 2 triệu', min: 0, max: 2_000_000 },
  { key: '2-4', label: 'Từ 2 - 4 triệu', min: 2_000_000, max: 4_000_000 },
  { key: '4-7', label: 'Từ 4 - 7 triệu', min: 4_000_000, max: 7_000_000 },
  { key: '7-13', label: 'Từ 7 - 13 triệu', min: 7_000_000, max: 13_000_000 },
  { key: '13-20', label: 'Từ 13 - 20 triệu', min: 13_000_000, max: 20_000_000 },
  { key: 'o20', label: 'Trên 20 triệu', min: 20_000_000, max: PRICE_MAX },
]

export const PHONE_TYPES = [
  { key: 'android', label: 'Android' },
  { key: 'ios', label: 'iPhone (iOS)' },
  { key: 'feature', label: 'Điện thoại phổ thông' },
]

export const RAM_OPTIONS = ['3 GB', '4 GB', '6 GB', '8 GB', '12 GB', '16 GB']
export const RESOLUTION_OPTIONS = ['QQVGA', 'QVGA', 'HD+', 'Full HD+', '1.5K', '1.5K+', '2K+', 'QXGA+', 'Retina (iPhone)']
export const REFRESH_OPTIONS = ['60 Hz', '90 Hz', '120 Hz', '144 Hz', '165 Hz', '185 Hz']
export const STORAGE_OPTIONS = ['64 GB', '128 GB', '256 GB', '512 GB', '1 TB', '2 TB']
export const CHARGING_OPTIONS = [
  { key: 'fast', label: 'Sạc nhanh (từ 20W)' },
  { key: 'super', label: 'Sạc siêu nhanh (từ 60W)' },
  { key: 'wireless', label: 'Sạc không dây' },
]

export const BATTERY_OPTIONS: BatteryBucket[] = [
  { key: 'u4000', label: 'Dưới 4000 mAh', min: 1, max: 3999 },
  { key: '4000-5000', label: '4000 - 5000 mAh', min: 4000, max: 5000 },
  { key: 'o5000', label: 'Trên 5000 mAh', min: 5001, max: Number.POSITIVE_INFINITY },
]

export function formatFilterPrice(amount: number) {
  return `${new Intl.NumberFormat('vi-VN').format(amount)}đ`
}

export function toggleFilterValue(list: string[], value: string) {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value]
}

function specValue(product: Product, label: string) {
  return product.specs.find((item) => item.label === label)?.value ?? ''
}

function phoneRam(product: Product) {
  const match = specValue(product, 'RAM / ROM').match(/^(\d+)\s*GB/i)
  return match ? `${match[1]} GB` : ''
}

function phoneStorages(product: Product) {
  const fromVariants = [...new Set((product.variants || []).map((row) => row.storage).filter(Boolean))]
  if (fromVariants.length > 0) return sortStorages(fromVariants)
  return storagesFromCapacitySpec(specValue(product, 'RAM / ROM'))
}

function phoneRefresh(product: Product) {
  const match = specValue(product, 'Màn hình').match(/(\d+)\s*Hz/i)
  return match ? `${match[1]} Hz` : ''
}

function phoneType(product: Product) {
  const typed = keysFromSpecLabels(specValue(product, PHONE_TYPE_SPEC), PHONE_TYPES)[0]
  if (typed) return typed
  const brand = productBrand(product)
  if (brand === 'apple') return 'ios'
  if (brand === 'nokia') return 'feature'
  return 'android'
}

export function phoneChargesFromSpec(raw: string) {
  const lower = raw.toLowerCase()
  const keys: string[] = []
  const watt = Number((raw.match(/(\d+)\s*w/i) || [])[1] || 0)
  const wireless =
    lower.includes('không dây') ||
    lower.includes('wireless') ||
    lower.includes('magsafe') ||
    /\bqi2?\b/.test(lower)
  const fastHint =
    watt >= 20 ||
    lower.includes('sạc nhanh') ||
    lower.includes('usb-c') ||
    lower.includes('pd ')
  if (fastHint) keys.push('fast')
  if (watt >= 60) keys.push('super')
  if (wireless) keys.push('wireless')
  return keys
}

export function phoneCharges(product: Product) {
  const grouped = keysFromSpecLabels(specValue(product, PHONE_CHARGE_GROUP_SPEC), CHARGING_OPTIONS)
  if (grouped.length > 0) return grouped
  return phoneChargesFromSpec(specValue(product, PHONE_CHARGE_SPEC))
}

function phoneResolution(product: Product) {
  if (productBrand(product) === 'apple') return 'Retina (iPhone)'
  const screen = specValue(product, 'Màn hình').toLowerCase()
  if (screen.includes('2k')) return '2K+'
  if (screen.includes('1.5')) return '1.5K'
  return 'Full HD+'
}

export function applyPhoneFilters(products: Product[], filters: PhoneFilterState) {
  return products.filter((product) => {
    if (filters.brands.length > 0 && !filters.brands.includes(productBrand(product))) return false
    if (filters.series && !matchesPhoneSeries(product, filters.brands[0] || '', filters.series)) return false
    const price = catalogDisplayPrice(product)
    if (price < filters.priceMin || price > filters.priceMax) return false
    if (filters.types.length > 0 && !filters.types.includes(phoneType(product))) return false
    if (filters.rams.length > 0 && !filters.rams.includes(phoneRam(product))) return false
    if (filters.storages.length > 0 && !phoneStorages(product).some((item) => filters.storages.includes(item))) return false
    if (filters.refresh.length > 0 && !filters.refresh.includes(phoneRefresh(product))) return false
    if (filters.charging.length > 0 && !filters.charging.some((item) => phoneCharges(product).includes(item))) return false
    if (!matchesBatteryBuckets(batteryMahFromProduct(product), filters.batteries || [], BATTERY_OPTIONS)) return false
    if (filters.resolutions.length > 0 && !filters.resolutions.includes(phoneResolution(product))) return false
    return true
  })
}

export const PHONE_TYPE_SPEC = 'Loại sản phẩm'
export const PHONE_SERIES_SPEC = 'Series'
export const PHONE_RAM_ROM_SPEC = 'RAM / ROM'
export const PHONE_SCREEN_SPEC = 'Màn hình'
export const PHONE_CHARGE_SPEC = 'Sạc'
export const PHONE_CHARGE_GROUP_SPEC = 'Nhóm sạc'

const PHONE_MANAGED_LABELS = [
  PHONE_TYPE_SPEC,
  PHONE_SERIES_SPEC,
  PHONE_RAM_ROM_SPEC,
  PHONE_SCREEN_SPEC,
  PHONE_CHARGE_GROUP_SPEC,
].map((label) => label.toLowerCase())

type SpecLike = { label: string; value: string }

type PhoneProductLike = {
  category: string
  name?: string
  specs?: SpecLike[] | null
  variants?: { storage?: string }[] | null
}

export type PhoneFormAttrs = {
  type: string
  series: string[]
  ram: string
  storage: string
  resolution: string
  refresh: string
  charging: string[]
}

export const EMPTY_PHONE_FORM_ATTRS: PhoneFormAttrs = {
  type: '',
  series: [],
  ram: '',
  storage: '',
  resolution: '',
  refresh: '',
  charging: [],
}

function keysFromSpecLabels(raw: string, options: { key: string; label: string }[]) {
  const values = raw
    .split(',')
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean)
  if (!values.length) return [] as string[]
  return options.filter((option) => values.includes(option.label.toLowerCase())).map((option) => option.key)
}

function asPhoneProduct(product: PhoneProductLike): Product {
  return {
    id: '',
    slug: '',
    name: product.name || '',
    category: 'phone',
    price: 0,
    image: '',
    shortDescription: '',
    specs: product.specs || [],
  }
}

export function stripPhoneManagedSpecs(specs: SpecLike[]) {
  return specs.filter((row) => !PHONE_MANAGED_LABELS.includes(row.label.trim().toLowerCase()))
}

export function readPhoneFormAttrs(product?: PhoneProductLike | null): PhoneFormAttrs {
  if (!product || String(product.category) !== 'phone') {
    return { ...EMPTY_PHONE_FORM_ATTRS, series: [], charging: [] }
  }
  const ramRom = specValue(product as Product, PHONE_RAM_ROM_SPEC)
  const screen = specValue(product as Product, PHONE_SCREEN_SPEC)
  const ramMatch = ramRom.match(/^(\d+)\s*GB/i)
  const storageMatch = ramRom.match(/\/\s*(\d+)\s*(GB|TB)/i)
  const refreshMatch = screen.match(/(\d+)\s*Hz/i)
  let resolution = ''
  for (const item of RESOLUTION_OPTIONS) {
    if (screen.toLowerCase().includes(item.toLowerCase())) {
      resolution = item
      break
    }
  }
  const asProduct = asPhoneProduct(product)
  return {
    type: keysFromSpecLabels(specValue(asProduct, PHONE_TYPE_SPEC), PHONE_TYPES)[0] || phoneType(asProduct),
    series: phoneSeriesSlugs(product),
    ram: ramMatch ? `${ramMatch[1]} GB` : '',
    storage: storageMatch ? `${storageMatch[1]} ${storageMatch[2].toUpperCase()}` : '',
    resolution: resolution || phoneResolution(asProduct),
    refresh: refreshMatch ? `${refreshMatch[1]} Hz` : phoneRefresh(asProduct),
    charging: phoneCharges(asProduct),
  }
}

export function upsertPhoneSpecs(specs: SpecLike[], attrs: PhoneFormAttrs) {
  const cleaned = stripPhoneManagedSpecs(specs)
  const next: SpecLike[] = []
  const type = PHONE_TYPES.find((item) => item.key === attrs.type)?.label || ''
  if (type) next.push({ label: PHONE_TYPE_SPEC, value: type })
  const series = [...new Set((attrs.series || []).filter((slug) => KNOWN_PHONE_SERIES.has(slug)))]
  if (series.length) next.push({ label: PHONE_SERIES_SPEC, value: series.join(', ') })
  if (attrs.ram || attrs.storage) {
    next.push({
      label: PHONE_RAM_ROM_SPEC,
      value: `${attrs.ram || '—'} / ${attrs.storage || '—'}`,
    })
  }
  if (attrs.resolution || attrs.refresh) {
    next.push({
      label: PHONE_SCREEN_SPEC,
      value: [attrs.resolution, attrs.refresh].filter(Boolean).join(' '),
    })
  }
  const charging = attrs.charging
    .map((key) => CHARGING_OPTIONS.find((item) => item.key === key)?.label || '')
    .filter(Boolean)
    .join(', ')
  if (charging) next.push({ label: PHONE_CHARGE_GROUP_SPEC, value: charging })
  return [...next, ...cleaned]
}

export function phoneAdminLabel(product: PhoneProductLike) {
  if (String(product.category) !== 'phone') return ''
  const attrs = readPhoneFormAttrs(product)
  const type = PHONE_TYPES.find((item) => item.key === attrs.type)?.label || ''
  const variantStorages = sortStorages([
    ...new Set((product.variants || []).map((row) => row.storage).filter((value): value is string => Boolean(value))),
  ])
  const storage = variantStorages.length > 0 ? variantStorages.join(', ') : attrs.storage
  if (type && attrs.ram && storage) return `${type} · ${attrs.ram}/${storage}`
  if (attrs.ram && storage) return `${attrs.ram}/${storage}`
  return type
}
