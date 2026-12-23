import { batteryMahFromProduct, matchesBatteryBuckets, type BatteryBucket } from '@/lib/battery-capacity'
import { catalogDisplayPrice, productBrand, sortStorages, storagesFromCapacitySpec, type Product } from '@/lib/products'

export type TabletFilterState = {
  brands: string[]
  priceKey: string
  priceMin: number
  priceMax: number
  types: string[]
  rams: string[]
  screens: string[]
  storages: string[]
  networks: string[]
  batteries: string[]
}

export const PRICE_MIN = 1_990_000
export const PRICE_MAX = 45_000_000

export const EMPTY_TABLET_FILTERS: TabletFilterState = {
  brands: [],
  priceKey: '',
  priceMin: PRICE_MIN,
  priceMax: PRICE_MAX,
  types: [],
  rams: [],
  screens: [],
  storages: [],
  networks: [],
  batteries: [],
}

export const TABLET_BRANDS = [
  { slug: 'samsung', label: 'Samsung', src: '/brands/samsung.png' },
  { slug: 'ipad', label: 'iPad', src: '/brands/ipad.png' },
  { slug: 'xiaomi', label: 'Xiaomi', src: '/brands/xiaomi.png' },
  { slug: 'oppo', label: 'OPPO', src: '/brands/oppo.png' },
  { slug: 'motorola', label: 'Motorola', src: '/brands/motorola.png' },
  { slug: 'lenovo', label: 'Lenovo', src: '/brands/lenovo.png' },
  { slug: 'honor', label: 'HONOR', src: '/brands/honor.png' },
]

export const PRICE_CHIPS = [
  { key: 'u5', label: 'Dưới 5 triệu', min: 0, max: 5_000_000 },
  { key: '5-8', label: 'Từ 5 - 8 triệu', min: 5_000_000, max: 8_000_000 },
  { key: '8-12', label: 'Từ 8 - 12 triệu', min: 8_000_000, max: 12_000_000 },
  { key: '12-18', label: 'Từ 12 - 18 triệu', min: 12_000_000, max: 18_000_000 },
  { key: '18-25', label: 'Từ 18 - 25 triệu', min: 18_000_000, max: 25_000_000 },
  { key: 'o25', label: 'Trên 25 triệu', min: 25_000_000, max: PRICE_MAX },
]

export const TABLET_TYPES = [
  { key: 'ipad', label: 'iPad' },
  { key: 'android', label: 'Android' },
  { key: 'study', label: 'Máy tính bảng học tập' },
]

export const RAM_OPTIONS = ['4 GB', '6 GB', '8 GB', '12 GB', '16 GB']
export const SCREEN_OPTIONS = ['8.7 inch', '11 inch', '12.4 inch', '14.6 inch']
export const STORAGE_OPTIONS = ['64 GB', '128 GB', '256 GB', '512 GB', '1 TB', '2 TB']
export const NETWORK_OPTIONS = [
  { key: 'wifi', label: 'WiFi' },
  { key: '5g', label: '5G' },
]

export const BATTERY_OPTIONS: BatteryBucket[] = [
  { key: 'u8000', label: 'Dưới 8000 mAh', min: 1, max: 7999 },
  { key: '8000-10000', label: '8000 - 10000 mAh', min: 8000, max: 10000 },
  { key: 'o10000', label: 'Trên 10000 mAh', min: 10001, max: Number.POSITIVE_INFINITY },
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

function tabletRam(product: Product) {
  const match = specValue(product, 'RAM / ROM').match(/^(\d+)\s*GB/i)
  return match ? `${match[1]} GB` : ''
}

function tabletStorages(product: Product) {
  const fromVariants = [...new Set((product.variants || []).map((row) => row.storage).filter(Boolean))]
  if (fromVariants.length > 0) return sortStorages(fromVariants)
  const fromSpec = storagesFromCapacitySpec(specValue(product, 'RAM / ROM'))
  if (fromSpec.length > 0) return fromSpec
  const stored = specValue(product, 'Lưu trữ').match(/(\d+)\s*(GB|TB)/i)
  return stored ? [`${stored[1]} ${stored[2].toUpperCase()}`] : []
}

function tabletScreen(product: Product) {
  const match = specValue(product, 'Màn hình').match(/(\d+(?:\.\d+)?)\s*inch/i)
  if (!match) return ''
  const size = Number(match[1])
  if (size <= 9) return '8.7 inch'
  if (size <= 11.2) return '11 inch'
  if (size <= 13) return '12.4 inch'
  return '14.6 inch'
}

function tabletType(product: Product) {
  const typed = keysFromSpecLabels(specValue(product, TABLET_TYPE_SPEC), TABLET_TYPES)[0]
  if (typed) return typed
  if (productBrand(product) === 'ipad') return 'ipad'
  const name = product.name.toLowerCase()
  if (name.includes('học') || name.includes('kid') || name.includes('tab a')) return 'study'
  return 'android'
}

function tabletNetwork(product: Product) {
  const fromSpec = keysFromSpecLabels(specValue(product, TABLET_NETWORK_SPEC), NETWORK_OPTIONS)[0]
  if (fromSpec) return fromSpec
  const value = `${specValue(product, 'Kết nối')} ${product.name}`.toLowerCase()
  if (value.includes('5g')) return '5g'
  return 'wifi'
}

export function applyTabletFilters(products: Product[], filters: TabletFilterState) {
  return products.filter((product) => {
    if (filters.brands.length > 0 && !filters.brands.includes(productBrand(product))) return false
    const price = catalogDisplayPrice(product)
    if (price < filters.priceMin || price > filters.priceMax) return false
    if (filters.types.length > 0 && !filters.types.includes(tabletType(product))) return false
    if (filters.rams.length > 0 && !filters.rams.includes(tabletRam(product))) return false
    if (filters.storages.length > 0 && !tabletStorages(product).some((item) => filters.storages.includes(item))) return false
    if (filters.screens.length > 0 && !filters.screens.includes(tabletScreen(product))) return false
    if (filters.networks.length > 0 && !filters.networks.includes(tabletNetwork(product))) return false
    if (!matchesBatteryBuckets(batteryMahFromProduct(product), filters.batteries || [], BATTERY_OPTIONS)) return false
    return true
  })
}

export const TABLET_TYPE_SPEC = 'Loại sản phẩm'
export const TABLET_RAM_ROM_SPEC = 'RAM / ROM'
export const TABLET_SCREEN_SPEC = 'Màn hình'
export const TABLET_NETWORK_SPEC = 'Kết nối'

const TABLET_MANAGED_LABELS = [
  TABLET_TYPE_SPEC,
  TABLET_RAM_ROM_SPEC,
  TABLET_SCREEN_SPEC,
  TABLET_NETWORK_SPEC,
].map((label) => label.toLowerCase())

type SpecLike = { label: string; value: string }

type TabletProductLike = {
  category: string
  name?: string
  specs?: SpecLike[] | null
}

export type TabletFormAttrs = {
  type: string
  ram: string
  storage: string
  screen: string
  network: string
}

export const EMPTY_TABLET_FORM_ATTRS: TabletFormAttrs = {
  type: '',
  ram: '',
  storage: '',
  screen: '',
  network: '',
}

function keysFromSpecLabels(raw: string, options: { key: string; label: string }[]) {
  const values = raw
    .split(',')
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean)
  if (!values.length) return [] as string[]
  return options.filter((option) => values.includes(option.label.toLowerCase())).map((option) => option.key)
}

export function stripTabletManagedSpecs(specs: SpecLike[]) {
  return specs.filter((row) => !TABLET_MANAGED_LABELS.includes(row.label.trim().toLowerCase()))
}

export function readTabletFormAttrs(product?: TabletProductLike | null): TabletFormAttrs {
  if (!product || String(product.category) !== 'tablet') return { ...EMPTY_TABLET_FORM_ATTRS }
  const ramRom = specValue(product as Product, TABLET_RAM_ROM_SPEC)
  const ramMatch = ramRom.match(/^(\d+)\s*GB/i)
  const storageMatch = ramRom.match(/\/\s*(\d+)\s*(GB|TB)/i)
  const screenRaw = specValue(product as Product, TABLET_SCREEN_SPEC)
  const screen =
    SCREEN_OPTIONS.find((item) => screenRaw.toLowerCase().includes(item.toLowerCase())) ||
    tabletScreen(product as Product)
  const asProduct = {
    id: '',
    slug: '',
    name: product.name || '',
    category: 'tablet' as const,
    price: 0,
    image: '',
    shortDescription: '',
    specs: product.specs || [],
  }
  return {
    type: keysFromSpecLabels(specValue(asProduct, TABLET_TYPE_SPEC), TABLET_TYPES)[0] || tabletType(asProduct),
    ram: ramMatch ? `${ramMatch[1]} GB` : '',
    storage: storageMatch ? `${storageMatch[1]} ${storageMatch[2].toUpperCase()}` : '',
    screen,
    network:
      keysFromSpecLabels(specValue(asProduct, TABLET_NETWORK_SPEC), NETWORK_OPTIONS)[0] || tabletNetwork(asProduct),
  }
}

export function upsertTabletSpecs(specs: SpecLike[], attrs: TabletFormAttrs) {
  const cleaned = stripTabletManagedSpecs(specs)
  const next: SpecLike[] = []
  const type = TABLET_TYPES.find((item) => item.key === attrs.type)?.label || ''
  if (type) next.push({ label: TABLET_TYPE_SPEC, value: type })
  if (attrs.ram || attrs.storage) {
    next.push({
      label: TABLET_RAM_ROM_SPEC,
      value: `${attrs.ram || '—'} / ${attrs.storage || '—'}`,
    })
  }
  if (attrs.screen) next.push({ label: TABLET_SCREEN_SPEC, value: attrs.screen })
  const network = NETWORK_OPTIONS.find((item) => item.key === attrs.network)?.label || ''
  if (network) next.push({ label: TABLET_NETWORK_SPEC, value: network })
  return [...next, ...cleaned]
}

export function tabletAdminLabel(product: TabletProductLike) {
  if (String(product.category) !== 'tablet') return ''
  const attrs = readTabletFormAttrs(product)
  const type = TABLET_TYPES.find((item) => item.key === attrs.type)?.label || ''
  if (type && attrs.ram) return `${type} · ${attrs.ram}`
  return type || (attrs.ram && attrs.storage ? `${attrs.ram}/${attrs.storage}` : '')
}
