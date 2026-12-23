'use client'

import { useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { setRecentlyViewedViewer, shouldShowRecentlyViewed, trackProductView } from '@/lib/recently-viewed'
import type { Product } from '@/lib/products'

/** Records the current PDP into local recently-viewed history (no UI). */
export default function TrackProductView({ product }: { product: Product }) {
  const { user, isAuthenticated, isLoading } = useAuth()

  useEffect(() => {
    if (isLoading) return
    const viewer = isAuthenticated ? user : null
    setRecentlyViewedViewer(viewer)
    if (!shouldShowRecentlyViewed(viewer)) return
    trackProductView(product)
  }, [
    isLoading,
    isAuthenticated,
    user,
    product.id,
    product.slug,
    product.name,
    product.image,
    product.price,
    product.category,
  ])

  return null
}
