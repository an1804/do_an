import { Suspense } from 'react'
import AdminPromotionsPanel from '@/components/admin/AdminPromotionsPanel'

export default function AdminPromotionsPage() {
  return (
    <Suspense fallback={<p className="text-[13px] text-[#667085]">Đang tải…</p>}>
      <AdminPromotionsPanel />
    </Suspense>
  )
}
