'use client'

import { useCallback, useEffect, useState } from 'react'
import { formatSellerPrice, sellerErrorMessage } from '@/lib/seller'
import { listSellerActiveVouchers, type Voucher } from '@/lib/vouchers'

export default function SellerVoucherList() {
  const [vouchers, setVouchers] = useState<Voucher[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      setVouchers(await listSellerActiveVouchers())
    } catch (err) {
      setError(sellerErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  const copyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(code)
      window.setTimeout(() => setCopied(''), 1500)
    } catch {
      setError('Không copy được mã. Hãy chọn thủ công.')
    }
  }

  return (
    <div className="mx-auto max-w-3xl rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-header text-[18px] font-bold">Voucher đang chạy</h2>
          <p className="mt-1 text-[#667085]">
            Chỉ xem mã đang chạy · tạo/sửa/xóa do Admin · áp mã trên POS bằng một chạm
          </p>
        </div>
        <button
          type="button"
          onClick={() => void load()}
          className="cursor-pointer rounded-lg border border-[#E5E7EB] px-3 py-2 hover:bg-[#F8FAFC]"
        >
          Làm mới
        </button>
      </div>

      {error ? <p className="mt-3 text-[13px] text-[#D92D20]">{error}</p> : null}

      {loading ? (
        <p className="mt-6 text-[#667085]">Đang tải voucher...</p>
      ) : vouchers.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-[#E5E7EB] px-4 py-10 text-center text-[#667085]">
          Hiện không có mã đang hoạt động.
        </div>
      ) : (
        <ul className="mt-4 space-y-3">
          {vouchers.map((voucher) => (
            <li
              key={voucher.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5E7EB] px-4 py-3"
            >
              <div className="min-w-0">
                <p className="font-mono text-[15px] font-semibold text-buy-link">{voucher.code}</p>
                <p className="mt-0.5 font-medium">{voucher.title}</p>
                <p className="mt-1 text-[13px] text-[#667085]">{voucher.summaryLabel}</p>
                <p className="mt-1 text-[12px] font-medium text-[#344054]">
                  Còn lại {voucher.remainingQuantity}/{voucher.totalQuantity}
                </p>
                {voucher.minOrderAmount > 0 ? (
                  <p className="mt-1 text-[12px] text-[#98A2B3]">
                    Đơn từ {formatSellerPrice(voucher.minOrderAmount)}
                  </p>
                ) : null}
              </div>
              <button
                type="button"
                onClick={() => void copyCode(voucher.code)}
                className="cursor-pointer rounded-lg border border-[#E5E7EB] px-3 py-2 text-[13px] font-medium hover:bg-[#F8FAFC]"
              >
                {copied === voucher.code ? 'Đã copy' : 'Copy'}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
