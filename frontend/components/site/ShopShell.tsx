import PendingPaymentBanner from '@/components/order/PendingPaymentBanner'
import Footer from '@/components/site/Footer'
import StickyHeader from '@/components/site/StickyHeader'
import TopPromoBar from '@/components/site/TopPromoBar'

export default function ShopShell({
  children,
  activeCategory,
}: {
  children: React.ReactNode
  activeCategory?: string | null
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <TopPromoBar />
      <PendingPaymentBanner />
      <StickyHeader activeCategory={activeCategory} />
      <div className="flex flex-1 flex-col pb-24">{children}</div>
      <Footer />
    </div>
  )
}
