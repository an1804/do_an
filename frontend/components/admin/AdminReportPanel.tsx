'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { SalesShareCharts, SalesTopBarChart } from '@/components/shared/SalesCharts'
import {
  adminOpsError,
  adminSalesCsvUrl,
  formatAdminOpsPrice,
  getAdminSalesReport,
  type AdminSalesReport,
} from '@/lib/admin-ops'

function todayLocalIsoDate() {
  const now = new Date()
  const offset = now.getTimezoneOffset()
  const local = new Date(now.getTime() - offset * 60_000)
  return local.toISOString().slice(0, 10)
}

export default function AdminReportPanel() {
  const [period, setPeriod] = useState<'day' | 'month'>('day')
  const [date, setDate] = useState(todayLocalIsoDate)
  const [report, setReport] = useState<AdminSalesReport | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      setReport(await getAdminSalesReport({ period, date, branch: 'Cầu Giấy' }))
    } catch (err) {
      setError(adminOpsError(err))
      setReport(null)
    } finally {
      setLoading(false)
    }
  }, [date, period])

  useEffect(() => {
    void load()
  }, [load])

  const rangeLabel = useMemo(() => {
    if (!report) return ''
    const from = new Date(report.from)
    if (report.period === 'month') {
      return from.toLocaleDateString('vi-VN', { month: 'long', year: 'numeric' })
    }
    return from.toLocaleDateString('vi-VN')
  }, [report])

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3 rounded-2xl bg-white p-5">
        <div>
          <h2 className="font-header text-[18px] font-bold">Báo cáo doanh thu</h2>
          <p className="mt-1 text-[#667085]">Chi nhánh Cầu Giấy · biểu đồ + CSV</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value === 'month' ? 'month' : 'day')}
            className="rounded-lg border px-3 py-2 outline-none focus:border-buy-link"
          >
            <option value="day">Theo ngày</option>
            <option value="month">Theo tháng</option>
          </select>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="rounded-lg border px-3 py-2 outline-none focus:border-buy-link"
          />
          <a
            href={adminSalesCsvUrl({ period, date, branch: 'Cầu Giấy' })}
            className="rounded-lg bg-buy-link px-4 py-2 font-semibold text-white"
          >
            Tải CSV
          </a>
        </div>
      </div>

      {error ? <p className="text-[13px] text-[#D92D20]">{error}</p> : null}

      {loading || !report ? (
        <p className="rounded-2xl bg-white p-6 text-[#667085]">Đang tải báo cáo...</p>
      ) : (
        <>
          <p className="px-1 text-[13px] text-[#667085]">
            Kỳ <span className="font-medium text-[#111827]">{rangeLabel}</span> · chỉ đơn hoàn tất
          </p>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-white p-4">
              <p className="text-[13px] text-[#667085]">Doanh thu</p>
              <p className="mt-1 font-header text-[22px] font-bold text-[#D92D20]">
                {formatAdminOpsPrice(report.grossTotal)}
              </p>
            </div>
            <div className="rounded-2xl bg-white p-4">
              <p className="text-[13px] text-[#667085]">Số đơn</p>
              <p className="mt-1 font-header text-[22px] font-bold">{report.orderCount}</p>
            </div>
            <div className="rounded-2xl bg-white p-4">
              <p className="text-[13px] text-[#667085]">Sản phẩm bán ra</p>
              <p className="mt-1 font-header text-[22px] font-bold">{report.itemUnits}</p>
            </div>
          </div>

          <SalesShareCharts
            totals={{
              onlineTotal: report.onlineTotal,
              posTotal: report.posTotal,
              cashTotal: report.cashTotal,
              qrTotal: report.qrTotal,
            }}
          />

          <SalesTopBarChart
            items={report.topSellers || []}
            title={`Top model / biến thể ${period === 'month' ? 'theo tháng' : 'theo ngày'}`}
            subtitle="Xếp hạng theo số lượng · doanh thu dòng hàng"
            limit={12}
          />

          {(report.topSellers || []).length > 0 ? (
            <div className="overflow-hidden rounded-2xl bg-white">
              <div className="border-b px-5 py-3">
                <h3 className="font-header text-[16px] font-bold">Chi tiết top bán</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full text-left text-[13px]">
                  <thead className="bg-[#F8FAFC] text-[#667085]">
                    <tr>
                      <th className="px-5 py-3 font-medium">#</th>
                      <th className="px-5 py-3 font-medium">Model / biến thể</th>
                      <th className="px-5 py-3 font-medium">SL</th>
                      <th className="px-5 py-3 font-medium">Doanh thu</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {(report.topSellers || []).map((row) => (
                      <tr key={`${row.rank}-${row.label}`}>
                        <td className="px-5 py-3 font-semibold">{row.rank}</td>
                        <td className="px-5 py-3 font-medium">{row.label}</td>
                        <td className="px-5 py-3">{row.quantity.toLocaleString('vi-VN')}</td>
                        <td className="px-5 py-3 font-semibold text-[#D92D20]">
                          {formatAdminOpsPrice(row.revenue)}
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
