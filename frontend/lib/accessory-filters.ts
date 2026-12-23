import { productBrand, type Product } from '@/lib/products'

export type AccessoryKind = 'phone' | 'laptop' | 'both'

export type AccessorySubtype =
  | 'powerbank'
  | 'charger'
  | 'cable'
  | 'earphone'
  | 'bag'
  | 'mouse'
  | 'keyboard'
  | 'usb'

export const ACCESSORY_GROUP_SPEC = 'Nhóm phụ kiện'
export const ACCESSORY_TYPE_SPEC = 'Loại phụ kiện'

export const ACCESSORY_KINDS = [
  { slug: 'phone' as const, label: 'Phụ kiện điện thoại', value: 'Điện thoại' },
  { slug: 'laptop' as const, label: 'Phụ kiện laptop, PC', value: 'Laptop' },
]

export const PHONE_ACCESSORY_SUBTYPES: { slug: AccessorySubtype; label: string }[] = [
  { slug: 'powerbank', label: 'Sạc dự phòng' },
  { slug: 'charger', label: 'Củ sạc' },
  { slug: 'cable', label: 'Dây sạc' },
  { slug: 'earphone', label: 'Tai nghe' },
]

export const LAPTOP_ACCESSORY_SUBTYPES: { slug: AccessorySubtype; label: string }[] = [
  { slug: 'bag', label: 'Túi đựng laptop' },
  { slug: 'earphone', label: 'Tai nghe' },
  { slug: 'mouse', label: 'Chuột' },
  { slug: 'keyboard', label: 'Bàn phím' },
  { slug: 'usb', label: 'USB' },
]

export const ACCESSORY_BRANDS = [
  { slug: 'apple', label: 'Apple', src: '/brands/iphone.png' },
  { slug: 'samsung', label: 'Samsung', src: '/brands/samsung.png' },
  { slug: 'sony', label: 'Sony', src: '/brands/sony.png' },
  { slug: 'logitech', label: 'Logitech', src: '/brands/logitech.png' },
  { slug: 'xiaomi', label: 'Xiaomi', src: '/brands/xiaomi.png' },
  { slug: 'sandisk', label: 'SanDisk' },
  { slug: 'anker', label: 'Anker' },
  { slug: 'baseus', label: 'Baseus' },
  { slug: 'ugreen', label: 'Ugreen' },
]

const SUBTYPE_ALIASES: Record<AccessorySubtype, string[]> = {
  powerbank: ['sạc dự phòng', 'sac du phong', 'power bank', 'powerbank'],
  charger: ['củ sạc', 'cu sac', 'adapter sạc', 'wall charger', 'củ sạc nhanh'],
  cable: ['dây sạc', 'day sac', 'cáp sạc', 'cap sac', 'charging cable', 'lightning cable'],
  earphone: ['tai nghe', 'airpods', 'buds', 'headphone', 'earbud', 'headset', 'wh-1000'],
  bag: ['túi đựng', 'tui dung', 'balo laptop', 'laptop bag', 'sleeve laptop', 'túi laptop'],
  mouse: ['chuột', 'chuot', 'mouse', 'mx master'],
  keyboard: ['bàn phím', 'ban phim', 'keyboard'],
  usb: ['usb 3', 'usb-a', 'usb flash', 'usb 64', 'usb 128', 'thumb drive', 'flash drive', 'usb otg'],
}

function specValue(product: Product, label: string) {
  return product.specs.find((item) => item.label.toLowerCase() === label.toLowerCase())?.value?.trim() ?? ''
}

function haystack(product: Product) {
  return `${product.name} ${product.shortDescription} ${product.specs.map((s) => `${s.label} ${s.value}`).join(' ')}`.toLowerCase()
}

function matchAlias(hay: string, aliases: string[]) {
  return aliases.some((alias) => hay.includes(alias))
}

/** Classify accessory into phone / laptop / both. */
export function accessoryKind(product: Product): AccessoryKind {
  const group = specValue(product, 'Nhóm phụ kiện').toLowerCase()
  if (group.includes('điện thoại') || group === 'phone') return 'phone'
  if (group.includes('laptop') || group.includes('pc') || group === 'laptop') return 'laptop'
  if (group.includes('cả') || group.includes('chung') || group === 'both') return 'both'

  const subtype = accessorySubtype(product)
  if (subtype === 'powerbank' || subtype === 'charger' || subtype === 'cable') return 'phone'
  if (subtype === 'bag' || subtype === 'mouse' || subtype === 'keyboard' || subtype === 'usb') return 'laptop'
  if (subtype === 'earphone') return 'both'

  const hay = haystack(product)
  const phoneHints = ['iphone', 'ốp', 'op lung', 'galaxy buds', 'điện thoại']
  const laptopHints = ['chuột', 'mouse', 'bàn phím', 'keyboard', 'hub', 'dock', 'mx master', 'laptop', 'pc']

  const phoneHit = phoneHints.some((h) => hay.includes(h))
  const laptopHit = laptopHints.some((h) => hay.includes(h))
  if (phoneHit && laptopHit) return 'both'
  if (laptopHit) return 'laptop'
  if (phoneHit) return 'phone'
  return 'both'
}

export function accessorySubtype(product: Product): AccessorySubtype | '' {
  const loai = specValue(product, 'Loại phụ kiện').toLowerCase()
  if (loai) {
    if (loai.includes('dự phòng') || loai.includes('power')) return 'powerbank'
    if (loai.includes('dây') || loai.includes('cáp') || loai.includes('cable')) return 'cable'
    if (loai.includes('củ') || loai.includes('adapter') || loai === 'charger') return 'charger'
    if (loai.includes('tai nghe') || loai.includes('earphone') || loai.includes('headphone')) return 'earphone'
    if (loai.includes('túi') || loai.includes('bag') || loai.includes('balo')) return 'bag'
    if (loai.includes('chuột') || loai.includes('mouse')) return 'mouse'
    if (loai.includes('bàn phím') || loai.includes('keyboard')) return 'keyboard'
    if (loai.includes('usb')) return 'usb'
  }

  const hay = haystack(product)
  // Order matters: powerbank/cable before generic charger; mouse/keyboard before usb.
  if (matchAlias(hay, SUBTYPE_ALIASES.powerbank)) return 'powerbank'
  if (matchAlias(hay, SUBTYPE_ALIASES.cable)) return 'cable'
  if (matchAlias(hay, SUBTYPE_ALIASES.charger)) return 'charger'
  if (matchAlias(hay, SUBTYPE_ALIASES.bag)) return 'bag'
  if (matchAlias(hay, SUBTYPE_ALIASES.keyboard)) return 'keyboard'
  if (matchAlias(hay, SUBTYPE_ALIASES.mouse)) return 'mouse'
  if (matchAlias(hay, SUBTYPE_ALIASES.usb)) return 'usb'
  if (matchAlias(hay, SUBTYPE_ALIASES.earphone)) return 'earphone'
  return ''
}

export function matchesAccessoryKind(product: Product, kind: string) {
  if (!kind || kind === 'all') return true
  const resolved = accessoryKind(product)
  if (kind === 'phone') return resolved === 'phone' || resolved === 'both'
  if (kind === 'laptop') return resolved === 'laptop' || resolved === 'both'
  return true
}

export function matchesAccessorySubtype(product: Product, subtype: string) {
  if (!subtype) return true
  return accessorySubtype(product) === subtype
}

export function accessorySubtypesForKind(kind: string) {
  if (kind === 'phone') return PHONE_ACCESSORY_SUBTYPES
  if (kind === 'laptop') return LAPTOP_ACCESSORY_SUBTYPES
  // "Tất cả": unique by slug, phone list first then laptop-only
  const seen = new Set<string>()
  const merged: { slug: AccessorySubtype; label: string }[] = []
  for (const item of [...PHONE_ACCESSORY_SUBTYPES, ...LAPTOP_ACCESSORY_SUBTYPES]) {
    if (seen.has(item.slug)) continue
    seen.add(item.slug)
    merged.push(item)
  }
  return merged
}

export function filterAccessories(products: Product[], kind: string, brand = '', subtype = '') {
  return products.filter((product) => {
    if (product.category !== 'accessory') return false
    if (!matchesAccessoryKind(product, kind)) return false
    if (!matchesAccessorySubtype(product, subtype)) return false
    if (brand && productBrand(product) !== brand) return false
    return true
  })
}

type SpecLike = { label: string; value: string }

type AccessoryProductLike = {
  id?: string
  slug?: string
  name: string
  category: string
  price?: number
  image?: string
  shortDescription?: string
  specs?: SpecLike[] | null
}

export function toAccessoryProduct(product: AccessoryProductLike): Product {
  return {
    id: product.id || '0',
    slug: product.slug || '',
    name: product.name,
    category: (product.category as Product['category']) || 'accessory',
    price: product.price || 0,
    image: product.image || '',
    shortDescription: product.shortDescription || '',
    specs: product.specs || [],
  }
}

export function accessoryGroupSlugFromSpecs(specs: SpecLike[] | null | undefined): '' | 'phone' | 'laptop' {
  const group = (specs || []).find((row) => row.label.trim().toLowerCase() === ACCESSORY_GROUP_SPEC.toLowerCase())
    ?.value
    ?.trim()
    .toLowerCase()
  if (!group) return ''
  if (group.includes('điện thoại') || group === 'phone') return 'phone'
  if (group.includes('laptop') || group.includes('pc')) return 'laptop'
  return ''
}

export function accessorySubtypeSlugFromProduct(product: AccessoryProductLike): AccessorySubtype | '' {
  if (String(product.category) !== 'accessory') return ''
  return accessorySubtype(toAccessoryProduct(product))
}

export function accessoryKindSlugFromProduct(product: AccessoryProductLike): AccessoryKind | '' {
  if (String(product.category) !== 'accessory') return ''
  return accessoryKind(toAccessoryProduct(product))
}

export function accessorySubtypeLabel(slug: string) {
  return accessorySubtypesForKind('all').find((item) => item.slug === slug)?.label || ''
}

export function accessoryGroupLabel(slug: string) {
  return ACCESSORY_KINDS.find((item) => item.slug === slug)?.label || ''
}

/** Compact label for admin/seller lists, e.g. "Điện thoại · Sạc dự phòng". */
export function accessoryAdminLabel(product: AccessoryProductLike) {
  if (String(product.category) !== 'accessory') return ''
  const mapped = toAccessoryProduct(product)
  const kind = accessoryKind(mapped)
  const subtype = accessorySubtype(mapped)
  const kindLabel =
    kind === 'phone' ? 'Điện thoại' : kind === 'laptop' ? 'Laptop, PC' : kind === 'both' ? 'Chung' : ''
  const typeLabel = accessorySubtypeLabel(subtype)
  if (kindLabel && typeLabel) return `${kindLabel} · ${typeLabel}`
  return kindLabel || typeLabel
}

export function upsertAccessorySpecs(
  specs: SpecLike[],
  groupSlug: 'phone' | 'laptop' | '',
  subtypeSlug: AccessorySubtype | '',
) {
  const cleaned = specs.filter((row) => {
    const label = row.label.trim().toLowerCase()
    return label !== ACCESSORY_GROUP_SPEC.toLowerCase() && label !== ACCESSORY_TYPE_SPEC.toLowerCase()
  })
  const group = ACCESSORY_KINDS.find((item) => item.slug === groupSlug)
  const subtype = accessorySubtypesForKind(groupSlug || 'all').find((item) => item.slug === subtypeSlug)
  const next: SpecLike[] = []
  if (group) next.push({ label: ACCESSORY_GROUP_SPEC, value: group.value })
  if (subtype) next.push({ label: ACCESSORY_TYPE_SPEC, value: subtype.label })
  return [...next, ...cleaned]
}

export function stripAccessorySpecs(specs: SpecLike[]) {
  return specs.filter((row) => {
    const label = row.label.trim().toLowerCase()
    return label !== ACCESSORY_GROUP_SPEC.toLowerCase() && label !== ACCESSORY_TYPE_SPEC.toLowerCase()
  })
}
