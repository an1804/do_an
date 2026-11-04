'use client'

import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import AuthGate from '@/components/auth/AuthGate'
import SellerProductForm from '@/components/seller/SellerProductForm'
import SellerShell from '@/components/seller/SellerShell'
import { listSellerProducts, sellerErrorMessage, type SellerProduct } from '@/lib/seller'

export default function SellerEditProductPage() {
  return (
    <AuthGate roles={['SELLER']}>
      <SellerShell>
        <EditLoader />
      </SellerShell>
    </AuthGate>
  )
}

function EditLoader() {
  const params = useParams<{ id: string }>()
  const [product, setProduct] = useState<SellerProduct | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let alive = true
    void listSellerProducts()
      .then((items) => {
        if (!alive) return
        const found = items.find((item) => item.id === params.id) || null
        setProduct(found)
        if (!found) setError('Không tìm thấy sản phẩm')
      })
      .catch((err) => {
        if (alive) setError(sellerErrorMessage(err))
      })
      .finally(() => {
        if (alive) setLoading(false)
      })
    return () => {
      alive = false
    }
  }, [params.id])

  if (loading) return <p className="rounded-2xl bg-white p-6 text-[#667085]">Đang tải...</p>
  if (error || !product) {
    return <p className="rounded-2xl bg-white p-6 text-[#D92D20]">{error || 'Không tìm thấy sản phẩm'}</p>
  }
  return <SellerProductForm product={product} />
}
