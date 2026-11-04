'use client'

import AuthGate from '@/components/auth/AuthGate'
import SellerShell from '@/components/seller/SellerShell'
import SellerStaffList from '@/components/seller/SellerStaffList'

export default function SellerStaffPage() {
  return (
    <AuthGate roles={['SELLER']}>
      <SellerShell>
        <SellerStaffList />
      </SellerShell>
    </AuthGate>
  )
}
