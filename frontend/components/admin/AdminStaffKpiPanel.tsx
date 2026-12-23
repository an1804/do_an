'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  adminOpsError,
  formatAdminOpsPrice,
  getAdminStaffPerformance,
  type AdminStaffPerformanceReport,
} from '@/lib/admin-ops'

function todayLocalIsoDate() {
  const now = new Date()
  const offset = now.getTimezoneOffset()
  const local = new Date(now.getTime() - offset * 60_000)
  return local.toISOString().slice(0, 10)
}

function shortName(name: string, max = 14) {
  const text = (name || '').trim()
  if (text.length <= max) return text
  return `${text.slice(0, max - 1)}…`
}

export default function AdminStaffKpiPanel() {
  const [period, setPeriod] = useState<'day' | 'month'>('day')
  const [date, setDate] = useState(todayLocalIsoDate)
  const [report, setReport] = useState<AdminStaffPerformanceReport | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      setReport(await getAdminStaffPerformance({ period, date }))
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

  const chartRows = useMemo(
    () =>
      (report?.staff || [])
        .filter((row) => row.revenue > 0)
        .slice(0, 10)
        .map((row) => ({
          ...row,
          short: shortName(row.fullName || row.employeeCode || row.email),
        })),
    [report],
  )

  const top = report?.staff?.[0]
  const activeSellers = (report?.staff || []).filter((row) => row.orderCount > 0).length

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3 rounded-2xl bg-white p-5">
        <div>
          <h2 className="font-header text-[18px] font-bold">KPI / hiệu suất nhân viên</h2>
          <p className="mt-1 text-[#667085]">
            Doanh số cá nhân · đơn đã chốt (POS + nhận tại CN) · theo ca · phục vụ xét thưởng / hoa hồng
          </p>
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
        </div>
      </div>

      {error ? <p className="text-[13px] text-[#D92D20]">{error}</p> : null}

      {loading || !report ? (
        <p className="rounded-2xl bg-white p-6 text-[#667085]">Đang tải KPI nhân viên...</p>
      ) : (
        <>
          <p className="px-1 text-[13px] text-[#667085]">
            Kỳ <span className="font-medium text-[#111827]">{rangeLabel}</span> ·{' '}
            {(report.staff || []).length} nhân sự · {activeSellers} có doanh số
          </p>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-white p-4">
              <p className="text-[13px] text-[#667085]">Top doanh số</p>
              <p className="mt-1 font-header text-[18px] font-bold">{top?.fullName || '—'}</p>
              <p className="mt-1 text-[13px] font-semibold text-[#D92D20]">
                {top ? formatAdminOpsPrice(top.revenue) : '—'}
              </p>
            </div>
            <div className="rounded-2xl bg-white p-4">
              <p className="text-[13px] text-[#667085]">NV có đơn trong kỳ</p>
              <p className="mt-1 font-header text-[22px] font-bold">{activeSellers}</p>
            </div>
            <div className="rounded-2xl bg-white p-4">
              <p className="text-[13px] text-[#667085]">Tổng doanh số gắn NV</p>
              <p className="mt-1 font-header text-[20px] font-bold text-[#D92D20]">
                {formatAdminOpsPrice((report.staff || []).reduce((sum, row) => sum + row.revenue, 0))}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-4">
            <h3 className="font-header text-[16px] font-bold">Xếp hạng doanh số</h3>
            <p className="mt-1 text-[13px] text-[#667085]">Top 10 nhân viên theo doanh thu cá nhân</p>
            {chartRows.length === 0 ? (
              <p className="mt-8 text-center text-[13px] text-[#98A2B3]">Chưa có đơn gắn nhân viên trong kỳ.</p>
            ) : (
              <div className="mt-3 h-[280px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartRows} layout="vertical" margin={{ top: 4, right: 16, left: 8, bottom: 4 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E5E7EB" />
                    <XAxis type="number" tick={{ fontSize: 11, fill: '#98A2B3' }} />
                    <YAxis type="category" dataKey="short" width={100} tick={{ fontSize: 11, fill: '#344054' }} />
                    <Tooltip
                      content={({ active, payload }) => {
                        if (!active || !payload?.[0]) return null
                        const row = payload[0].payload as (typeof chartRows)[number]
                        return (
                          <div className="rounded-lg border bg-white px-3 py-2 text-[12px] shadow-sm">
                            <p className="font-medium">{row.fullName}</p>
                            <p className="text-[#667085]">
                              {formatAdminOpsPrice(row.revenue)} · {row.orderCount} đơn
                            </p>
                          </div>
                        )
                      }}
                    />
                    <Bar dataKey="revenue" fill="#1250DC" radius={[0, 6, 6, 0]} barSize={16} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          <div className="overflow-hidden rounded-2xl bg-white">
            <div className="border-b px-5 py-3">
              <h3 className="font-header text-[16px] font-bold">Chi tiết theo nhân viên</h3>
              <p className="mt-1 text-[13px] text-[#667085]">
                Ca sáng 06–12 · chiều 12–18 · tối còn lại · đơn POS + đơn nhận tại CN khi NV hoàn tất
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full text-left text-[13px]">
                <thead className="bg-[#F8FAFC] text-[#667085]">
                  <tr>
                    <th className="px-4 py-3 font-medium">#</th>
                    <th className="px-4 py-3 font-medium">Nhân viên</th>
                    <th className="px-4 py-3 font-medium">Đơn</th>
                    <th className="px-4 py-3 font-medium">SP</th>
                    <th className="px-4 py-3 font-medium">Doanh số</th>
                    <th className="px-4 py-3 font-medium">Ca sáng</th>
                    <th className="px-4 py-3 font-medium">Ca chiều</th>
                    <th className="px-4 py-3 font-medium">Ca tối</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {(report.staff || []).map((row) => (
                    <tr key={row.email}>
                      <td className="px-4 py-3 font-semibold text-[#344054]">{row.rank}</td>
                      <td className="px-4 py-3">
                        <p className="font-medium text-[#111827]">{row.fullName}</p>
                        <p className="text-[12px] text-[#98A2B3]">
                          {row.employeeCode ? `Mã ${row.employeeCode} · ` : ''}
                          {row.email}
                          {row.enabled === false ? ' · Đã khóa' : ''}
                        </p>
                      </td>
                      <td className="px-4 py-3">{row.orderCount}</td>
                      <td className="px-4 py-3">{row.itemUnits}</td>
                      <td className="px-4 py-3 font-semibold text-[#D92D20]">
                        {formatAdminOpsPrice(row.revenue)}
                      </td>
                      <td className="px-4 py-3 text-[#667085]">
                        {row.morningOrders} · {formatAdminOpsPrice(row.morningRevenue)}
                      </td>
                      <td className="px-4 py-3 text-[#667085]">
                        {row.afternoonOrders} · {formatAdminOpsPrice(row.afternoonRevenue)}
                      </td>
                      <td className="px-4 py-3 text-[#667085]">
                        {row.eveningOrders} · {formatAdminOpsPrice(row.eveningRevenue)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
