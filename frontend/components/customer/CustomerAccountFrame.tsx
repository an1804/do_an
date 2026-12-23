'use client'

import { useCallback, useEffect, useState } from 'react'
import CustomerShell from '@/components/customer/CustomerShell'
import { getCustomerLoyalty } from '@/lib/loyalty'

export default function CustomerAccountFrame({ children }: { children: React.ReactNode }) {
  const [points, setPoints] = useState(0)
  const [tierCode, setTierCode] = useState('STANDARD')
  const [tierLabel, setTierLabel] = useState('Đồng')
  const [badge, setBadge] = useState('STANDARD')
  const [vip, setVip] = useState(false)

  const refreshPoints = useCallback(async () => {
    try {
      const loyalty = await getCustomerLoyalty()
      setPoints(loyalty.points)
      setTierCode(loyalty.membershipTierCode)
      setTierLabel(loyalty.membershipTierLabel)
      setBadge(loyalty.membershipBadge)
      setVip(loyalty.vip)
    } catch {
      setPoints(0)
      setTierCode('STANDARD')
      setTierLabel('Đồng')
      setBadge('STANDARD')
      setVip(false)
    }
  }, [])

  useEffect(() => {
    void refreshPoints()
  }, [refreshPoints])

  return (
    <CustomerShell
      loyaltyPoints={points}
      membershipTierCode={tierCode}
      membershipTierLabel={tierLabel}
      membershipBadge={badge}
      vip={vip}
    >
      {children}
    </CustomerShell>
  )
}
