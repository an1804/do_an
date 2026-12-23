'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { SalesShareCharts, SalesTopBarChart } from '@/components/shared/SalesCharts'
import {
  formatSellerPrice,
  getShopSalesReport,
  sellerErrorMessage,
  type ShopSalesReport,
} from '@/lib/seller'

const BRANCHES = ['Cầu Giấy', 'Đống Đa', 'Hai Bà Trưng'] as const

function todayLocalIsoDate() {
  const now = new Date()
  const offset = now.getTimezoneOffset()
  const local = new Date(now.getTime() - offset * 60_000)
  return local.toISOString().slice(0, 10)
}

export default function SellerSalesReportPanel() {
  const [period, setPeriod] = useState<'day' | 'month'>('day')
  const [date, setDate] = useState(todayLocalIsoDate)
  const [branch, setBranch] = useState<string>(BRANCHES[0])
  const [report, setReport] = useState<ShopSalesReport | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const hasLoadedOnceRef = useRef(false)

  const load = useCallback(async (opts?: { silent?: boolean }) => {
    const silent = Boolean(opts?.silent)
    if (!silent) setLoading(true)
    setError('')
    try {
      setReport(await getShopSalesReport({ period, date, branch }))
    } catch (err) {
      setError(sellerErrorMessage(err))
      setReport(null)
    } finally {
      if (!silent) setLoading(false)
    }
  }, [branch, date, period])

  useEffect(() => {
    const silent = hasLoadedOnceRef.current
    void load({ silent }).finally(() => {
      hasLoadedOnceRef.current = true
    })
  }, [load])

  const rangeLabel = useMemo(() => {
    if (!report) return ''
    const from = new Date(report.from)
    const to = new Date(report.to)
    if (report.period === 'month') {
      return `${from.toLocaleDateString('vi-VN', { month: 'long', year: 'numeric' })}`
    }
    return from.toLocaleDateString('vi-VN')
  }, [report])

  return (
    <div className="mx-auto max-w-6xl rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-header text-[18px] font-bold">Doanh số cửa hàng</h2>
          <p className="mt-1 text-[#667085]">
            Báo cáo cấp shop theo chi nhánh · theo ngày hoặc theo tháng
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <select
            value={period}
            onChange={(event) => setPeriod(event.target.value as 'day' | 'month')}
            className="rounded-lg border border-[#E5E7EB] px-3 py-2 outline-none focus:border-buy-link"
          >
            <option value="day">Theo ngày</option>
            <option value="month">Theo tháng</option>
          </select>
          <input
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            className="rounded-lg border border-[#E5E7EB] px-3 py-2 outline-none focus:border-buy-link"
          />
          <select
            value={branch}
            onChange={(event) => setBranch(event.target.value)}
            className="rounded-lg border border-[#E5E7EB] px-3 py-2 outline-none focus:border-buy-link"
          >
            {BRANCHES.map((item) => (
              <option key={item} value={item}>
                Chi nhánh {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      {error ? <p className="mt-3 text-[13px] text-[#D92D20]">{error}</p> : null}

      {loading ? (
        <p className="mt-6 text-[#667085]">Đang tải báo cáo...</p>
      ) : !report ? (
        <p className="mt-6 text-[#667085]">Không có dữ liệu báo cáo.</p>
      ) : (
        <>
          <p className="mt-4 text-[13px] text-[#667085]">
            Chi nhánh <span className="font-medium text-[#252A31]">{report.branch}</span> · {rangeLabel} · chỉ đơn
            hoàn tất
          </p>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <Stat label="Doanh thu shop" value={formatSellerPrice(report.grossTotal)} strong />
            <Stat label="Số đơn hoàn tất" value={String(report.orderCount)} />
            <Stat label="Sản phẩm bán ra" value={String(report.itemUnits)} />
          </div>

          <div className="mt-4">
            <SalesShareCharts
              totals={{
                onlineTotal: report.onlineTotal,
                posTotal: report.posTotal,
                cashTotal: report.cashTotal,
                qrTotal: report.qrTotal,
              }}
            />
          </div>

          <div className="mt-4">
            <SalesTopBarChart
              items={report.topSellers || []}
              title={`Top model / biến thể ${period === 'month' ? 'theo tháng' : 'theo ngày'}`}
              subtitle="Xếp hạng theo số lượng · doanh thu dòng hàng (đơn hoàn tất)"
              limit={12}
            />
          </div>

          {(report.topSellers?.length ?? 0) > 0 ? (
            <div className="mt-4 overflow-hidden rounded-xl border border-[#E5E7EB]">
              <div className="border-b border-[#E5E7EB] px-4 py-3">
                <h3 className="font-header text-[16px] font-bold">Chi tiết top bán</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full text-left text-[13px]">
                  <thead className="bg-[#F8FAFC] text-[#667085]">
                    <tr>
                      <th className="px-4 py-3 font-medium">Hạng</th>
                      <th className="px-4 py-3 font-medium">Tên Model / Biến thể</th>
                      <th className="px-4 py-3 font-medium">Số lượng bán</th>
                      <th className="px-4 py-3 font-medium">Tổng doanh thu</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E7EB]">
                    {report.topSellers?.map((row) => (
                      <tr key={`${row.rank}-${row.label}`}>
                        <td className="px-4 py-3 font-semibold text-[#344054]">{row.rank}</td>
                        <td className="px-4 py-3 font-medium text-[#111827]">{row.label}</td>
                        <td className="px-4 py-3">{row.quantity.toLocaleString('vi-VN')} chiếc</td>
                        <td className="px-4 py-3 font-semibold text-[#D92D20]">
                          {formatSellerPrice(row.revenue)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}
        </>
      )}
    </div>
  )
}

function Stat({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="rounded-xl bg-[#F8FAFC] px-4 py-3">
      <p className="text-[13px] text-[#667085]">{label}</p>
      <p className={`mt-1 font-header font-bold ${strong ? 'text-[22px] text-[#D92D20]' : 'text-[22px]'}`}>{value}</p>
    </div>
  )
}

