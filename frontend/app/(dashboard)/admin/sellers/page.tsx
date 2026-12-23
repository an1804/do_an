import { Suspense } from 'react'
import AdminStaffPanel from '@/components/admin/AdminStaffPanel'

export default function AdminSellersPage() {
  return (
    <Suspense fallback={<p className="text-[13px] text-[#667085]">Đang tải…</p>}>
      <AdminStaffPanel />
    </Suspense>
  )
}
