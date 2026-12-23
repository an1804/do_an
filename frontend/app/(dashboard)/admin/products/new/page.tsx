import { Suspense } from 'react'
import AdminProductForm from '@/components/admin/AdminProductForm'

export default function AdminNewProductPage() {
  return (
    <Suspense fallback={<p className="text-[13px] text-[#667085]">Đang tải…</p>}>
      <AdminProductForm />
    </Suspense>
  )
}
