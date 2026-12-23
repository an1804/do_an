'use client'

import { useEffect, useMemo, useState } from 'react'
import { cartLineKey, formatCartPrice, type CartItem } from '@/lib/cart'
import { fetchCartProduct, fetchProductVariants, type PublicProductVariant } from '@/lib/catalog'
import { listingName, sortStorages, variantDisplayImage, type Product } from '@/lib/products'

type CartVariantModalProps = {
  item: CartItem
  items: CartItem[]
  onClose: () => void
  onConfirm: (next: Omit<CartItem, 'key' | 'qty'>) => void
}

function usesCapacity(product: Product | null, item: CartItem) {
  const category = product?.category || item.category
  return category === 'phone' || category === 'laptop' || category === 'tablet'
}

function stockOf(variants: PublicProductVariant[], storage: string, color: string) {
  return variants.find((row) => row.storage === storage && row.color === color)?.stock ?? 0
}

export default function CartVariantModal({ item, items, onClose, onConfirm }: CartVariantModalProps) {
  const [product, setProduct] = useState<Product | null>(null)
  const [variants, setVariants] = useState<PublicProductVariant[]>([])
  const [storage, setStorage] = useState(item.storage)
  const [color, setColor] = useState(item.color)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError('')
    void fetchCartProduct(item.slug, item.productId)
      .then(async (nextProduct) => {
        const rows = nextProduct ? await fetchProductVariants(nextProduct.slug) : []
        if (cancelled) return
        setProduct(nextProduct ?? null)
        setVariants(rows)
        if (rows.length === 0) {
          setError('Sản phẩm này chưa có phiên bản để đổi.')
          return
        }
        const current =
          rows.find((row) => row.storage === item.storage && row.color === item.color) ||
          rows.find((row) => row.color === item.color) ||
          rows.find((row) => row.stock > 0) ||
          rows[0]
        setStorage(current.storage || item.storage)
        setColor(current.color || item.color)
      })
      .catch(() => {
        if (!cancelled) setError('Không tải được phiên bản sản phẩm.')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [item.slug, item.storage, item.color])

  const storages = useMemo(
    () => sortStorages([...new Set(variants.map((row) => row.storage).filter(Boolean))]),
    [variants],
  )
  const colorOptions = useMemo(
    () =>
      variants
        .filter((row) => !storage || row.storage === storage)
        .filter((row, index, list) => list.findIndex((itemRow) => itemRow.color === row.color) === index),
    [variants, storage],
  )
  const selected =
    variants.find((row) => row.storage === storage && row.color === color) ||
    variants.find((row) => row.color === color && (!storage || row.storage === storage)) ||
    null

  const title = product
    ? usesCapacity(product, item) && storage
      ? listingName(product, storage)
      : product.name
    : item.name

  const chooseStorage = (nextStorage: string) => {
    setStorage(nextStorage)
    setError('')
    const sameColor = variants.find((row) => row.storage === nextStorage && row.color === color && row.stock > 0)
    const fallback =
      sameColor ||
      variants.find((row) => row.storage === nextStorage && row.stock > 0) ||
      variants.find((row) => row.storage === nextStorage)
    if (fallback) setColor(fallback.color)
  }

  const confirm = () => {
    if (!selected || selected.stock < 1) {
      setError('Phiên bản này đang hết hàng.')
      return
    }
    const nextKey = cartLineKey(item.productId, selected.storage, selected.color)
    const otherQty = items.find((line) => line.key === nextKey && line.key !== item.key)?.qty ?? 0
    if (selected.stock < item.qty + otherQty) {
      setError('Số lượng vượt quá tồn kho của phiên bản này.')
      return
    }
    onConfirm({
      productId: item.productId,
      slug: product?.slug || item.slug,
      name: title,
      image: product ? variantDisplayImage(product, selected) : selected.image || item.image,
      price: selected.unitPrice || item.price,
      storage: selected.storage,
      color: selected.color,
      colorName: selected.colorName || item.colorName,
      category: product?.category || item.category,
    })
  }

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Đóng"
        onClick={onClose}
        className="absolute inset-0 cursor-pointer bg-[#1A1A1A]/45 backdrop-blur-[2px]"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-variant-title"
        className="relative max-h-[90vh] w-full max-w-[420px] overflow-y-auto rounded-2xl bg-white p-5 shadow-card"
      >
        <button
          type="button"
          aria-label="Đóng"
          onClick={onClose}
          className="absolute right-4 top-3 cursor-pointer text-2xl leading-none text-[#9AA0A6]"
        >
          ×
        </button>
        <h2 id="cart-variant-title" className="font-header pr-8 text-[18px] font-bold leading-6 text-[#252A31]">
          {title}
        </h2>

        {loading ? <p className="mt-6 text-[14px] text-[#667085]">Đang tải phiên bản...</p> : null}

        {!loading && storages.length > 0 ? (
          <div className="mt-5">
            <p className="text-[14px] font-medium text-[#252A31]">Chọn Phiên bản</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {storages.map((label) => {
                const available = variants.some((row) => row.storage === label && row.stock > 0)
                const active = label === storage
                return (
                  <button
                    key={label}
                    type="button"
                    disabled={!available}
                    onClick={() => chooseStorage(label)}
                    className={`inline-flex min-w-[72px] cursor-pointer items-center justify-center rounded-lg border px-4 py-2 text-[14px] disabled:cursor-not-allowed disabled:opacity-40 ${
                      active ? 'border-buy-link bg-buy-link-bg text-buy-link' : 'border-[#E5E7EB] text-[#333333]'
                    }`}
                  >
                    {label}
                  </button>
                )
              })}
            </div>
          </div>
        ) : null}

        {!loading && colorOptions.length > 0 ? (
          <div className="mt-5">
            <p className="text-[14px] font-medium text-[#252A31]">Chọn Màu sắc</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {colorOptions.map((row) => {
                const available = stockOf(variants, storage || row.storage, row.color) > 0
                const active = row.color === color
                return (
                  <button
                    key={row.color}
                    type="button"
                    disabled={!available}
                    onClick={() => {
                      setColor(row.color)
                      setError('')
                    }}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-2 text-[14px] disabled:cursor-not-allowed disabled:opacity-40 ${
                      active ? 'border-buy-link bg-buy-link-bg text-buy-link' : 'border-[#E5E7EB] text-[#333333]'
                    }`}
                  >
                    <span className="size-3.5 rounded-full border border-black/10" style={{ backgroundColor: row.color }} />
                    {row.colorName || 'Màu'}
                  </button>
                )
              })}
            </div>
          </div>
        ) : null}

        {!loading && selected ? (
          <p className="mt-4 font-header text-[18px] font-bold text-[#D92D20]">{formatCartPrice(selected.unitPrice)}</p>
        ) : null}

        {error ? <p className="mt-3 text-[13px] text-[#D92D20]">{error}</p> : null}

        <button
          type="button"
          onClick={confirm}
          disabled={loading || !selected || selected.stock < 1}
          className="mt-5 w-full cursor-pointer rounded-xl bg-buy-link py-3 text-[15px] font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          Xác nhận
        </button>
      </div>
    </div>
  )
}
