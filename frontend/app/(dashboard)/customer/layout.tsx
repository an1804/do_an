import AuthGate from '@/components/auth/AuthGate'
import CustomerAccountFrame from '@/components/customer/CustomerAccountFrame'
import ShopShell from '@/components/site/ShopShell'

export default function CustomerDashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <ShopShell>
      <AuthGate roles={['CUSTOMER']}>
        <CustomerAccountFrame>{children}</CustomerAccountFrame>
      </AuthGate>
    </ShopShell>
  )
}
