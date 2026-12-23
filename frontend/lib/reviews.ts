import api from '@/lib/api'
import { getApiErrorMessage } from '@/lib/auth'

export type ProductReview = {
  id: number
  productId?: number
  productName?: string
  productSlug?: string
  authorName: string
  rating: number
  comment: string
  hidden?: boolean
  reply?: string | null
  replyAuthorName?: string | null
  repliedAt?: string | null
  createdAt: string
}

export type ProductReviewsPayload = {
  average: number
  count: number
  star5: number
  star4: number
  star3: number
  star2: number
  star1: number
  reviews: ProductReview[]
}

function reviewsBaseUrl() {
  if (typeof window === 'undefined') {
    return process.env.BACKEND_API_URL || 'http://localhost:8081'
  }
  return process.env.NEXT_PUBLIC_API_URL || ''
}

export async function fetchProductReviews(slug: string, limit = 20): Promise<ProductReviewsPayload> {
  try {
    const response = await fetch(
      `${reviewsBaseUrl()}/api/products/${encodeURIComponent(slug)}/reviews?limit=${limit}`,
      { cache: 'no-store' },
    )
    if (!response.ok) {
      return emptyReviews()
    }
    return (await response.json()) as ProductReviewsPayload
  } catch {
    return emptyReviews()
  }
}

export type CustomerReviewable = {
  productId: number
  productSlug: string
  productName: string
  productImage?: string | null
  orderCode: string
  completedAt: string
  reviewDeadline: string
  daysLeft: number
}

export async function createProductReview(payload: {
  productId: string | number
  rating: number
  comment: string
}): Promise<ProductReview> {
  const { data } = await api.post<ProductReview>('/api/customer/reviews', {
    productId: Number(payload.productId),
    rating: payload.rating,
    comment: payload.comment,
  })
  return data
}

export async function listCustomerPendingReviews() {
  const { data } = await api.get<CustomerReviewable[]>('/api/customer/reviews/pending')
  return data
}

export async function listMyReviews() {
  const { data } = await api.get<ProductReview[]>('/api/customer/reviews')
  return data
}

export async function listAdminReviews(params?: { q?: string; hidden?: boolean | null }) {
  const { data } = await api.get<ProductReview[]>('/api/admin/reviews', {
    params: {
      q: params?.q?.trim() || undefined,
      hidden: params?.hidden == null ? undefined : params.hidden,
    },
  })
  return data
}

export async function setAdminReviewHidden(id: number, hidden: boolean) {
  const { data } = await api.put<ProductReview>(`/api/admin/reviews/${id}/visibility`, { hidden })
  return data
}

export async function replyAdminReview(id: number, reply: string) {
  const { data } = await api.put<ProductReview>(`/api/admin/reviews/${id}/reply`, { reply })
  return data
}

export async function listSellerReviews(params?: { q?: string }) {
  const { data } = await api.get<ProductReview[]>('/api/seller/reviews', {
    params: { q: params?.q?.trim() || undefined },
  })
  return data
}

export async function replySellerReview(id: number, reply: string) {
  const { data } = await api.put<ProductReview>(`/api/seller/reviews/${id}/reply`, { reply })
  return data
}

export function reviewErrorMessage(error: unknown) {
  return getApiErrorMessage(error, 'Không thể gửi phản hồi / đánh giá.')
}

export function formatReviewTime(value?: string | null) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleString('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

export function emptyReviews(): ProductReviewsPayload {
  return {
    average: 0,
    count: 0,
    star5: 0,
    star4: 0,
    star3: 0,
    star2: 0,
    star1: 0,
    reviews: [],
  }
}

export function starShare(count: number, total: number) {
  if (total < 1) return 0
  return Math.round((count / total) * 100)
}
