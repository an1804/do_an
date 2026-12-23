import type { Product, ProductCategory } from '@/lib/products'

export type RecentlyViewedItem = {
  id: string
  slug: string
  name: string
  image: string
  price: number
  category: ProductCategory | string
  viewedAt: number
}

type RecentlyViewedViewer = {
  role?: string | null
  email?: string | null
} | null

const STORAGE_KEY_PREFIX = 'tgcn-recently-viewed'
/** Legacy shared key (pre per-account) — cleared so sessions no longer leak across users. */
const LEGACY_STORAGE_KEY = 'tgcn-recently-viewed'
const MAX_ITEMS = 12
export const RECENTLY_VIEWED_EVENT = 'tgcn-recently-viewed-changed'

let activeViewerKey = 'guest'

function canUseStorage() {
  return typeof window !== 'undefined'
}

function notifyChanged() {
  if (!canUseStorage()) return
  window.dispatchEvent(new Event(RECENTLY_VIEWED_EVENT))
}

function purgeLegacySharedHistory() {
  if (!canUseStorage()) return
  try {
    window.localStorage.removeItem(LEGACY_STORAGE_KEY)
  } catch {
    // ignore
  }
}

function viewerStorageKey(viewerKey: string) {
  return `${STORAGE_KEY_PREFIX}:${viewerKey}`
}

export function resolveRecentlyViewedViewerKey(viewer: RecentlyViewedViewer) {
  const email = viewer?.email?.trim().toLowerCase()
  const role = (viewer?.role || '').trim().toUpperCase()
  if (!email || !role) return 'guest'
  // Only customers keep personal browse history for homepage gợi ý kiểu 1.
  if (role !== 'CUSTOMER') return `staff:${role.toLowerCase()}:${email}`
  return `customer:${email}`
}

/** Call on login / logout / session restore so history does not leak across accounts. */
export function setRecentlyViewedViewer(viewer: RecentlyViewedViewer) {
  if (!canUseStorage()) return
  purgeLegacySharedHistory()
  const next = resolveRecentlyViewedViewerKey(viewer)
  if (next === activeViewerKey) {
    notifyChanged()
    return
  }
  activeViewerKey = next
  notifyChanged()
}

export function getRecentlyViewedViewerKey() {
  return activeViewerKey
}

/** Staff (seller/admin) should not surface shop “đã xem” gợi ý kiểu 1. */
export function shouldShowRecentlyViewed(viewer: RecentlyViewedViewer) {
  const role = (viewer?.role || '').trim().toUpperCase()
  return !role || role === 'CUSTOMER'
}

function storageKey() {
  return viewerStorageKey(activeViewerKey)
}

function readRaw(): RecentlyViewedItem[] {
  if (!canUseStorage()) return []
  try {
    const raw = window.localStorage.getItem(storageKey())
    if (!raw) return []
    const parsed = JSON.parse(raw) as RecentlyViewedItem[]
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (item) =>
        item &&
        typeof item.slug === 'string' &&
        item.slug.trim() &&
        typeof item.name === 'string' &&
        typeof item.image === 'string',
    )
  } catch {
    return []
  }
}

function writeRaw(items: RecentlyViewedItem[]) {
  if (!canUseStorage()) return
  try {
    window.localStorage.setItem(storageKey(), JSON.stringify(items.slice(0, MAX_ITEMS)))
    notifyChanged()
  } catch {
    // ignore quota / private mode
  }
}

export function listRecentlyViewed(excludeSlug?: string): RecentlyViewedItem[] {
  const list = readRaw().sort((a, b) => b.viewedAt - a.viewedAt)
  if (!excludeSlug) return list
  return list.filter((item) => item.slug !== excludeSlug)
}

export function trackProductView(product: Pick<Product, 'id' | 'slug' | 'name' | 'image' | 'price' | 'category'>) {
  if (!canUseStorage() || !product?.slug) return listRecentlyViewed()
  // Do not record staff browsing into recommendation history.
  if (activeViewerKey.startsWith('staff:')) return listRecentlyViewed()
  const next: RecentlyViewedItem = {
    id: String(product.id),
    slug: product.slug,
    name: product.name,
    image: product.image,
    price: product.price,
    category: product.category,
    viewedAt: Date.now(),
  }
  const others = readRaw().filter((item) => item.slug !== product.slug)
  const merged = [next, ...others].slice(0, MAX_ITEMS)
  writeRaw(merged)
  return merged
}

export function removeRecentlyViewed(slug: string) {
  if (!canUseStorage() || !slug) return listRecentlyViewed()
  const next = readRaw().filter((item) => item.slug !== slug)
  writeRaw(next)
  return next
}

export function clearRecentlyViewed() {
  if (!canUseStorage()) return
  window.localStorage.removeItem(storageKey())
  notifyChanged()
}
