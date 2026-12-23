'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useState } from 'react'
import {
  createProductReview,
  formatReviewTime,
  listCustomerPendingReviews,
  listMyReviews,
  reviewErrorMessage,
  type CustomerReviewable,
  type ProductReview,
} from '@/lib/reviews'

export default function CustomerReviewPanel() {
  const [pending, setPending] = useState<CustomerReviewable[]>([])
  const [mine, setMine] = useState<ProductReview[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [activeId, setActiveId] = useState<number | null>(null)
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const [pendingRows, mineRows] = await Promise.all([listCustomerPendingReviews(), listMyReviews()])
      setPending(pendingRows)
      setMine(mineRows)
    } catch (err) {
      setError(reviewErrorMessage(err))
      setPending([])
      setMine([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  const openForm = (productId: number) => {
    setActiveId(productId)
    setRating(5)
    setComment('')
    setError('')
  }

  const submit = async () => {
    if (activeId == null) return
    const text = comment.trim()
    if (!text) {
      setError('Vui lòng nhập nội dung đánh giá')
      return
    }
    setSubmitting(true)
    setError('')
    try {
      await createProductReview({ productId: activeId, rating, comment: text })
      setActiveId(null)
      await load()
    } catch (err) {
      setError(reviewErrorMessage(err))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div>
      <div>
        <h1 className="font-header text-[20px] font-bold text-[#252A31]">Đánh giá sản phẩm</h1>
        <p className="mt-1 text-[13px] text-[#667085]">
          Chỉ sản phẩm đã mua (đơn hoàn tất) và trong vòng 7 ngày kể từ ngày nhận hàng
        </p>
      </div>

      {error ? <p className="mt-4 text-[13px] text-[#D92D20]">{error}</p> : null}
      {loading ? <p className="mt-6 text-[#667085]">Đang tải đánh giá...</p> : null}

      {!loading ? (
        <section className="mt-5">
          <h2 className="font-header text-[16px] font-bold text-[#252A31]">Chờ đánh giá</h2>
          {pending.length === 0 ? (
            <div className="mt-3 rounded-xl border border-dashed border-[#E5E7EB] px-4 py-8 text-center">
              <p className="font-medium text-[#344054]">Không có sản phẩm cần đánh giá</p>
              <p className="mt-1 text-[13px] text-[#667085]">Mua hàng và hoàn tất đơn để đánh giá trong 7 ngày.</p>
              <Link
                href="/products"
                className="mt-4 inline-flex h-10 items-center rounded-lg bg-buy-link px-4 text-[13px] font-semibold text-white"
              >
                Mua sắm ngay
              </Link>
            </div>
          ) : (
            <ul className="mt-3 space-y-3">
              {pending.map((item) => (
                <li key={item.productId} className="rounded-xl border border-[#E5E7EB] bg-[#F8FBFF] p-4">
                  <div className="flex gap-3">
                    <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-white">
                      {item.productImage ? (
                        <Image
                          src={item.productImage}
                          alt=""
                          width={64}
                          height={64}
                          className="size-16 object-contain"
                          unoptimized
                        />
                      ) : null}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-[#252A31]">{item.productName}</p>
                      <p className="mt-1 text-[13px] text-[#667085]">
                        Đơn #{item.orderCode} · còn {item.daysLeft} ngày để đánh giá
                      </p>
                      {activeId === item.productId ? (
                        <div className="mt-3 space-y-2">
                          <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <button
                                key={star}
                                type="button"
                                onClick={() => setRating(star)}
                                className={`cursor-pointer rounded px-1.5 py-0.5 text-[14px] ${
                                  star <= rating ? 'bg-[#FFF4B8] text-[#B54708]' : 'bg-[#F2F4F7] text-[#98A2B3]'
                                }`}
                              >
                                {star}★
                              </button>
                            ))}
                          </div>
                          <textarea
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            rows={3}
                            maxLength={2000}
                            placeholder="Chia sẻ trải nghiệm sản phẩm..."
                            className="w-full resize-none rounded-lg border border-[#E5E7EB] px-3 py-2 text-[14px] outline-none focus:border-buy-link"
                          />
                          <div className="flex flex-wrap gap-2">
                            <button
                              type="button"
                              disabled={submitting}
                              onClick={() => void submit()}
                              className="cursor-pointer rounded-lg bg-buy-link px-3 py-2 text-[13px] font-semibold text-white disabled:opacity-60"
                            >
                              {submitting ? 'Đang gửi...' : 'Gửi đánh giá'}
                            </button>
                            <button
                              type="button"
                              onClick={() => setActiveId(null)}
                              className="cursor-pointer rounded-lg border border-[#E5E7EB] px-3 py-2 text-[13px] font-medium text-[#667085]"
                            >
                              Hủy
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => openForm(item.productId)}
                          className="mt-3 cursor-pointer rounded-lg bg-buy-link px-3 py-2 text-[13px] font-semibold text-white"
                        >
                          Viết đánh giá
                        </button>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      ) : null}

      {!loading ? (
        <section className="mt-8">
          <h2 className="font-header text-[16px] font-bold text-[#252A31]">Đã đánh giá</h2>
          {mine.length === 0 ? (
            <p className="mt-3 text-[13px] text-[#667085]">Bạn chưa gửi đánh giá nào.</p>
          ) : (
            <ul className="mt-3 space-y-3">
              {mine.map((row) => (
                <li key={row.id} className="rounded-xl border border-[#E5E7EB] p-4">
                  <p className="font-medium text-[#252A31]">
                    {row.productSlug ? (
                      <Link href={`/products/${row.productSlug}`} className="text-buy-link hover:underline">
                        {row.productName || `SP #${row.productId}`}
                      </Link>
                    ) : (
                      row.productName || `SP #${row.productId}`
                    )}
                    <span className="ms-2 text-[13px] text-[#667085]">{row.rating}/5</span>
                    {row.hidden ? (
                      <span className="ms-2 rounded bg-[#FEE4E2] px-2 py-0.5 text-[12px] font-semibold text-[#B42318]">
                        Đã ẩn
                      </span>
                    ) : null}
                  </p>
                  <p className="mt-2 text-[14px] text-[#344054]">{row.comment}</p>
                  {formatReviewTime(row.createdAt) ? (
                    <p className="mt-1 text-[12px] text-[#98A2B3]">Bạn đánh giá · {formatReviewTime(row.createdAt)}</p>
                  ) : null}
                  {row.reply ? (
                    <div className="mt-2 rounded-lg bg-[#F8FAFC] px-3 py-2 text-[13px]">
                      <p className="font-medium text-buy-link">
                        Phản hồi từ {row.replyAuthorName || 'Shop'}
                        {formatReviewTime(row.repliedAt) ? (
                          <span className="ms-2 font-normal text-[#98A2B3]">
                            {formatReviewTime(row.repliedAt)}
                          </span>
                        ) : null}
                      </p>
                      <p className="mt-1 text-[#344054]">{row.reply}</p>
                    </div>
                  ) : null}
                </li>
              ))}
            </ul>
          )}
        </section>
      ) : null}
    </div>
  )
}
