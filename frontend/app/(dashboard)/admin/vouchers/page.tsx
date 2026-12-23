import { redirect } from 'next/navigation'

export default function AdminVouchersPage() {
  redirect('/admin/promotions?tab=vouchers')
}
