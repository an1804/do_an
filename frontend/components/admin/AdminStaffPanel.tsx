'use client'

import { useMemo } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import AdminSellerAccountList from '@/components/admin/AdminSellerAccountList'
import AdminStaffKpiPanel from '@/components/admin/AdminStaffKpiPanel'

const TABS = [
  { id: 'accounts', labelVi: 'Tài khoản seller' },
  { id: 'kpi', labelVi: 'KPI nhân viên' },
] as const

type TabId = (typeof TABS)[number]['id']

function resolveTab(raw: string | null): TabId {
  if (raw === 'kpi' || raw === 'staff-kpi' || raw === 'performance') return 'kpi'
  return 'accounts'
}

export default function AdminStaffPanel() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const active = useMemo(() => resolveTab(searchParams.get('tab')), [searchParams])

  function setTab(id: TabId) {
    const params = new URLSearchParams(searchParams.toString())
    params.set('tab', id)
    router.replace(`${pathname}?${params.toString()}`)
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1 border-b border-[#E5E7EB]">
        {TABS.map((tab) => {
          const selected = tab.id === active
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setTab(tab.id)}
              className={`cursor-pointer border-b-2 px-3 py-2 text-[13px] font-medium transition-colors ${
                selected
                  ? 'border-[#111827] text-[#111827]'
                  : 'border-transparent text-[#667085] hover:text-[#111827]'
              }`}
            >
              {tab.labelVi}
            </button>
          )
        })}
      </div>

      {active === 'accounts' ? <AdminSellerAccountList /> : null}
      {active === 'kpi' ? <AdminStaffKpiPanel /> : null}
    </div>
  )
}
