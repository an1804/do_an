'use client'

import { membershipBadgeTone, membershipTierShortLabel } from '@/lib/membership'

type Props = {
  tierCode?: string | null
  tierLabel?: string | null
  badge?: string | null
  vip?: boolean
  size?: 'sm' | 'md'
  showVipPrefix?: boolean
  className?: string
}

export default function MembershipBadge({
  tierCode,
  tierLabel,
  badge,
  vip,
  size = 'sm',
  showVipPrefix = true,
  className = '',
}: Props) {
  const code = (tierCode || badge || 'STANDARD').toUpperCase()
  const label = tierLabel || membershipTierShortLabel(code)
  const isVip = vip ?? (code === 'GOLD' || code === 'DIAMOND' || (badge || '').toUpperCase() === 'VIP')
  const pad = size === 'md' ? 'px-3 py-1 text-[13px]' : 'px-2.5 py-0.5 text-[12px]'

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full font-semibold ring-1 ring-inset ${pad} ${membershipBadgeTone(code)} ${className}`}
      title={label}
    >
      <span aria-hidden className="text-[11px]">
        {code === 'DIAMOND' ? '◆' : code === 'GOLD' ? '★' : code === 'SILVER' ? '✦' : '●'}
      </span>
      {showVipPrefix && isVip ? 'VIP · ' : ''}
      {label}
    </span>
  )
}
