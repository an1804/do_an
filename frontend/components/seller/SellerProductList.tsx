'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useState } from 'react'
import { categoryLabel, type ProductCategory } from '@/lib/products'
import {
  formatSellerPrice,
  hideSellerProduct,
  listSellerProducts,
  sellerErrorMessage,
  type SellerProduct,
} from '@/lib/seller'

export default function SellerProductList() {
  const [products, setProducts] = useState<SellerProduct[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [busyId, setBusyId] = useState<string | null>(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      setProducts(await listSellerProducts())
    } catch (err) {
      setError(sellerErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  const hide = async (product: SellerProduct) => {
    if (product.status === 'HIDDEN') return
    if (!window.confirm(`Ẩn sản phẩm "${product.name}" khỏi cửa hàng?`)) return
    setBusyId(product.id)
    setError('')
    try {
      await hideSellerProduct(product.id)
      await load()
    } catch (err) {
      setError(sellerErrorMessage(err))
    } finally {
      setBusyId(null)
    }
  }

  if (loading) {
    return <p className="rounded-2xl bg-white p-6 text-[#667085]">Đang tải sản phẩm...</p>
  }

  return (
    <div className="rounded-2xl bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-header text-[18px] font-bold">Sản phẩm của tôi</h2>
          <p className="mt-1 text-[#667085]">{products.length} sản phẩm</p>
        </div>
        <Link
          href="/seller/products/new"
          className="rounded-xl bg-buy-link px-4 py-2.5 font-semibold text-white"
        >
          + Thêm sản phẩm
        </Link>
      </div>

      {error ? <p className="mt-3 text-[13px] text-[#D92D20]">{error}</p> : null}

      {products.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-[#E5E7EB] px-4 py-10 text-center text-[#667085]">
          Chưa có sản phẩm. Bấm “Thêm sản phẩm” để đăng bán.
        </div>
      ) : (
        <ul className="mt-4 divide-y divide-[#E5E7EB]">
          {products.map((product) => (
            <li key={product.id} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center">
              <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-[#F2F4F7]">
                <Image src={product.image} alt="" width={64} height={64} className="size-16 object-contain" unoptimized />
              </div>
              <div className="min-w-0 flex-1">
                <p className="line-clamp-1 font-medium">{product.name}</p>
                <p className="mt-0.5 text-[13px] text-[#667085]">
                  {categoryLabel(product.category as ProductCategory)} · {product.slug}
                </p>
                <p className="mt-1 font-medium text-[#D92D20]">{formatSellerPrice(product.price)}</p>
                <span
                  className={`mt-1 inline-flex rounded-full px-2 py-0.5 text-[12px] ${
                    product.status === 'ACTIVE' ? 'bg-buy-link-bg text-buy-link' : 'bg-[#F2F4F7] text-[#667085]'
                  }`}
                >
                  {product.status === 'ACTIVE' ? 'Đang bán' : 'Đã ẩn'}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link
                  href={`/products/${product.slug}`}
                  className="rounded-lg border border-[#E5E7EB] px-3 py-2 hover:bg-[#F2F4F7]"
                  target="_blank"
                >
                  Xem
                </Link>
                <Link
                  href={`/seller/products/${product.id}/edit`}
                  className="rounded-lg border border-[#E5E7EB] px-3 py-2 hover:bg-[#F2F4F7]"
                >
                  Sửa
                </Link>
                <button
                  type="button"
                  disabled={product.status === 'HIDDEN' || busyId === product.id}
                  onClick={() => void hide(product)}
                  className="cursor-pointer rounded-lg border border-[#E5E7EB] px-3 py-2 text-[#E12D39] hover:bg-[#FEF3F2] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {product.status === 'HIDDEN' ? 'Đã ẩn' : busyId === product.id ? 'Đang ẩn...' : 'Ẩn'}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
