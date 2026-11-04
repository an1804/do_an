'use client'

import AuthGate from '@/components/auth/AuthGate'
import SellerProductList from '@/components/seller/SellerProductList'
import SellerShell from '@/components/seller/SellerShell'

export default function SellerProductsPage() {
  return (
    <AuthGate roles={['SELLER']}>
      <SellerShell>
        <SellerProductList />
      </SellerShell>
    </AuthGate>
  )
}
