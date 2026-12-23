'use client'

import { useEffect } from 'react'

export const CATEGORY_TOP_ID = 'category-top'

export default function ScrollToCategoryTop({ categoryKey }: { categoryKey: string }) {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [categoryKey])

  return null
}
