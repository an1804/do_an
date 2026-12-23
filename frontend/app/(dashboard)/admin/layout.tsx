'use client'

import AuthGate from '@/components/auth/AuthGate'
import AdminShell from '@/components/admin/AdminShell'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGate roles={['ADMIN']}>
      <AdminShell>{children}</AdminShell>
    </AuthGate>
  )
}