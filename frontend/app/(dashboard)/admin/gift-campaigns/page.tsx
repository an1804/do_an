import { redirect } from 'next/navigation'

export default function AdminGiftCampaignsPage() {
  redirect('/admin/promotions?tab=gifts')
}
