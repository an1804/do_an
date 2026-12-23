import type { Product } from '@/lib/products'

const FBT_LIMIT = 2
const COMPAT_LIMIT = 2
const SIMILAR_LIMIT = 4

type ModelKeys = {
  ids: Set<string>
  slugs: Set<string>
}

function modelId(product: Pick<Product, 'id'>) {
  return String(product.id ?? '').trim()
}

function collectKeys(products: Array<Pick<Product, 'id' | 'slug'>>): ModelKeys {
  const ids = new Set<string>()
  const slugs = new Set<string>()
  for (const product of products) {
    const id = modelId(product)
    if (id) ids.add(id)
    if (product.slug) slugs.add(product.slug)
  }
  return { ids, slugs }
}

function overlaps(product: Product, keys: ModelKeys) {
  const id = modelId(product)
  return (id !== '' && keys.ids.has(id)) || (!!product.slug && keys.slugs.has(product.slug))
}

function mergeKeys(...groups: ModelKeys[]): ModelKeys {
  const ids = new Set<string>()
  const slugs = new Set<string>()
  for (const group of groups) {
    for (const id of group.ids) ids.add(id)
    for (const slug of group.slugs) slugs.add(slug)
  }
  return { ids, slugs }
}

function takeUnique(products: Product[], blocked: ModelKeys, limit: number) {
  const seen = collectKeys([])
  const result: Product[] = []
  for (const product of products) {
    if (overlaps(product, blocked) || overlaps(product, seen)) continue
    const id = modelId(product)
    if (id) seen.ids.add(id)
    if (product.slug) seen.slugs.add(product.slug)
    result.push(product)
    if (result.length >= limit) break
  }
  return result
}

/** Model trùng với Thường mua cùng chỉ hiện trong mục đó. */
export function pickProductPageRecommendations(
  frequentlyBought: Product[],
  compatibleAccessories: Product[],
  related: Product[],
  current?: Pick<Product, 'id' | 'slug'>,
) {
  const currentKeys = collectKeys(current ? [current] : [])
  const fbt = takeUnique(frequentlyBought, currentKeys, FBT_LIMIT)
  const fbtKeys = collectKeys(fbt)
  const compat = takeUnique(compatibleAccessories, mergeKeys(currentKeys, fbtKeys), COMPAT_LIMIT)
  const similar = takeUnique(related, mergeKeys(currentKeys, fbtKeys, collectKeys(compat)), SIMILAR_LIMIT)
  return { fbt, compat, similar }
}
