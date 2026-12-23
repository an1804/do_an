import { redirect } from 'next/navigation'

export default function AdminLoyaltyPage() {
  redirect('/admin/promotions?tab=loyalty')
}
