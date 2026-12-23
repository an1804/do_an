'use client'

import { useCallback, useEffect, useState } from 'react'
import { customerErrorMessage, formatCustomerPrice } from '@/lib/customer'
import {
  listCustomerGiftVouchers,
  type CustomerGiftVoucher,
} from '@/lib/gift-vouchers'
import { listPublicActiveVouchers, type Voucher } from '@/lib/vouchers'

export default function CustomerVoucherWallet() {
  const [vouchers, setVouchers] = useState<Voucher[]>([])
  const [gifts, setGifts] = useState<CustomerGiftVoucher[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const [publicVouchers, giftRows] = await Promise.all([
        listPublicActiveVouchers(),
        listCustomerGiftVouchers(),
      ])
      setVouchers(publicVouchers)
      setGifts(giftRows)
    } catch (err) {
      setError(customerErrorMessage(err))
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
      window.setTimeout(() => setCopied(''), 1400)
    } catch {
      setError('Không copy được mã.')
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-header text-[20px] font-bold text-[#252A31]">Kho voucher</h1>
          <p className="mt-1 text-[13px] text-[#667085]">
            Voucher chung · phiếu quà tặng theo SĐT · áp khi thanh toán
          </p>
        </div>
        <button
          type="button"
          onClick={() => void load()}
          className="cursor-pointer rounded-lg border border-[#E5E7EB] px-3 py-2 text-[13px] hover:bg-[#F8FAFC]"
        >
          Làm mới
        </button>
      </div>

      {error ? <p className="mt-3 text-[13px] text-[#D92D20]">{error}</p> : null}

      {loading ? (
        <p className="mt-6 text-[#667085]">Đang tải voucher...</p>
      ) : (
        <div className="mt-4 space-y-6">
          <section>
            <h2 className="text-[14px] font-semibold text-[#344054]">Phiếu mua hàng của bạn</h2>
            {gifts.length === 0 ? (
              <p className="mt-2 text-[13px] text-[#667085]">
                Chưa có phiếu. Hoàn tất đơn có điện thoại sẽ tự nhận phiếu phụ kiện.
              </p>
            ) : (
              <ul className="mt-2 space-y-3">
                {gifts.map((gift) => (
                  <li
                    key={gift.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5E7EB] bg-[#F6FEF9] px-4 py-3"
                  >
                    <div className="min-w-0">
                      <p className="font-mono text-[15px] font-semibold text-[#027A48]">{gift.code}</p>
                      <p className="mt-1 text-[13px] text-[#667085]">{gift.summaryLabel}</p>
                      <p className="mt-1 text-[12px] font-medium text-[#344054]">
                        {formatCustomerPrice(gift.rewardAmountVnd)} · {gift.redeemCategorySlug}
                        {gift.usable ? ' · còn hạn' : gift.used ? ' · đã dùng' : ' · hết hạn'}
                      </p>
                    </div>
                    {gift.usable ? (
                      <button
                        type="button"
                        onClick={() => void copyCode(gift.code)}
                        className="cursor-pointer rounded-lg bg-buy-link px-3 py-2 text-[13px] font-medium text-white"
                      >
                        {copied === gift.code ? 'Đã copy' : 'Copy mã'}
                      </button>
                    ) : null}
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section>
            <h2 className="text-[14px] font-semibold text-[#344054]">Voucher đang chạy</h2>
            {vouchers.length === 0 ? (
              <div className="mt-2 rounded-xl border border-dashed border-[#E5E7EB] px-4 py-8 text-center text-[#667085]">
                Hiện chưa có voucher khả dụng.
              </div>
            ) : (
              <ul className="mt-2 space-y-3">
                {vouchers.map((voucher) => (
                  <li
                    key={voucher.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5E7EB] bg-[#FBF7FF] px-4 py-3"
                  >
                    <div className="min-w-0">
                      <p className="font-mono text-[15px] font-semibold text-[#7A5AF8]">{voucher.code}</p>
                      <p className="mt-0.5 font-medium text-[#252A31]">{voucher.title}</p>
                      <p className="mt-1 text-[13px] text-[#667085]">{voucher.summaryLabel}</p>
                      <p className="mt-1 text-[12px] font-medium text-[#344054]">
                        Còn lại {voucher.remainingQuantity}/{voucher.totalQuantity}
                        {voucher.minOrderAmount > 0
                          ? ` · đơn từ ${formatCustomerPrice(voucher.minOrderAmount)}`
                          : ''}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void copyCode(voucher.code)}
                      className="cursor-pointer rounded-lg bg-buy-link px-3 py-2 text-[13px] font-medium text-white"
                    >
                      {copied === voucher.code ? 'Đã copy' : 'Copy mã'}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      )}
    </div>
  )
}
