import Link from 'next/link'
import OrderConfirmation from '@/components/order/OrderConfirmation'
import ShopShell from '@/components/site/ShopShell'

export default async function OrderPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params
  return (
    <ShopShell>
      <main className="mx-auto min-h-screen w-full max-w-[800px] px-4 py-6 text-[14px] text-[#252A31]">
        <Link href="/cart" className="inline-flex items-center gap-2 font-header text-[18px] font-semibold text-[#111827]">
          <span aria-hidden>‹</span> Chi tiết đơn hàng
        </Link>
        <OrderConfirmation code={code} />
      </main>
    </ShopShell>
  )
}
