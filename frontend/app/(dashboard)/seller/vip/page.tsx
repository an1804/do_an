import { redirect } from 'next/navigation'

export default function SellerVipPage() {
  redirect('/seller/customers?tab=vip')
}
