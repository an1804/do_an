'use client'

import AuthGate from '@/components/auth/AuthGate'
import SellerOrderList from '@/components/seller/SellerOrderList'
import SellerShell from '@/components/seller/SellerShell'

export default function SellerOrdersPage() {
  return (
    <AuthGate roles={['SELLER']}>
      <SellerShell>
        <SellerOrderList />
      </SellerShell>
    </AuthGate>
  )
}
