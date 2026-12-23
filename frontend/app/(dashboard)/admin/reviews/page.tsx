import { redirect } from 'next/navigation'

export default function AdminReviewsPage() {
  redirect('/admin/customers?tab=reviews')
}
