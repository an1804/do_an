import { Suspense } from 'react'
import AdminProductList from '@/components/admin/AdminProductList'

export default function AdminProductsPage() {
  return (
    <Suspense fallback={<p className="text-[13px] text-[#667085]">Đang tải…</p>}>
      <AdminProductList />
    </Suspense>
  )
}
