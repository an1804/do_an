'use client'

import { useParams, useSearchParams } from 'next/navigation'
import { Suspense, useEffect, useState } from 'react'
import AdminProductForm from '@/components/admin/AdminProductForm'
import {
  adminErrorMessage,
  adminProductReturnHref,
  listAdminProducts,
  type AdminProduct,
} from '@/lib/admin'

function AdminEditProductPageInner() {
  const params = useParams<{ id: string }>()
  const searchParams = useSearchParams()
  const [product, setProduct] = useState<AdminProduct | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const returnHref = adminProductReturnHref(searchParams, product)

  useEffect(() => {
    let alive = true
    void listAdminProducts()
      .then((items) => {
        if (!alive) return
        const found = items.find((item) => item.id === params.id) || null
        setProduct(found)
        if (!found) setError('Không tìm thấy sản phẩm')
      })
      .catch((err) => {
        if (alive) setError(adminErrorMessage(err))
      })
      .finally(() => {
        if (alive) setLoading(false)
      })
    return () => {
      alive = false
    }
  }, [params.id])

  if (loading) return <p className="rounded-xl border border-[#E5E7EB] bg-white p-6 text-[#667085]">Đang tải...</p>
  if (error || !product) {
    return <p className="rounded-xl border border-[#E5E7EB] bg-white p-6 text-[#D92D20]">{error || 'Không tìm thấy'}</p>
  }
  return <AdminProductForm product={product} returnHref={returnHref} />
}

export default function AdminEditProductPage() {
  return (
    <Suspense fallback={<p className="rounded-xl border border-[#E5E7EB] bg-white p-6 text-[#667085]">Đang tải...</p>}>
      <AdminEditProductPageInner />
    </Suspense>
  )
}
