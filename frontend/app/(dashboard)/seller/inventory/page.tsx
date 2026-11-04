'use client'

import AuthGate from '@/components/auth/AuthGate'
import SellerInventoryList from '@/components/seller/SellerInventoryList'
import SellerShell from '@/components/seller/SellerShell'

export default function SellerInventoryPage() {
  return (
    <AuthGate roles={['SELLER']}>
      <SellerShell>
        <SellerInventoryList />
      </SellerShell>
    </AuthGate>
  )
}
