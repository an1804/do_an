'use client'

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

export type SalesChartTotals = {
  onlineTotal: number
  posTotal: number
  cashTotal: number
  qrTotal: number
}

export type SalesChartTopItem = {
  rank: number
  label: string
  quantity: number
  revenue: number
}

const CHANNEL_COLORS = ['#1250DC', '#027A48']
const PAY_COLORS = ['#344054', '#7A5AF8']
const BAR_COLOR = '#1250DC'

function formatVnd(value: number) {
  return `${Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}₫`
}

function shortLabel(label: string, max = 22) {
  const text = label.trim()
  if (text.length <= max) return text
  return `${text.slice(0, max - 1)}…`
}

function PieTooltip({
  active,
  payload,
}: {
  active?: boolean
  payload?: { name?: string; value?: number; payload?: { pct?: number } }[]
}) {
  if (!active || !payload?.[0]) return null
  const row = payload[0]
  return (
    <div className="rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-[12px] shadow-sm">
      <p className="font-medium text-[#111827]">{row.name}</p>
      <p className="mt-0.5 text-[#667085]">
        {formatVnd(Number(row.value || 0))}
        {row.payload?.pct != null ? ` · ${row.payload.pct}%` : ''}
      </p>
    </div>
  )
}

function DonutBlock({
  title,
  subtitle,
  data,
  colors,
}: {
  title: string
  subtitle: string
  data: { name: string; value: number; pct: number }[]
  colors: string[]
}) {
  const total = data.reduce((sum, row) => sum + row.value, 0)
  const hasData = total > 0

  return (
    <div className="rounded-xl border border-[#E5E7EB] bg-white p-4">
      <h3 className="font-header text-[16px] font-bold">{title}</h3>
      <p className="mt-1 text-[13px] text-[#667085]">{subtitle}</p>
      {!hasData ? (
        <p className="mt-8 text-center text-[13px] text-[#98A2B3]">Chưa có dữ liệu kỳ này.</p>
      ) : (
        <div className="mt-2 h-[220px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={52}
                outerRadius={78}
                paddingAngle={2}
              >
                {data.map((entry, index) => (
                  <Cell key={entry.name} fill={colors[index % colors.length]} />
                ))}
              </Pie>
              <Tooltip content={<PieTooltip />} />
              <Legend
                verticalAlign="bottom"
                height={36}
                formatter={(value) => <span className="text-[12px] text-[#344054]">{value}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
      {hasData ? (
        <p className="mt-1 text-center text-[12px] text-[#98A2B3]">Tổng {formatVnd(total)}</p>
      ) : null}
    </div>
  )
}

export function SalesShareCharts({ totals }: { totals: SalesChartTotals }) {
  const channelTotal = totals.onlineTotal + totals.posTotal
  const payTotal = totals.cashTotal + totals.qrTotal

  const channelData = [
    {
      name: 'Online',
      value: totals.onlineTotal,
      pct: channelTotal ? Math.round((totals.onlineTotal / channelTotal) * 100) : 0,
    },
    {
      name: 'POS / Offline',
      value: totals.posTotal,
      pct: channelTotal ? Math.round((totals.posTotal / channelTotal) * 100) : 0,
    },
  ]

  const payData = [
    {
      name: 'Tiền mặt',
      value: totals.cashTotal,
      pct: payTotal ? Math.round((totals.cashTotal / payTotal) * 100) : 0,
    },
    {
      name: 'QR',
      value: totals.qrTotal,
      pct: payTotal ? Math.round((totals.qrTotal / payTotal) * 100) : 0,
    },
  ]

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <DonutBlock
        title="Theo kênh"
        subtitle="Tỷ trọng doanh thu online vs POS"
        data={channelData}
        colors={CHANNEL_COLORS}
      />
      <DonutBlock
        title="Theo thanh toán"
        subtitle="Tiền mặt tại quầy · QR chuyển khoản"
        data={payData}
        colors={PAY_COLORS}
      />
    </div>
  )
}

export function SalesTopBarChart({
  items,
  title = 'Top bán chạy',
  subtitle = 'Theo số lượng bán trong kỳ',
  limit = 8,
}: {
  items: SalesChartTopItem[]
  title?: string
  subtitle?: string
  limit?: number
}) {
  const rows = (items || []).slice(0, limit).map((item) => ({
    ...item,
    short: shortLabel(item.label),
  }))

  return (
    <div className="rounded-xl border border-[#E5E7EB] bg-white p-4">
      <h3 className="font-header text-[16px] font-bold">{title}</h3>
      <p className="mt-1 text-[13px] text-[#667085]">{subtitle}</p>
      {rows.length === 0 ? (
        <p className="mt-8 text-center text-[13px] text-[#98A2B3]">Chưa có dữ liệu bán trong kỳ này.</p>
      ) : (
        <div className="mt-3 h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={rows} layout="vertical" margin={{ top: 4, right: 16, left: 8, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E5E7EB" />
              <XAxis type="number" allowDecimals={false} tick={{ fontSize: 11, fill: '#98A2B3' }} />
              <YAxis
                type="category"
                dataKey="short"
                width={120}
                tick={{ fontSize: 11, fill: '#344054' }}
              />
              <Tooltip
                content={({ active, payload }) => {
                  if (!active || !payload?.[0]) return null
                  const row = payload[0].payload as SalesChartTopItem
                  return (
                    <div className="rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-[12px] shadow-sm">
                      <p className="font-medium text-[#111827]">{row.label}</p>
                      <p className="mt-0.5 text-[#667085]">
                        {row.quantity.toLocaleString('vi-VN')} chiếc · {formatVnd(row.revenue)}
                      </p>
                    </div>
                  )
                }}
              />
              <Bar dataKey="quantity" fill={BAR_COLOR} radius={[0, 6, 6, 0]} barSize={16} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  )
}

/** Compact channel-only donut for overview cards (seller dashboard). */
export function SalesChannelMiniChart({
  onlineTotal,
  posTotal,
}: {
  onlineTotal: number
  posTotal: number
}) {
  const total = onlineTotal + posTotal
  const data = [
    { name: 'Online', value: onlineTotal, pct: total ? Math.round((onlineTotal / total) * 100) : 0 },
    { name: 'POS', value: posTotal, pct: total ? Math.round((posTotal / total) * 100) : 0 },
  ]

  if (total <= 0) {
    return <p className="py-6 text-center text-[13px] text-[#98A2B3]">Chưa có doanh số hoàn tất.</p>
  }

  return (
    <div className="h-[200px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={48} outerRadius={72}>
            {data.map((entry, index) => (
              <Cell key={entry.name} fill={CHANNEL_COLORS[index % CHANNEL_COLORS.length]} />
            ))}
          </Pie>
          <Tooltip content={<PieTooltip />} />
          <Legend
            verticalAlign="bottom"
            height={32}
            formatter={(value) => <span className="text-[12px] text-[#344054]">{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
