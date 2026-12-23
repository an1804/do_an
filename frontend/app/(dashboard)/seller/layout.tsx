'use client'

import AuthGate from '@/components/auth/AuthGate'
import SellerShell from '@/components/seller/SellerShell'

export default function SellerLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGate roles={['SELLER']}>
      <SellerShell>{children}</SellerShell>
    </AuthGate>
  )
}
