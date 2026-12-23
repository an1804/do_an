export type ProductCategory = 'phone' | 'laptop' | 'accessory' | 'smartwatch' | 'tablet' | 'monitor' | 'tv'

export type Product = {
  id: string
  slug: string
  name: string
  category: ProductCategory
  price: number
  originalPrice?: number
  image: string
  shortDescription: string
  /** Real units sold from COMPLETED orders (API). */
  soldCount?: number
  /** Average customer star rating from reviews (API). */
  ratingAvg?: number
  /** Number of customer reviews (API). */
  ratingCount?: number
  specs: { label: string; value: string }[]
  variants?: ProductVariant[]
}

export type ProductVariant = {
  id?: number
  storage: string
  color: string
  colorName: string
  stock: number
  unitPrice: number
  originalPrice?: number | null
  image?: string | null
}

export function variantDisplayImage(product: Pick<Product, 'image'>, variant?: { image?: string | null } | null) {
  const colorImage = variant?.image?.trim()
  return colorImage || product.image
}

export const CATEGORIES: { slug: ProductCategory; label: string }[] = [
  { slug: 'phone', label: 'Điện thoại' },
  { slug: 'laptop', label: 'Laptop' },
  { slug: 'accessory', label: 'Phụ kiện' },
  { slug: 'smartwatch', label: 'Smartwatch' },
  { slug: 'tablet', label: 'Tablet' },
  { slug: 'monitor', label: 'Màn hình' },
  { slug: 'tv', label: 'TV' },
]

export function formatVnd(amount: number) {
  return `${new Intl.NumberFormat('vi-VN').format(amount)}₫`
}

export function discountPercent(product: Product) {
  if (!product.originalPrice || product.originalPrice <= product.price) return 0
  return Math.round((1 - product.price / product.originalPrice) * 100)
}

export function categoryLabel(slug: ProductCategory) {
  return CATEGORIES.find((item) => item.slug === slug)?.label ?? slug
}

export function getProductBySlug(products: Product[], slug: string) {
  return products.find((product) => product.slug === slug)
}

export function productBrand(product: Product) {
  // Prefer admin-set brand stored as spec "Thương hiệu"
  const fromSpec = product.specs
    ?.find((row) => row.label.trim().toLowerCase() === 'thương hiệu')
    ?.value?.trim()
  if (fromSpec) {
    const lower = fromSpec.toLowerCase()
    const cat = product.category
    if (cat === 'tablet' && (lower === 'apple' || lower === 'ipad' || lower === 'iphone')) return 'ipad'
    if (cat === 'laptop' && (lower === 'apple' || lower === 'macbook' || lower === 'iphone')) return 'macbook'
    if (lower === 'apple' || lower === 'iphone') return 'apple'
    if (lower === 'ipad') return 'ipad'
    if (lower === 'macbook') return 'macbook'
    if (lower === 'samsung') return 'samsung'
    if (lower === 'xiaomi') return 'xiaomi'
    if (lower === 'oppo') return 'oppo'
    if (lower === 'vivo') return 'vivo'
    if (lower === 'realme') return 'realme'
    if (lower === 'nokia') return 'nokia'
    if (lower === 'asus') return 'asus'
    if (lower === 'hp') return 'hp'
    if (lower === 'dell') return 'dell'
    if (lower === 'lenovo') return 'lenovo'
    if (lower === 'acer') return 'acer'
    if (lower === 'msi') return 'msi'
    if (lower === 'gigabyte') return 'gigabyte'
    if (lower === 'sony') return 'sony'
    if (lower === 'logitech') return 'logitech'
    if (lower === 'anker') return 'anker'
    if (lower === 'baseus') return 'baseus'
    if (lower === 'ugreen') return 'ugreen'
    if (lower === 'sandisk') return 'sandisk'
    if (lower === 'motorola') return 'motorola'
    if (lower === 'honor') return 'honor'
    if (lower === 'huawei') return 'huawei'
    if (lower === 'kidcare') return 'kidcare'
    if (lower === 'lg') return 'lg'
    if (lower === 'tcl') return 'tcl'
    if (/^[a-z0-9-]+$/.test(lower)) return lower
  }

  const name = product.name.toLowerCase()
  if (product.category === 'monitor') {
    if (name.includes('samsung') || name.includes('odyssey') || name.includes('viewfinity')) return 'samsung'
    if (name.includes('msi')) return 'msi'
    if (name.includes('asus') || name.includes('tuf') || name.includes('proart')) return 'asus'
    if (name.includes('dell')) return 'dell'
    if (name.includes('xiaomi')) return 'xiaomi'
    return 'other'
  }
  if (product.category === 'tablet') {
    if (name.includes('ipad') || name.includes('apple')) return 'ipad'
    if (name.includes('samsung') || name.includes('galaxy')) return 'samsung'
    if (name.includes('xiaomi') || name.includes('redmi')) return 'xiaomi'
    if (name.includes('oppo')) return 'oppo'
    if (name.includes('motorola') || name.includes('moto')) return 'motorola'
    if (name.includes('lenovo')) return 'lenovo'
    if (name.includes('honor')) return 'honor'
    return 'other'
  }
  if (product.category === 'laptop') {
    if (name.includes('macbook') || name.includes('apple')) return 'macbook'
    if (name.includes('asus') || name.includes('vivobook') || name.includes('zenbook') || name.includes('rog')) return 'asus'
    if (name.includes('hp') || name.includes('pavilion') || name.includes('victus')) return 'hp'
    if (name.includes('dell') || name.includes('xps') || name.includes('inspiron')) return 'dell'
    if (name.includes('lenovo') || name.includes('ideapad') || name.includes('legion')) return 'lenovo'
    if (name.includes('acer') || name.includes('aspire') || name.includes('nitro')) return 'acer'
    if (name.includes('msi')) return 'msi'
    if (name.includes('gigabyte')) return 'gigabyte'
    return 'other'
  }
  if (product.category === 'accessory') {
    if (name.includes('airpods') || name.includes('iphone') || name.includes('apple') || name.includes('ốp')) return 'apple'
    if (name.includes('samsung') || name.includes('galaxy') || name.includes('buds')) return 'samsung'
    if (name.includes('sony')) return 'sony'
    if (name.includes('logitech') || name.includes('mx master')) return 'logitech'
    if (name.includes('xiaomi') || name.includes('redmi')) return 'xiaomi'
    if (name.includes('anker')) return 'anker'
    if (name.includes('baseus')) return 'baseus'
    if (name.includes('ugreen')) return 'ugreen'
    if (name.includes('sandisk')) return 'sandisk'
    return 'other'
  }
  if (product.category === 'smartwatch') {
    if (name.includes('apple') || name.includes('iphone')) return 'apple'
    if (name.includes('samsung') || name.includes('galaxy')) return 'samsung'
    if (name.includes('xiaomi') || name.includes('redmi')) return 'xiaomi'
    if (name.includes('oppo')) return 'oppo'
    if (name.includes('huawei')) return 'huawei'
    if (name.includes('kidcare') || name.includes('kid care')) return 'kidcare'
    if (name.includes('realme')) return 'realme'
    return 'other'
  }
  if (name.includes('iphone') || name.includes('apple')) return 'apple'
  if (name.includes('samsung') || name.includes('galaxy')) return 'samsung'
  if (name.includes('xiaomi')) return 'xiaomi'
  if (name.includes('oppo')) return 'oppo'
  if (name.includes('vivo')) return 'vivo'
  if (name.includes('realme')) return 'realme'
  if (name.includes('nokia')) return 'nokia'
  return 'other'
}

export function filterProducts(products: Product[], query?: string, category?: string, brand?: string) {
  const normalizedQuery = query?.trim().toLowerCase() ?? ''
  const normalizedCategory = category?.trim() as ProductCategory | undefined
  const normalizedBrand = brand?.trim().toLowerCase() ?? ''

  return products.filter((product) => {
    const matchCategory = !normalizedCategory || product.category === normalizedCategory
    const matchQuery =
      !normalizedQuery ||
      product.name.toLowerCase().includes(normalizedQuery) ||
      categoryLabel(product.category).toLowerCase().includes(normalizedQuery)
    const matchBrand = !normalizedBrand || productBrand(product) === normalizedBrand
    return matchCategory && matchQuery && matchBrand
  })
}

export function sortProducts(products: Product[], sort: string) {
  const list = [...products]
  if (sort === 'new') {
    return list.sort((a, b) => Number(b.id.replace(/\D/g, '')) - Number(a.id.replace(/\D/g, '')))
  }
  if (sort === 'sold') {
    return list.sort((a, b) => promoMeta(b).sold - promoMeta(a).sold)
  }
  if (sort === 'discount') {
    return list.sort((a, b) => discountPercent(b) - discountPercent(a))
  }
  if (sort === 'price' || sort === 'price-asc') {
    return list.sort((a, b) => catalogDisplayPrice(a) - catalogDisplayPrice(b))
  }
  if (sort === 'price-desc') {
    return list.sort((a, b) => catalogDisplayPrice(b) - catalogDisplayPrice(a))
  }
  return list
}

export function featuredProducts(products: Product[]) {
  return products.filter((product) => Boolean(product.originalPrice)).concat(
    products.filter((product) => !product.originalPrice).slice(0, 2),
  )
}

export function saleProducts(products: Product[]) {
  return products.filter((product) => Boolean(product.originalPrice))
}

const CAPACITY_ORDER = ['4 MB', '8 MB', '16 MB', '32 MB', '64 MB', '128 MB', '32 GB', '64 GB', '128 GB', '256 GB', '512 GB', '1 TB', '2 TB']

export function sortStorages(storages: string[]) {
  return [...storages].sort((a, b) => {
    const left = CAPACITY_ORDER.indexOf(a)
    const right = CAPACITY_ORDER.indexOf(b)
    if (left === -1 && right === -1) return a.localeCompare(b, 'vi')
    if (left === -1) return 1
    if (right === -1) return -1
    return left - right
  })
}

export function productVariants(product: Product) {
  return (product.variants || []).filter((row) => row.storage || row.color)
}

export function storagesFromCapacitySpec(spec: string) {
  const slash = spec.indexOf('/')
  const romPart = slash >= 0 ? spec.slice(slash + 1) : spec
  return sortStorages([
    ...new Set(
      [...romPart.matchAll(/(\d+)\s*(MB|GB|TB)/gi)].map((match) => `${match[1]} ${match[2].toUpperCase()}`),
    ),
  ])
}

export function productStorages(product: Product) {
  const fromVariants = [...new Set(productVariants(product).map((row) => row.storage).filter(Boolean))]
  if (fromVariants.length > 0) return sortStorages(fromVariants)
  const romSpec =
    product.specs.find((item) => item.label === 'RAM / ROM')?.value ??
    product.specs.find((item) => item.label === 'RAM / SSD')?.value ??
    ''
  return storagesFromCapacitySpec(romSpec)
}

export function storagePrice(product: Product, storage?: string) {
  const rows = productVariants(product).filter((row) => !storage || row.storage === storage)
  if (rows.length === 0) return product.price
  return Math.min(...rows.map((row) => row.unitPrice || product.price))
}

export function defaultListingStorage(product: Product) {
  const storages = productStorages(product)
  const stocked = storages.find((storage) =>
    productVariants(product).some((row) => row.storage === storage && row.stock > 0),
  )
  return stocked || storages[0] || ''
}

export function productColorDots(product: Product) {
  const colors = [...new Set(productVariants(product).map((row) => row.color).filter(Boolean))]
  return colors
}

export function listingMeta(product: Product) {
  if (product.category === 'monitor') {
    const size = product.specs.find((item) => item.label === 'Kích thước')?.value ?? ''
    const panel = (product.specs.find((item) => item.label === 'Tấm nền')?.value ?? '').split(',')[0].trim()
    const hz = product.specs.find((item) => item.label === 'Tần số quét')?.value ?? ''
    const specChips = [panel, hz, size.replace(/inch/i, '"').replace(/\s+"/,'"')].filter(Boolean)
    return {
      specChips,
      storages: [],
      defaultStorage: '',
      colors: { samsung: ['#1C1C1C', '#C5A46E', '#4B7BBE'], msi: ['#C8102E', '#1A1A1A', '#C0C0C0'], asus: ['#1A1A1A', '#00A3E0', '#C0C0C0'], dell: ['#007DB8', '#1A1A1A', '#C0C0C0'], xiaomi: ['#1A1A1A', '#2F6FED', '#C0C0C0'] }[
        productBrand(product)
      ] ?? ['#1A1A1A', '#C0C0C0', '#4A90D9'],
    }
  }

  // Accessories / smartwatch: no storage GB selector on cards or PDP.
  if (product.category === 'accessory' || product.category === 'smartwatch') {
    return {
      specChips: [],
      storages: [],
      defaultStorage: '',
      colors: ['#1A1A1A', '#C0C0C0', '#4A90D9'],
    }
  }

  const screen = product.specs.find((item) => item.label === 'Màn hình')?.value ?? ''
  const screenMatch = screen.match(/^(\d+(?:\.\d+)?)\s*inch\s+(.+)$/i)
  const specChips = screenMatch ? [screenMatch[2], `${screenMatch[1]}"`] : []

  const selected = defaultListingStorage(product)
  const storages = productStorages(product).map((label) => ({ label, active: label === selected }))

  const palettes: Record<string, string[]> = {
    apple: ['#6B1C2A', '#B8C9D4', '#2C2C2C', '#D9D4CE'],
    samsung: ['#1C1C1C', '#C5A46E', '#4B7BBE', '#E8E4DC'],
    xiaomi: ['#1A1A1A', '#2F6FED', '#C0C0C0', '#E6E6E6'],
    oppo: ['#F5F5F0', '#1A1A1A', '#5B8DEF', '#C4A574'],
    vivo: ['#E8B4B8', '#2D2D2D', '#9BB7D4', '#F2F2F2'],
    realme: ['#FFCC00', '#1A1A1A', '#3D7EAA', '#E8E8E8'],
    nokia: ['#124191', '#1A1A1A', '#C0C0C0'],
    asus: ['#1A1A1A', '#00A3E0', '#C0C0C0', '#E8E8E8'],
    hp: ['#0096D6', '#1A1A1A', '#C0C0C0', '#F2F2F2'],
    dell: ['#007DB8', '#1A1A1A', '#C0C0C0'],
    macbook: ['#2C2C2C', '#B8C9D4', '#D9D4CE', '#6B1C2A'],
    lenovo: ['#E2231A', '#1A1A1A', '#C0C0C0'],
    acer: ['#83B81A', '#1A1A1A', '#C0C0C0'],
    msi: ['#C8102E', '#1A1A1A', '#C0C0C0'],
    gigabyte: ['#E31E24', '#1A1A1A', '#C0C0C0'],
    ipad: ['#2C2C2C', '#B8C9D4', '#D9D4CE', '#6B1C2A'],
    motorola: ['#5C5C5C', '#1A1A1A', '#C0C0C0'],
    honor: ['#111111', '#C0C0C0', '#4A90D9'],
  }

  const variantColors = productColorDots(product)
  return {
    specChips,
    storages,
    defaultStorage: selected,
    colors: variantColors.length > 0 ? variantColors : palettes[productBrand(product)] ?? ['#1A1A1A', '#C0C0C0', '#4A90D9'],
  }
}

export function listingPrice(product: Product, storage?: string) {
  return storagePrice(product, storage)
}

export function listingOriginalPrice(product: Product, storage?: string) {
  const rows = productVariants(product).filter((row) => !storage || row.storage === storage)
  const fromVariant = rows
    .map((row) => row.originalPrice)
    .filter((value): value is number => typeof value === 'number' && value > 0)
  const price = listingPrice(product, storage)
  if (fromVariant.length > 0) {
    const original = Math.max(...fromVariant)
    return original > price ? original : undefined
  }
  return product.originalPrice && product.originalPrice > price ? product.originalPrice : undefined
}

function usesCapacityListing(product: Product) {
  return product.category === 'phone' || product.category === 'laptop' || product.category === 'tablet'
}

export function catalogDisplayPrice(product: Product) {
  if (!usesCapacityListing(product)) return listingPrice(product)
  return listingPrice(product, defaultListingStorage(product) || undefined)
}

export function catalogDisplayOriginal(product: Product) {
  if (!usesCapacityListing(product)) return listingOriginalPrice(product)
  return listingOriginalPrice(product, defaultListingStorage(product) || undefined)
}

export function catalogDisplayName(product: Product) {
  if (!usesCapacityListing(product)) return product.name
  const storage = defaultListingStorage(product)
  return storage ? listingName(product, storage) : product.name
}

export function listingName(product: Product, storage: string) {
  const compact = storage.replace(' ', '')
  if (/(\d+\s*MB|\d+\s*GB|\d+\s*TB)/i.test(product.name)) {
    return product.name.replace(/(\d+\s*MB|\d+\s*GB|\d+\s*TB)(?!.*\d+\s*(MB|GB|TB))/i, compact)
  }
  return `${product.name} ${compact}`
}

export function promoMeta(product: Product) {
  const ratingCount = typeof product.ratingCount === 'number' ? Math.max(0, product.ratingCount) : 0
  const rating =
    ratingCount > 0 && typeof product.ratingAvg === 'number'
      ? Math.round(Math.max(0, product.ratingAvg) * 10) / 10
      : null
  const sold = typeof product.soldCount === 'number' ? Math.max(0, product.soldCount) : 0
  return { rating, ratingCount, sold }
}

export function formatSold(count: number) {
  if (count >= 1000) {
    const compact = (count / 1000).toFixed(1).replace(/\.0$/, '').replace('.', ',')
    return `Đã bán ${compact}k`
  }
  return `Đã bán ${count}`
}
