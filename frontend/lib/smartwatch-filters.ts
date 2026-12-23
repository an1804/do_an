import { productBrand, type Product } from '@/lib/products'

export const SMARTWATCH_BRANDS = [
  { slug: 'apple', label: 'Apple', src: '/brands/apple.png' },
  { slug: 'samsung', label: 'Samsung', src: '/brands/samsung.png' },
  { slug: 'xiaomi', label: 'Xiaomi', src: '/brands/xiaomi.png' },
  { slug: 'oppo', label: 'OPPO', src: '/brands/oppo.png' },
  { slug: 'huawei', label: 'Huawei', src: '/brands/huawei.png' },
  { slug: 'kidcare', label: 'Kidcare', src: '/brands/kidcare.png' },
  { slug: 'realme', label: 'realme', src: '/brands/realme.png' },
]

export type SmartwatchSeries = { slug: string; label: string; match: string[] }

export type SmartwatchFilterState = {
  brands: string[]
  priceKey: string
  priceMin: number
  priceMax: number
  types: string[]
  sports: string[]
  utilities: string[]
  faceSizes: string[]
  faceShapes: string[]
  batteries: string[]
  health: string[]
  water: string[]
  series: string
}

export const PRICE_MIN = 290_000
export const PRICE_MAX = 30_000_000

export const EMPTY_SMARTWATCH_FILTERS: SmartwatchFilterState = {
  brands: [],
  priceKey: '',
  priceMin: PRICE_MIN,
  priceMax: PRICE_MAX,
  types: [],
  sports: [],
  utilities: [],
  faceSizes: [],
  faceShapes: [],
  batteries: [],
  health: [],
  water: [],
  series: '',
}

export const PRICE_CHIPS = [
  { key: 'u1', label: 'Dưới 1 triệu', min: 0, max: 1_000_000 },
  { key: '1-2', label: 'Từ 1 - 2 triệu', min: 1_000_000, max: 2_000_000 },
  { key: '2-4', label: 'Từ 2 - 4 triệu', min: 2_000_000, max: 4_000_000 },
  { key: '4-7', label: 'Từ 4 - 7 triệu', min: 4_000_000, max: 7_000_000 },
  { key: '7-10', label: 'Từ 7 - 10 triệu', min: 7_000_000, max: 10_000_000 },
  { key: '10-15', label: 'Từ 10 - 15 triệu', min: 10_000_000, max: 15_000_000 },
  { key: 'o15', label: 'Trên 15 triệu', min: 15_000_000, max: PRICE_MAX },
]

export const PRODUCT_TYPES = [
  { key: 'fashion', label: 'Thời trang sành điệu', match: ['thời trang', 'fashion', 'classic', 'style'] },
  { key: 'sport', label: 'Thể thao chuyên nghiệp', match: ['thể thao', 'sport', 'ultra', 'pro', 'garmin'] },
  { key: 'kids', label: 'Định vị trẻ em', match: ['trẻ em', 'kid', 'kids', 'imoo', 'mykid', 'định vị'] },
  { key: 'band', label: 'Vòng đeo tay thông minh', match: ['band', 'vòng', 'fit', 'mi band'] },
  { key: 'multi', label: 'Đồng hồ đa tiện ích', match: ['watch', 'đồng hồ', 'smartwatch'] },
]

export const SPORT_OPTIONS = [
  { key: 'run', label: 'Chạy bộ', match: ['chạy', 'run', 'running'] },
  { key: 'swim', label: 'Bơi lội', match: ['bơi', 'swim', 'swimming'] },
  { key: 'cycle', label: 'Đạp xe', match: ['đạp', 'cycle', 'cycling', 'bike'] },
  { key: 'triathlon', label: 'Ba môn phối hợp', match: ['triathlon', 'ba môn'] },
  { key: 'football', label: 'Bóng đá', match: ['bóng đá', 'football', 'soccer'] },
  { key: 'golf', label: 'Golf', match: ['golf'] },
  { key: 'yoga', label: 'Yoga', match: ['yoga'] },
]

export const UTILITY_OPTIONS = [
  { key: 'aod', label: 'Màn hình luôn hiển thị', match: ['aod', 'always on', 'luôn hiển thị'] },
  { key: 'amoled', label: 'Màn hình AMOLED/OLED (màu đen sâu, tiết kiệm pin)', match: ['amoled', 'oled'] },
  { key: 'gps', label: 'GPS độc lập', match: ['gps'] },
  { key: 'ai', label: 'Tích hợp AI', match: [' ai', 'trí tuệ', 'galaxy ai'] },
  { key: 'solar', label: 'Sạc bằng năng lượng mặt trời', match: ['solar', 'mặt trời'] },
  { key: 'fall', label: 'Phát hiện té ngã', match: ['té ngã', 'fall detection'] },
  { key: 'music', label: 'Nghe nhạc', match: ['nhạc', 'music'] },
  { key: 'bt-audio', label: 'Kết nối bluetooth với tai nghe', match: ['bluetooth', 'tai nghe'] },
  { key: 'esim', label: 'Hỗ trợ eSIM', match: ['esim', 'e-sim'] },
  { key: 'lte', label: 'Hỗ trợ SIM 4G/LTE', match: ['4g', 'lte', 'cellular'] },
  { key: 'call', label: 'Nghe gọi ngay trên đồng hồ', match: ['nghe gọi', 'gọi điện', 'calling'] },
]

export const FACE_SIZE_OPTIONS = [
  { key: 'u40', label: 'Dưới 40 mm', min: 0, max: 40 },
  { key: '40-42', label: '40 - 42 mm', min: 40, max: 42 },
  { key: '42-45', label: '42 - 45 mm', min: 42, max: 45 },
  { key: 'o45', label: 'Trên 45 mm', min: 45, max: 100 },
]

export const FACE_SHAPE_OPTIONS = [
  { key: 'rect', label: 'Chữ nhật', match: ['chữ nhật', 'rectangle', 'rectangular'] },
  { key: 'square', label: 'Vuông', match: ['vuông', 'square'] },
  { key: 'round', label: 'Tròn', match: ['tròn', 'round', 'circular'] },
]

export const BATTERY_OPTIONS = [
  { key: 'u2', label: 'Dưới 2 ngày', min: 0, max: 2 },
  { key: '2-5', label: 'Từ 2 - 5 ngày', min: 2, max: 5 },
  { key: '5-7', label: 'Từ 5 - 7 ngày', min: 5, max: 7 },
  { key: '7-14', label: 'Từ 7 - 14 ngày', min: 7, max: 14 },
  { key: 'o14', label: 'Trên 14 ngày', min: 14, max: 365 },
]

export const HEALTH_OPTIONS = [
  { key: 'vo2', label: 'Đo lượng tiêu thụ oxy tối đa (VO2 max)', match: ['vo2'] },
  { key: 'spo2', label: 'Đo nồng độ oxy trong máu (SpO2)', match: ['spo2', 'oxy máu'] },
  { key: 'bp', label: 'Đo huyết áp', match: ['huyết áp', 'blood pressure'] },
  { key: 'distance', label: 'Tính quãng đường chạy', match: ['quãng đường', 'distance'] },
  { key: 'calories', label: 'Tính lượng calories tiêu thụ', match: ['calories', 'calo'] },
  { key: 'sleep', label: 'Theo dõi giấc ngủ', match: ['giấc ngủ', 'sleep'] },
  { key: 'hr', label: 'Đo nhịp tim', match: ['nhịp tim', 'heart rate', 'hr'] },
  { key: 'steps', label: 'Đếm số bước chân', match: ['bước chân', 'step'] },
  { key: 'ecg', label: 'Điện tâm đồ (ECG)', match: ['ecg', 'ekg', 'điện tâm đồ'] },
]

export const WATER_OPTIONS = [
  { key: 'ip67', label: 'IP67 / 3 ATM (Đi mưa)', match: ['ip67', '3 atm'] },
  { key: 'ip68', label: 'IP68 / 5 ATM (Tắm)', match: ['ip68', '5 atm'] },
  { key: 'iso5', label: '5 ATM ISO 22810:2010 (Bơi)', match: ['iso 22810', 'iso22810'] },
  { key: 'atm10', label: '10 ATM (Lặn)', match: ['10 atm'] },
]

export const SMARTWATCH_SERIES: Record<string, SmartwatchSeries[]> = {
  apple: [
    { slug: 'apple-watch-ultra', label: 'Apple Watch Ultra', match: ['ultra'] },
    { slug: 'apple-watch-series', label: 'Apple Watch Series', match: ['series', 'watch s'] },
    { slug: 'apple-watch-se', label: 'Apple Watch SE', match: ['watch se', ' se '] },
  ],
  samsung: [
    { slug: 'galaxy-watch9', label: 'Galaxy Watch9', match: ['watch9', 'watch 9'] },
    { slug: 'galaxy-watch8', label: 'Galaxy Watch8', match: ['watch8', 'watch 8'] },
    { slug: 'galaxy-watch8-classic', label: 'Galaxy Watch8 Classic', match: ['watch8 classic', 'watch 8 classic'] },
    { slug: 'galaxy-watch-ultra', label: 'Galaxy Watch Ultra', match: ['watch ultra'] },
    { slug: 'galaxy-ring', label: 'Galaxy Ring', match: ['galaxy ring', 'ring'] },
    { slug: 'galaxy-watch7', label: 'Galaxy Watch7', match: ['watch7', 'watch 7'] },
    { slug: 'galaxy-fit3', label: 'Galaxy Fit3', match: ['fit3', 'fit 3'] },
  ],
  xiaomi: [
    { slug: 'xiaomi-watch', label: 'Xiaomi Watch', match: ['xiaomi watch'] },
    { slug: 'redmi-watch', label: 'Redmi Watch', match: ['redmi watch'] },
    { slug: 'mi-band', label: 'Mi Band', match: ['mi band', 'smart band'] },
  ],
  oppo: [
    { slug: 'oppo-watch', label: 'OPPO Watch', match: ['oppo watch'] },
    { slug: 'oppo-band', label: 'OPPO Band', match: ['oppo band'] },
  ],
  huawei: [
    { slug: 'huawei-watch-gt', label: 'HUAWEI Watch GT', match: ['watch gt'] },
    { slug: 'huawei-watch-d', label: 'HUAWEI Watch D', match: ['watch d'] },
    { slug: 'huawei-watch-fit', label: 'HUAWEI Watch Fit', match: ['watch fit'] },
  ],
  kidcare: [{ slug: 'kidcare-sight', label: 'Kidcare Sight', match: ['sight'] }],
  realme: [
    { slug: 'realme-watch', label: 'realme Watch', match: ['realme watch'] },
    { slug: 'realme-band', label: 'realme Band', match: ['realme band'] },
  ],
}

export function smartwatchBrandLabel(slug: string) {
  return SMARTWATCH_BRANDS.find((item) => item.slug === slug)?.label ?? slug
}

export function seriesForBrand(brand: string) {
  return SMARTWATCH_SERIES[brand] ?? []
}

export function formatFilterPrice(amount: number) {
  return `${new Intl.NumberFormat('vi-VN').format(amount)}đ`
}

export function toggleFilterValue(list: string[], value: string) {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value]
}

export function filtersFromBrand(brand: string, series = ''): SmartwatchFilterState {
  if (!brand) return { ...EMPTY_SMARTWATCH_FILTERS, series }
  return { ...EMPTY_SMARTWATCH_FILTERS, brands: [brand], series }
}

export function hasActiveSmartwatchFilters(filters: SmartwatchFilterState) {
  return (
    filters.brands.length +
      filters.types.length +
      filters.sports.length +
      filters.utilities.length +
      filters.faceSizes.length +
      filters.faceShapes.length +
      filters.batteries.length +
      filters.health.length +
      filters.water.length >
      0 ||
    Boolean(filters.series) ||
    filters.priceKey !== '' ||
    filters.priceMin !== PRICE_MIN ||
    filters.priceMax !== PRICE_MAX
  )
}

export const SW_TYPE_SPEC = 'Loại sản phẩm'
export const SW_SPORT_SPEC = 'Môn thể thao'
export const SW_UTILITY_SPEC = 'Tiện ích'
export const SW_FACE_SIZE_SPEC = 'Kích thước mặt'
export const SW_FACE_SHAPE_SPEC = 'Hình dáng mặt'
export const SW_BATTERY_SPEC = 'Thời lượng pin'
export const SW_HEALTH_SPEC = 'Theo dõi sức khoẻ'
export const SW_WATER_SPEC = 'Kháng nước'

const MANAGED_SPEC_LABELS = [
  SW_TYPE_SPEC,
  SW_SPORT_SPEC,
  SW_UTILITY_SPEC,
  SW_FACE_SIZE_SPEC,
  SW_FACE_SHAPE_SPEC,
  SW_BATTERY_SPEC,
  SW_HEALTH_SPEC,
  SW_WATER_SPEC,
].map((label) => label.toLowerCase())

type SpecLike = { label: string; value: string }

type SmartwatchProductLike = {
  id?: string
  slug?: string
  name: string
  category: string
  price?: number
  image?: string
  shortDescription?: string
  specs?: SpecLike[] | null
}

export type SmartwatchFormAttrs = {
  type: string
  sports: string[]
  utilities: string[]
  faceSize: string
  faceShape: string
  battery: string
  health: string[]
  water: string[]
}

export const EMPTY_SMARTWATCH_FORM_ATTRS: SmartwatchFormAttrs = {
  type: '',
  sports: [],
  utilities: [],
  faceSize: '',
  faceShape: '',
  battery: '',
  health: [],
  water: [],
}

function haystack(product: Product) {
  const specs = product.specs.map((item) => `${item.label} ${item.value}`).join(' ')
  return `${product.name} ${product.shortDescription} ${specs}`.toLowerCase()
}

function specValue(product: Product | SmartwatchProductLike, label: string) {
  return (
    (product.specs || []).find((item) => item.label.trim().toLowerCase() === label.toLowerCase())?.value?.trim() ?? ''
  )
}

function splitSpecValues(raw: string) {
  return raw
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
}

function keysFromSpecLabels(raw: string, options: { key: string; label: string }[]) {
  const values = splitSpecValues(raw).map((item) => item.toLowerCase())
  if (values.length === 0) return [] as string[]
  return options.filter((option) => values.includes(option.label.toLowerCase())).map((option) => option.key)
}

function matchesKeysOrText(
  product: Product,
  keys: string[],
  options: { key: string; label: string; match?: string[] }[],
  specLabel: string,
) {
  if (keys.length === 0) return true
  const fromSpec = keysFromSpecLabels(specValue(product, specLabel), options)
  if (fromSpec.length > 0) return keys.some((key) => fromSpec.includes(key))
  const text = haystack(product)
  return keys.some((key) => {
    const option = options.find((item) => item.key === key)
    if (!option) return false
    if (text.includes(option.label.toLowerCase())) return true
    return (option.match || []).some((token) => text.includes(token.toLowerCase()))
  })
}

function faceSizeMm(product: Product) {
  const sized = FACE_SIZE_OPTIONS.find((item) => item.label === specValue(product, SW_FACE_SIZE_SPEC))
  if (sized) return (sized.min + sized.max) / 2
  const text = haystack(product)
  const match = text.match(/(\d+(?:\.\d+)?)\s*mm/)
  return match ? Number(match[1]) : null
}

function batteryDays(product: Product) {
  const battery = BATTERY_OPTIONS.find((item) => item.label === specValue(product, SW_BATTERY_SPEC))
  if (battery) return (battery.min + battery.max) / 2
  const text = haystack(product)
  const day = text.match(/(\d+)\s*ngày/)
  if (day) return Number(day[1])
  const hour = text.match(/(\d+)\s*giờ/)
  if (hour) return Math.max(1, Math.round(Number(hour[1]) / 24))
  return null
}

export function applySmartwatchFilters(products: Product[], filters: SmartwatchFilterState) {
  return products.filter((product) => {
    if (filters.brands.length > 0 && !filters.brands.includes(productBrand(product))) return false
    if (product.price < filters.priceMin || product.price > filters.priceMax) return false

    if (filters.series) {
      const brand = filters.brands[0] || productBrand(product)
      const option = seriesForBrand(brand).find((item) => item.slug === filters.series)
      if (option) {
        const name = product.name.toLowerCase()
        if (!option.match.some((token) => name.includes(token.toLowerCase()))) return false
      }
    }

    if (!matchesKeysOrText(product, filters.types, PRODUCT_TYPES, SW_TYPE_SPEC)) return false
    if (!matchesKeysOrText(product, filters.sports, SPORT_OPTIONS, SW_SPORT_SPEC)) return false
    if (!matchesKeysOrText(product, filters.utilities, UTILITY_OPTIONS, SW_UTILITY_SPEC)) return false
    if (!matchesKeysOrText(product, filters.faceShapes, FACE_SHAPE_OPTIONS, SW_FACE_SHAPE_SPEC)) return false
    if (!matchesKeysOrText(product, filters.health, HEALTH_OPTIONS, SW_HEALTH_SPEC)) return false
    if (!matchesKeysOrText(product, filters.water, WATER_OPTIONS, SW_WATER_SPEC)) return false

    if (filters.faceSizes.length > 0) {
      const fromSpec = keysFromSpecLabels(specValue(product, SW_FACE_SIZE_SPEC), FACE_SIZE_OPTIONS)
      if (fromSpec.length > 0) {
        if (!filters.faceSizes.some((key) => fromSpec.includes(key))) return false
      } else {
        const size = faceSizeMm(product)
        if (size == null) return false
        const ok = filters.faceSizes.some((key) => {
          const option = FACE_SIZE_OPTIONS.find((item) => item.key === key)
          if (!option) return false
          return size >= option.min && size <= option.max
        })
        if (!ok) return false
      }
    }

    if (filters.batteries.length > 0) {
      const fromSpec = keysFromSpecLabels(specValue(product, SW_BATTERY_SPEC), BATTERY_OPTIONS)
      if (fromSpec.length > 0) {
        if (!filters.batteries.some((key) => fromSpec.includes(key))) return false
      } else {
        const days = batteryDays(product)
        if (days == null) return false
        const ok = filters.batteries.some((key) => {
          const option = BATTERY_OPTIONS.find((item) => item.key === key)
          if (!option) return false
          return days >= option.min && days <= option.max
        })
        if (!ok) return false
      }
    }

    return true
  })
}

export function stripSmartwatchSpecs(specs: SpecLike[]) {
  return specs.filter((row) => !MANAGED_SPEC_LABELS.includes(row.label.trim().toLowerCase()))
}

function asWatchProduct(product: SmartwatchProductLike): Product {
  return {
    id: product.id || '',
    slug: product.slug || '',
    name: product.name,
    category: 'smartwatch',
    price: product.price || 0,
    image: product.image || '',
    shortDescription: product.shortDescription || '',
    specs: product.specs || [],
  }
}

function inferredWatchKeys(
  product: Product,
  options: { key: string; label: string; match?: string[] }[],
) {
  const text = haystack(product)
  return options
    .filter((option) => text.includes(option.label.toLowerCase()) || (option.match || []).some((token) => text.includes(token.toLowerCase())))
    .map((option) => option.key)
}

export function readSmartwatchFormAttrs(product?: SmartwatchProductLike | null): SmartwatchFormAttrs {
  if (!product || String(product.category) !== 'smartwatch') return { ...EMPTY_SMARTWATCH_FORM_ATTRS }
  const asProduct = asWatchProduct(product)
  const type = keysFromSpecLabels(specValue(product, SW_TYPE_SPEC), PRODUCT_TYPES)[0]
  const sports = keysFromSpecLabels(specValue(product, SW_SPORT_SPEC), SPORT_OPTIONS)
  const utilities = keysFromSpecLabels(specValue(product, SW_UTILITY_SPEC), UTILITY_OPTIONS)
  const health = keysFromSpecLabels(specValue(product, SW_HEALTH_SPEC), HEALTH_OPTIONS)
  const water = keysFromSpecLabels(specValue(product, SW_WATER_SPEC), WATER_OPTIONS)
  const faceMm = faceSizeMm(asProduct)
  const days = batteryDays(asProduct)
  return {
    type: type || inferredWatchKeys(asProduct, PRODUCT_TYPES)[0] || 'multi',
    sports: sports.length > 0 ? sports : inferredWatchKeys(asProduct, SPORT_OPTIONS),
    utilities: utilities.length > 0 ? utilities : inferredWatchKeys(asProduct, UTILITY_OPTIONS),
    faceSize:
      keysFromSpecLabels(specValue(product, SW_FACE_SIZE_SPEC), FACE_SIZE_OPTIONS)[0] ||
      (faceMm == null
        ? ''
        : FACE_SIZE_OPTIONS.find((item) => faceMm >= item.min && faceMm < item.max)?.key ||
          (faceMm >= 45 ? 'o45' : '')),
    faceShape:
      keysFromSpecLabels(specValue(product, SW_FACE_SHAPE_SPEC), FACE_SHAPE_OPTIONS)[0] ||
      inferredWatchKeys(asProduct, FACE_SHAPE_OPTIONS)[0] ||
      (productBrand(asProduct) === 'apple' ? 'square' : ''),
    battery:
      keysFromSpecLabels(specValue(product, SW_BATTERY_SPEC), BATTERY_OPTIONS)[0] ||
      (days == null ? '' : BATTERY_OPTIONS.find((item) => days >= item.min && days <= item.max)?.key || ''),
    health: health.length > 0 ? health : inferredWatchKeys(asProduct, HEALTH_OPTIONS),
    water:
      water.length > 0
        ? water
        : inferredWatchKeys(asProduct, WATER_OPTIONS).length > 0
          ? inferredWatchKeys(asProduct, WATER_OPTIONS)
          : haystack(asProduct).includes('50m') || haystack(asProduct).includes('50 m')
            ? ['ip68']
            : [],
  }
}

function labelOf(options: { key: string; label: string }[], key: string) {
  return options.find((item) => item.key === key)?.label || ''
}

function labelsOf(options: { key: string; label: string }[], keys: string[]) {
  return keys.map((key) => labelOf(options, key)).filter(Boolean).join(', ')
}

export function upsertSmartwatchSpecs(specs: SpecLike[], attrs: SmartwatchFormAttrs) {
  const cleaned = stripSmartwatchSpecs(specs)
  const next: SpecLike[] = []
  const type = labelOf(PRODUCT_TYPES, attrs.type)
  const sports = labelsOf(SPORT_OPTIONS, attrs.sports)
  const utilities = labelsOf(UTILITY_OPTIONS, attrs.utilities)
  const faceSize = labelOf(FACE_SIZE_OPTIONS, attrs.faceSize)
  const faceShape = labelOf(FACE_SHAPE_OPTIONS, attrs.faceShape)
  const battery = labelOf(BATTERY_OPTIONS, attrs.battery)
  const health = labelsOf(HEALTH_OPTIONS, attrs.health)
  const water = labelsOf(WATER_OPTIONS, attrs.water)
  if (type) next.push({ label: SW_TYPE_SPEC, value: type })
  if (sports) next.push({ label: SW_SPORT_SPEC, value: sports })
  if (utilities) next.push({ label: SW_UTILITY_SPEC, value: utilities })
  if (faceSize) next.push({ label: SW_FACE_SIZE_SPEC, value: faceSize })
  if (faceShape) next.push({ label: SW_FACE_SHAPE_SPEC, value: faceShape })
  if (battery) next.push({ label: SW_BATTERY_SPEC, value: battery })
  if (health) next.push({ label: SW_HEALTH_SPEC, value: health })
  if (water) next.push({ label: SW_WATER_SPEC, value: water })
  return [...next, ...cleaned]
}

export function smartwatchAdminLabel(product: SmartwatchProductLike) {
  if (String(product.category) !== 'smartwatch') return ''
  const attrs = readSmartwatchFormAttrs(product)
  const type = labelOf(PRODUCT_TYPES, attrs.type)
  const face = labelOf(FACE_SIZE_OPTIONS, attrs.faceSize)
  if (type && face) return `${type} · ${face}`
  return type || face || labelOf(FACE_SHAPE_OPTIONS, attrs.faceShape)
}

export function toggleSmartwatchAttr(list: string[], value: string) {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value]
}
