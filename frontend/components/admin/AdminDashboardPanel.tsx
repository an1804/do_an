'use client'

import Link from 'next/link'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { listAdminSellerAccounts } from '@/lib/admin'
import {
  adminOpsError,
  adminSalesCsvUrl,
  formatAdminOpsPrice,
  getAdminDashboard,
  listAdminCustomers,
  listAdminInventory,
  listAdminOrders,
  listAdminStockRequests,
  type AdminSalesReport,
} from '@/lib/admin-ops'
import { SalesShareCharts, SalesTopBarChart } from '@/components/shared/SalesCharts'
import { isPosOrder, type OrderResponse } from '@/lib/orders'
import { sellerOrderStatusLabel } from '@/lib/seller'

function todayLocalIsoDate() {
  const now = new Date()
  const offset = now.getTimezoneOffset()
  const local = new Date(now.getTime() - offset * 60_000)
  return local.toISOString().slice(0, 10)
}

export default function AdminDashboardPanel() {
  const [period, setPeriod] = useState<'day' | 'month'>('day')
  const [date, setDate] = useState(todayLocalIsoDate)
  const [report, setReport] = useState<AdminSalesReport | null>(null)
  const [orders, setOrders] = useState<OrderResponse[]>([])
  const [ops, setOps] = useState({
    lowStock: 0,
    outStock: 0,
    customers: 0,
    lockedCustomers: 0,
    sellers: 0,
    lockedSellers: 0,
    pendingStock: 0,
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const [dash, orderRows, inventory, customers, sellers, pendingStock] = await Promise.all([
        getAdminDashboard({ period, date, branch: 'Cầu Giấy' }),
        listAdminOrders(),
        listAdminInventory(),
        listAdminCustomers(),
        listAdminSellerAccounts(),
        listAdminStockRequests('PENDING'),
      ])
      setReport(dash)
      setOrders(orderRows)
      setOps({
        lowStock: inventory.filter((item) => item.lowStock || item.stockStatus === 'LOW').length,
        outStock: inventory.filter((item) => item.stock === 0 || item.stockStatus === 'OUT').length,
        customers: customers.length,
        lockedCustomers: customers.filter((item) => !item.enabled).length,
        sellers: sellers.length,
        lockedSellers: sellers.filter((item) => item.enabled === false).length,
        pendingStock: pendingStock.length,
      })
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

  const openOrders = useMemo(
    () =>
      orders.filter((order) => order.status !== 'COMPLETED' && order.status !== 'CANCELLED'),
    [orders],
  )
  const waitingOnline = openOrders.filter((order) => !isPosOrder(order)).length
  const recentOpen = useMemo(
    () =>
      [...openOrders]
        .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
        .slice(0, 6),
    [openOrders],
  )

  const aov = report && report.orderCount > 0 ? Math.round(report.grossTotal / report.orderCount) : 0
  const csvHref = adminSalesCsvUrl({ period, date, branch: 'Cầu Giấy' })

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3 rounded-2xl bg-white p-5">
        <div>
          <h2 className="font-header text-[18px] font-bold">Tổng quan hệ thống</h2>
          <p className="mt-1 text-[#667085]">
            TechStore Cầu Giấy · doanh số đơn hoàn tất + cảnh báo vận hành
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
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
          <button
            type="button"
            onClick={() => void load()}
            className="cursor-pointer rounded-lg border px-3 py-2 text-[13px] hover:bg-[#F8FAFC]"
          >
            Làm mới
          </button>
          <a
            href={csvHref}
            className="rounded-lg bg-buy-link px-3 py-2 text-[13px] font-semibold text-white"
          >
            Xuất CSV
          </a>
        </div>
      </div>

      {error ? <p className="text-[13px] text-[#D92D20]">{error}</p> : null}

      {loading || !report ? (
        <p className="rounded-2xl bg-white p-6 text-[#667085]">Đang tải dashboard...</p>
      ) : (
        <>
          <p className="px-1 text-[13px] text-[#667085]">
            Kỳ <span className="font-medium text-[#111827]">{rangeLabel}</span> · chi nhánh{' '}
            <span className="font-medium text-[#111827]">{report.branch || 'Cầu Giấy'}</span>
          </p>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <Kpi label="Doanh thu" value={formatAdminOpsPrice(report.grossTotal)} tone="text-[#D92D20]" />
            <Kpi label="Đơn hoàn tất" value={String(report.orderCount)} hint={`${report.itemUnits} SP bán ra`} />
            <Kpi label="Online" value={formatAdminOpsPrice(report.onlineTotal)} hint="Đơn web hoàn tất" />
            <Kpi label="Offline / POS" value={formatAdminOpsPrice(report.posTotal)} hint="Bán tại quầy" />
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <Kpi label="Giá trị TB / đơn" value={formatAdminOpsPrice(aov)} />
            <Kpi
              label="Đơn đang mở"
              value={String(openOrders.length)}
              hint={`${waitingOnline} online chờ xử lý`}
              tone={openOrders.length > 0 ? 'text-[#B54708]' : undefined}
            />
            <Kpi
              label="Sắp hết / hết hàng"
              value={`${ops.lowStock} / ${ops.outStock}`}
              hint={ops.pendingStock > 0 ? `${ops.pendingStock} yêu cầu tồn chờ duyệt` : 'Biến thể cần nhập'}
              tone={ops.outStock > 0 || ops.pendingStock > 0 ? 'text-[#D92D20]' : undefined}
            />
            <Kpi
              label="KH / Seller"
              value={`${ops.customers} / ${ops.sellers}`}
              hint={`Khóa: ${ops.lockedCustomers} KH · ${ops.lockedSellers} seller`}
            />
          </div>

          <SalesShareCharts
            totals={{
              onlineTotal: report.onlineTotal,
              posTotal: report.posTotal,
              cashTotal: report.cashTotal,
              qrTotal: report.qrTotal,
            }}
          />

          <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-3">
              <div className="flex justify-end px-1">
                <Link href="/admin/reports" className="text-[13px] font-medium text-buy-link hover:underline">
                  Xem báo cáo đầy đủ
                </Link>
              </div>
              <SalesTopBarChart items={report.topSellers || []} />
            </div>

            <div className="rounded-2xl bg-white p-5">
              <div className="flex items-end justify-between gap-2">
                <div>
                  <h3 className="font-header text-[16px] font-bold">Đơn đang mở</h3>
                  <p className="mt-1 text-[13px] text-[#667085]">Cần theo dõi / xử lý</p>
                </div>
                <Link href="/admin/orders" className="text-[13px] font-medium text-buy-link hover:underline">
                  Tất cả đơn
                </Link>
              </div>
              {recentOpen.length === 0 ? (
                <p className="mt-6 text-[13px] text-[#667085]">Không có đơn đang mở.</p>
              ) : (
                <ul className="mt-4 divide-y">
                  {recentOpen.map((order) => (
                    <li key={order.code} className="py-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate font-mono text-[13px] font-semibold text-buy-link">{order.code}</p>
                          <p className="mt-0.5 truncate text-[12px] text-[#667085]">
                            {isPosOrder(order) ? 'POS' : 'Online'} · {sellerOrderStatusLabel(order.status)} ·{' '}
                            {order.customerName || order.customerPhone || '—'}
                          </p>
                        </div>
                        <p className="shrink-0 text-[13px] font-semibold text-[#D92D20]">
                          {formatAdminOpsPrice(order.total)}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-2 rounded-2xl bg-white p-4">
            <QuickLink href="/admin/orders" label="Đơn hàng" />
            <QuickLink href="/admin/inventory" label={ops.pendingStock > 0 ? `Tồn kho (${ops.pendingStock} chờ duyệt)` : 'Tồn kho'} />
            <QuickLink href="/admin/customers" label="Khách hàng" />
            <QuickLink href="/admin/sellers" label="Seller" />
            <QuickLink href="/admin/promotions" label="Ưu đãi" />
            <QuickLink href="/admin/reports" label="Báo cáo" />
          </div>
        </>
      )}
    </div>
  )
}

function Kpi({
  label,
  value,
  hint,
  tone,
}: {
  label: string
  value: string
  hint?: string
  tone?: string
}) {
  return (
    <div className="rounded-2xl bg-white p-4">
      <p className="text-[13px] text-[#667085]">{label}</p>
      <p className={`mt-1 font-header text-[22px] font-bold ${tone || 'text-[#111827]'}`}>{value}</p>
      {hint ? <p className="mt-1 text-[12px] text-[#98A2B3]">{hint}</p> : null}
    </div>
  )
}

function QuickLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="rounded-lg border border-[#E5E7EB] px-3 py-2 text-[13px] font-medium text-[#344054] hover:bg-[#F8FAFC]"
    >
      {label}
    </Link>
  )
}
