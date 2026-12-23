import type { Product } from '@/lib/products'

function catalogBaseUrl() {
  if (typeof window === 'undefined') {
    return process.env.BACKEND_API_URL || 'http://localhost:8081'
  }
  return process.env.NEXT_PUBLIC_API_URL || ''
}

export async function fetchProducts(params?: { category?: string; q?: string }): Promise<Product[]> {
  const search = new URLSearchParams()
  if (params?.category) search.set('category', params.category)
  if (params?.q) search.set('q', params.q)
  const suffix = search.toString() ? `?${search}` : ''
  try {
    const response = await fetch(`${catalogBaseUrl()}/api/products${suffix}`, { cache: 'no-store' })
    if (!response.ok) return []
    return (await response.json()) as Product[]
  } catch {
    return []
  }
}

export type PublicProductVariant = {
  id: number
  storage: string
  color: string
  colorName: string
  stock: number
  unitPrice: number
  originalPrice?: number | null
  image?: string | null
}

export async function fetchProductVariants(slug: string): Promise<PublicProductVariant[]> {
  try {
    const response = await fetch(`${catalogBaseUrl()}/api/products/${encodeURIComponent(slug)}/variants`, {
      cache: 'no-store',
    })
    if (!response.ok) return []
    return (await response.json()) as PublicProductVariant[]
  } catch {
    return []
  }
}

export async function fetchProductBySlug(slug: string): Promise<Product | undefined> {
  try {
    const response = await fetch(`${catalogBaseUrl()}/api/products/${encodeURIComponent(slug)}`, {
      cache: 'no-store',
    })
    if (!response.ok) return undefined
    return (await response.json()) as Product
  } catch {
    return undefined
  }
}

export async function fetchCartProduct(slug: string, productId: string): Promise<Product | undefined> {
  const bySlug = slug ? await fetchProductBySlug(slug) : undefined
  if (bySlug) return bySlug
  if (!productId) return undefined
  const products = await fetchProducts()
  return products.find((product) => product.id === String(productId))
}

/** Gợi ý kiểu 2: sản phẩm thường mua cùng (đồng xuất hiện trong đơn COMPLETED). */
export async function fetchFrequentlyBoughtTogether(
  slug: string,
  limit = 8,
): Promise<Product[]> {
  try {
    const response = await fetch(
      `${catalogBaseUrl()}/api/products/${encodeURIComponent(slug)}/frequently-bought-together?limit=${limit}`,
      { cache: 'no-store' },
    )
    if (!response.ok) return []
    return (await response.json()) as Product[]
  } catch {
    return []
  }
}

/** Sản phẩm tương tự: cùng danh mục, cùng phân khúc giá, đa dạng hãng. */
export async function fetchSimilarProducts(
  slug: string,
  limit = 8,
): Promise<Product[]> {
  try {
    const response = await fetch(
      `${catalogBaseUrl()}/api/products/${encodeURIComponent(slug)}/similar?limit=${limit}`,
      { cache: 'no-store' },
    )
    if (!response.ok) return []
    return (await response.json()) as Product[]
  } catch {
    return []
  }
}

/** Phụ kiện tương thích theo spec Tương thích / Mã model. */
export async function fetchCompatibleAccessories(
  slug: string,
  limit = 8,
): Promise<Product[]> {
  try {
    const response = await fetch(
      `${catalogBaseUrl()}/api/products/${encodeURIComponent(slug)}/compatible-accessories?limit=${limit}`,
      { cache: 'no-store' },
    )
    if (!response.ok) return []
    return (await response.json()) as Product[]
  } catch {
    return []
  }
}
