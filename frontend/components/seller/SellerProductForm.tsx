'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useMemo, useState } from 'react'
import { CATEGORIES } from '@/lib/products'
import {
  createSellerProduct,
  sellerErrorMessage,
  slugifyProductName,
  updateSellerProduct,
  type SellerProduct,
  type UpsertSellerProductInput,
} from '@/lib/seller'

type SpecRow = { label: string; value: string }

const inputClass =
  'mt-1 w-full rounded-lg border border-[#E5E7EB] px-3 py-2.5 outline-none focus:border-buy-link'

export default function SellerProductForm({ product }: { product?: SellerProduct }) {
  const router = useRouter()
  const editing = Boolean(product)
  const [name, setName] = useState(product?.name || '')
  const [slug, setSlug] = useState(product?.slug || '')
  const [slugTouched, setSlugTouched] = useState(Boolean(product?.slug))
  const [category, setCategory] = useState(product?.category || 'phone')
  const [price, setPrice] = useState(product ? String(product.price) : '')
  const [originalPrice, setOriginalPrice] = useState(
    product?.originalPrice ? String(product.originalPrice) : '',
  )
  const [image, setImage] = useState(product?.image || '')
  const [shortDescription, setShortDescription] = useState(product?.shortDescription || '')
  const [specs, setSpecs] = useState<SpecRow[]>(
    product?.specs?.length ? product.specs.map((s) => ({ ...s })) : [{ label: '', value: '' }],
  )
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const previewOk = useMemo(() => /^https?:\/\//i.test(image.trim()), [image])

  const onNameChange = (value: string) => {
    setName(value)
    if (!slugTouched) setSlug(slugifyProductName(value))
  }

  const save = async () => {
    setError('')
    const parsedPrice = Number(price.replace(/\D/g, ''))
    const parsedOriginal = originalPrice.trim() ? Number(originalPrice.replace(/\D/g, '')) : null
    if (!name.trim() || !slug.trim() || !category || !image.trim() || !shortDescription.trim()) {
      setError('Vui lòng nhập đủ thông tin bắt buộc')
      return
    }
    if (!parsedPrice || parsedPrice < 1) {
      setError('Giá bán không hợp lệ')
      return
    }
    if (parsedOriginal != null && parsedOriginal < parsedPrice) {
      setError('Giá gốc phải lớn hơn hoặc bằng giá bán')
      return
    }

    const payload: UpsertSellerProductInput = {
      name: name.trim(),
      slug: slug.trim(),
      category,
      price: parsedPrice,
      originalPrice: parsedOriginal,
      image: image.trim(),
      shortDescription: shortDescription.trim(),
      specs: specs
        .map((row) => ({ label: row.label.trim(), value: row.value.trim() }))
        .filter((row) => row.label && row.value),
    }

    setSaving(true)
    try {
      if (editing && product) {
        await updateSellerProduct(product.id, payload)
      } else {
        await createSellerProduct(payload)
      }
      router.push('/seller/products')
      router.refresh()
    } catch (err) {
      setError(sellerErrorMessage(err))
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="rounded-2xl bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-header text-[18px] font-bold">{editing ? 'Sửa sản phẩm' : 'Thêm sản phẩm'}</h2>
        <Link href="/seller/products" className="text-buy-link">
          ← Danh sách
        </Link>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_240px]">
        <div className="flex flex-col gap-4">
          <label className="font-medium">
            Tên sản phẩm *
            <input className={inputClass} value={name} onChange={(e) => onNameChange(e.target.value)} />
          </label>
          <label className="font-medium">
            Slug *
            <input
              className={inputClass}
              value={slug}
              onChange={(e) => {
                setSlugTouched(true)
                setSlug(slugifyProductName(e.target.value))
              }}
            />
          </label>
          <label className="font-medium">
            Danh mục *
            <select className={inputClass} value={category} onChange={(e) => setCategory(e.target.value)}>
              {CATEGORIES.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="font-medium">
              Giá bán *
              <input
                className={inputClass}
                inputMode="numeric"
                value={price}
                onChange={(e) => setPrice(e.target.value.replace(/\D/g, ''))}
                placeholder="19990000"
              />
            </label>
            <label className="font-medium">
              Giá gốc
              <input
                className={inputClass}
                inputMode="numeric"
                value={originalPrice}
                onChange={(e) => setOriginalPrice(e.target.value.replace(/\D/g, ''))}
                placeholder="22990000"
              />
            </label>
          </div>
          <label className="font-medium">
            URL ảnh *
            <input
              className={inputClass}
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="https://..."
            />
          </label>
          <label className="font-medium">
            Mô tả ngắn *
            <textarea
              className={`${inputClass} min-h-[96px] resize-y`}
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              maxLength={500}
            />
          </label>

          <div>
            <div className="flex items-center justify-between">
              <p className="font-medium">Thông số kỹ thuật</p>
              <button
                type="button"
                onClick={() => setSpecs((rows) => [...rows, { label: '', value: '' }])}
                className="cursor-pointer text-buy-link"
              >
                + Thêm dòng
              </button>
            </div>
            <div className="mt-2 flex flex-col gap-2">
              {specs.map((row, index) => (
                <div key={index} className="grid grid-cols-[1fr_1fr_auto] gap-2">
                  <input
                    className={inputClass}
                    placeholder="Nhãn (VD: RAM)"
                    value={row.label}
                    onChange={(e) =>
                      setSpecs((rows) => rows.map((item, i) => (i === index ? { ...item, label: e.target.value } : item)))
                    }
                  />
                  <input
                    className={inputClass}
                    placeholder="Giá trị (VD: 8GB)"
                    value={row.value}
                    onChange={(e) =>
                      setSpecs((rows) => rows.map((item, i) => (i === index ? { ...item, value: e.target.value } : item)))
                    }
                  />
                  <button
                    type="button"
                    onClick={() => setSpecs((rows) => rows.filter((_, i) => i !== index))}
                    className="mt-1 cursor-pointer rounded-lg border border-[#E5E7EB] px-3 text-[#E12D39]"
                    aria-label="Xóa dòng"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-[#E5E7EB] p-3">
          <p className="mb-2 font-medium">Xem trước ảnh</p>
          <div className="relative aspect-square overflow-hidden rounded-lg bg-[#F2F4F7]">
            {previewOk ? (
              <Image src={image} alt="" fill className="object-contain p-2" sizes="240px" unoptimized />
            ) : (
              <p className="flex h-full items-center justify-center px-3 text-center text-[13px] text-[#98A2B3]">
                Dán URL ảnh hợp lệ để xem trước
              </p>
            )}
          </div>
        </div>
      </div>

      {error ? <p className="mt-4 text-[13px] text-[#D92D20]">{error}</p> : null}

      <div className="mt-5 flex flex-wrap gap-2">
        <button
          type="button"
          disabled={saving}
          onClick={() => void save()}
          className="cursor-pointer rounded-xl bg-buy-link px-5 py-3 font-semibold text-white disabled:opacity-50"
        >
          {saving ? 'Đang lưu...' : editing ? 'Cập nhật' : 'Tạo sản phẩm'}
        </button>
        <Link href="/seller/products" className="rounded-xl border border-[#E5E7EB] px-5 py-3">
          Hủy
        </Link>
      </div>
    </div>
  )
}
