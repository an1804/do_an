'use client'

import AuthGate from '@/components/auth/AuthGate'
import SellerPosPanel from '@/components/seller/SellerPosPanel'
import SellerShell from '@/components/seller/SellerShell'

export default function SellerPosPage() {
  return (
    <AuthGate roles={['SELLER']}>
      <SellerShell>
        <SellerPosPanel />
      </SellerShell>
    </AuthGate>
  )
}
