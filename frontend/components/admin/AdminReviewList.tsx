'use client'

import Link from 'next/link'
import { useCallback, useEffect, useState } from 'react'
import {
  formatReviewTime,
  listAdminReviews,
  replyAdminReview,
  reviewErrorMessage,
  setAdminReviewHidden,
  type ProductReview,
} from '@/lib/reviews'

type VisibilityFilter = 'ALL' | 'VISIBLE' | 'HIDDEN'

export default function AdminReviewList() {
  const [rows, setRows] = useState<ProductReview[]>([])
  const [query, setQuery] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')
  const [filter, setFilter] = useState<VisibilityFilter>('ALL')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [ok, setOk] = useState('')
  const [busyId, setBusyId] = useState<number | null>(null)
  const [drafts, setDrafts] = useState<Record<number, string>>({})

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedQuery(query.trim()), 300)
    return () => window.clearTimeout(timer)
  }, [query])

  const load = useCallback(async (opts?: { soft?: boolean }) => {
    if (!opts?.soft) setLoading(true)
    setError('')
    try {
      const hidden = filter === 'ALL' ? null : filter === 'HIDDEN'
      const data = await listAdminReviews({ q: debouncedQuery, hidden })
      setRows(data)
      setDrafts(Object.fromEntries(data.map((row) => [row.id, row.reply || ''])))
    } catch (err) {
      setOk('')
      setError(reviewErrorMessage(err))
      if (!opts?.soft) setRows([])
    } finally {
      if (!opts?.soft) setLoading(false)
    }
  }, [debouncedQuery, filter])

  useEffect(() => {
    void load()
  }, [load])

  const toggleHidden = async (row: ProductReview) => {
    setBusyId(row.id)
    setError('')
    setOk('')
    try {
      await setAdminReviewHidden(row.id, !row.hidden)
      await load({ soft: true })
      setOk(row.hidden ? 'Đã hiện lại bình luận.' : 'Đã ẩn bình luận.')
    } catch (err) {
      setError(reviewErrorMessage(err))
    } finally {
      setBusyId(null)
    }
  }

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
      const saved = await replyAdminReview(row.id, text)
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
      setOk('Đã lưu phản hồi.')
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
          <h2 className="font-header text-[18px] font-bold">Đánh giá & phản hồi</h2>
          <p className="mt-1 text-[#667085]">Ẩn bình luận không phù hợp · phản hồi khách</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {([
            ['ALL', 'Tất cả'],
            ['VISIBLE', 'Đang hiện'],
            ['HIDDEN', 'Đã ẩn'],
          ] as const).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`cursor-pointer rounded-full border px-3 py-1.5 text-[13px] font-medium ${
                filter === key
                  ? 'border-buy-link bg-buy-link-bg text-buy-link'
                  : 'border-[#E5E7EB] text-[#667085]'
              }`}
            >
              {label}
            </button>
          ))}
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Lọc tên / nội dung"
            className="rounded-lg border px-3 py-2 outline-none focus:border-buy-link"
          />
        </div>
      </div>

      {error ? <p className="mt-3 text-[13px] text-[#D92D20]">{error}</p> : null}
      {ok ? <p className="mt-3 text-[13px] text-[#027A48]">{ok}</p> : null}
      {loading ? <p className="mt-6 text-[#667085]">Đang tải đánh giá...</p> : null}

      {!loading && rows.length === 0 ? (
        <p className="mt-6 text-[#667085]">Chưa có đánh giá phù hợp.</p>
      ) : null}

      <ul className="mt-4 space-y-3">
        {rows.map((row) => (
          <li key={row.id} className="rounded-xl border border-[#E5E7EB] p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-medium text-[#252A31]">
                  {row.authorName} · {row.rating}/5
                  {row.hidden ? (
                    <span className="ms-2 rounded bg-[#FEE4E2] px-2 py-0.5 text-[12px] font-semibold text-[#B42318]">
                      Đã ẩn
                    </span>
                  ) : null}
                  {row.reply ? (
                    <span className="ms-2 rounded bg-[#ECFDF3] px-2 py-0.5 text-[12px] font-semibold text-[#027A48]">
                      Đã phản hồi
                    </span>
                  ) : null}
                </p>
                <p className="mt-1 text-[13px] text-[#667085]">
                  {row.productName ? (
                    row.productSlug ? (
                      <Link href={`/products/${row.productSlug}`} className="text-buy-link hover:underline">
                        {row.productName}
                      </Link>
                    ) : (
                      row.productName
                    )
                  ) : (
                    `SP #${row.productId}`
                  )}
                </p>
                <p className="mt-2 text-[14px] text-[#344054]">{row.comment}</p>
                {formatReviewTime(row.createdAt) ? (
                  <p className="mt-1 text-[12px] text-[#98A2B3]">Khách đánh giá · {formatReviewTime(row.createdAt)}</p>
                ) : null}
              </div>
              <button
                type="button"
                disabled={busyId === row.id}
                onClick={() => void toggleHidden(row)}
                className="cursor-pointer rounded-lg border border-[#E5E7EB] px-3 py-2 text-[13px] font-medium hover:bg-[#F8FAFC] disabled:opacity-60"
              >
                {row.hidden ? 'Hiện lại' : 'Ẩn bình luận'}
              </button>
            </div>
            <div className="mt-3 flex flex-col gap-2">
              <textarea
                value={drafts[row.id] ?? ''}
                onChange={(e) => setDrafts((prev) => ({ ...prev, [row.id]: e.target.value }))}
                rows={2}
                placeholder="Phản hồi của cửa hàng / admin..."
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
                  {busyId === row.id ? 'Đang lưu...' : 'Lưu phản hồi'}
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
