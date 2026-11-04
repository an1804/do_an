'use client'

import AuthGate from '@/components/auth/AuthGate'
import SellerProductForm from '@/components/seller/SellerProductForm'
import SellerShell from '@/components/seller/SellerShell'

export default function SellerNewProductPage() {
  return (
    <AuthGate roles={['SELLER']}>
      <SellerShell>
        <SellerProductForm />
      </SellerShell>
    </AuthGate>
  )
}
