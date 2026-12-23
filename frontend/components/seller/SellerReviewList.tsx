'use client'

import Link from 'next/link'
import { useCallback, useEffect, useState } from 'react'
import {
  formatReviewTime,
  listSellerReviews,
  replySellerReview,
  reviewErrorMessage,
  type ProductReview,
} from '@/lib/reviews'

export default function SellerReviewList() {
  const [rows, setRows] = useState<ProductReview[]>([])
  const [query, setQuery] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [ok, setOk] = useState('')
  const [busyId, setBusyId] = useState<number | null>(null)
  const [drafts, setDrafts] = useState<Record<number, string>>({})

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedQuery(query.trim()), 300)
    return () => window.clearTimeout(timer)
  }, [query])

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const data = await listSellerReviews({ q: debouncedQuery })
      setRows(data)
      setDrafts(Object.fromEntries(data.map((row) => [row.id, row.reply || ''])))
    } catch (err) {
      setOk('')
      setError(reviewErrorMessage(err))
      setRows([])
    } finally {
      setLoading(false)
    }
  }, [debouncedQuery])

  useEffect(() => {
    void load()
  }, [load])

  const saveReply = async (row: ProductReview) => {
    const text = (drafts[row.id] ?? '').trim()
    if (!text) {
      setOk('')
      setError('Nội dung phản hồi không được để trống.')
      return
    }
    setBusyId(row.id)
    setError('')
    setOk('')
    try {
      const saved = await replySellerReview(row.id, text)
      setRows((prev) =>
        prev.map((item) =>
          item.id === row.id
            ? {
                ...item,
                reply: saved.reply,
                replyAuthorName: saved.replyAuthorName,
                repliedAt: saved.repliedAt,
              }
            : item,
        ),
      )
      setDrafts((prev) => ({ ...prev, [row.id]: saved.reply || text }))
      setOk('Đã gửi phản hồi.')
    } catch (err) {
      setError(reviewErrorMessage(err))
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div className="rounded-2xl bg-white p-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-header text-[18px] font-bold">Đánh giá khách hàng</h2>
          <p className="mt-1 text-[#667085]">Xem và phản hồi — không thể ẩn bình luận (chỉ Admin)</p>
        </div>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Lọc tên / nội dung / SP"
          className="rounded-lg border px-3 py-2 outline-none focus:border-buy-link"
        />
      </div>

      {error ? <p className="mt-3 text-[13px] text-[#D92D20]">{error}</p> : null}
      {ok ? <p className="mt-3 text-[13px] text-[#027A48]">{ok}</p> : null}
      {loading ? <p className="mt-6 text-[#667085]">Đang tải đánh giá...</p> : null}
      {!loading && rows.length === 0 ? <p className="mt-6 text-[#667085]">Chưa có đánh giá.</p> : null}

      <ul className="mt-4 space-y-3">
        {rows.map((row) => (
          <li key={row.id} className="rounded-xl border border-[#E5E7EB] p-4">
            <div className="min-w-0">
              <p className="font-medium text-[#252A31]">
                {row.authorName} · {row.rating}/5
                {row.hidden ? (
                  <span className="ms-2 rounded bg-[#FEE4E2] px-2 py-0.5 text-[12px] font-semibold text-[#B42318]">
                    Admin đã ẩn
                  </span>
                ) : null}
                {row.reply ? (
                  <span className="ms-2 rounded bg-[#ECFDF3] px-2 py-0.5 text-[12px] font-semibold text-[#027A48]">
                    Đã phản hồi
                  </span>
                ) : null}
              </p>
              <p className="mt-1 text-[13px] text-[#667085]">
                {row.productSlug ? (
                  <Link href={`/products/${row.productSlug}`} className="text-buy-link hover:underline">
                    {row.productName || `SP #${row.productId}`}
                  </Link>
                ) : (
                  row.productName || `SP #${row.productId}`
                )}
              </p>
              <p className="mt-2 text-[14px] text-[#344054]">{row.comment}</p>
              {formatReviewTime(row.createdAt) ? (
                <p className="mt-1 text-[12px] text-[#98A2B3]">Khách đánh giá · {formatReviewTime(row.createdAt)}</p>
              ) : null}
            </div>
            <div className="mt-3 flex flex-col gap-2">
              <textarea
                value={drafts[row.id] ?? ''}
                onChange={(e) => setDrafts((prev) => ({ ...prev, [row.id]: e.target.value }))}
                rows={2}
                placeholder="Phản hồi khách hàng..."
                className="w-full resize-none rounded-lg border border-[#E5E7EB] px-3 py-2 text-[14px] outline-none focus:border-buy-link"
              />
              <div className="flex items-center justify-between gap-2">
                <p className="text-[12px] text-[#98A2B3]">
                  {row.replyAuthorName
                    ? `Phản hồi bởi ${row.replyAuthorName}${formatReviewTime(row.repliedAt) ? ` · ${formatReviewTime(row.repliedAt)}` : ''}`
                    : 'Chưa có phản hồi công khai'}
                </p>
                <button
                  type="button"
                  disabled={busyId === row.id}
                  onClick={() => void saveReply(row)}
                  className="cursor-pointer rounded-lg bg-buy-link px-3 py-2 text-[13px] font-semibold text-white disabled:opacity-60"
                >
                  {busyId === row.id ? 'Đang gửi...' : 'Gửi phản hồi'}
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
