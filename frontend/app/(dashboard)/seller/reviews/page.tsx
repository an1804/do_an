import { redirect } from 'next/navigation'

export default function SellerReviewsPage() {
  redirect('/seller/customers?tab=reviews')
}
