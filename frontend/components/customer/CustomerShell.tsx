'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import MembershipBadge from '@/components/membership/MembershipBadge'
import { useAuth } from '@/contexts/AuthContext'
import { displayFirstName } from '@/lib/customer'

const NAV = [
  { href: '/customer/dashboard', label: 'Đơn hàng đã mua', icon: OrdersIcon, activeClass: 'bg-[#FFF4B8]' },
  { href: '/customer/reviews', label: 'Đánh giá sản phẩm', icon: ReviewsIcon, activeClass: 'bg-[#E7F8F0]' },
  { href: '/customer/vouchers', label: 'Kho voucher', icon: VoucherWalletIcon, activeClass: 'bg-[#F3E8FF]' },
  { href: '/customer/profile', label: 'Thông tin của tôi', icon: ProfileIcon, activeClass: 'bg-[#E8F1FF]' },
] as const

function isActive(pathname: string, href: string) {
  if (href === '/customer/dashboard') return pathname === href
  return pathname === href || pathname.startsWith(`${href}/`)
}

export default function CustomerShell({
  children,
  loyaltyPoints = 0,
  membershipTierCode = 'STANDARD',
  membershipTierLabel = 'Đồng',
  membershipBadge = 'STANDARD',
  vip = false,
}: {
  children: React.ReactNode
  loyaltyPoints?: number
  membershipTierCode?: string
  membershipTierLabel?: string
  membershipBadge?: string
  vip?: boolean
}) {
  const pathname = usePathname()
  const { user, logout } = useAuth()
  const firstName = displayFirstName(user?.fullName)
  const pointsLabel = loyaltyPoints.toLocaleString('vi-VN')

  return (
    <main className="mx-auto w-full max-w-[1200px] px-4 py-6 sm:py-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-6">
        <aside className="w-full shrink-0 overflow-hidden rounded-[20px] bg-primary text-on-primary lg:w-[320px]">
          <div className="p-4">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-header text-[28px] font-extrabold leading-tight text-[#1250DC]">{firstName}</p>
              <MembershipBadge
                tierCode={membershipTierCode}
                tierLabel={membershipTierLabel}
                badge={membershipBadge}
                vip={vip}
                size="md"
              />
            </div>
            <p className="mt-1 text-[14px] font-medium text-[#1250DC]/80">
              {user?.phone || '—'}
            </p>
            <div className="mt-3 rounded-2xl bg-white px-3 py-2.5 text-[#252A31] shadow-sm">
              <p className="text-[13px] font-semibold">
                Tổng điểm tích lũy: <span className="text-buy-link">{pointsLabel} điểm</span>
              </p>
            </div>
          </div>

          <div className="mt-2 rounded-t-[20px] bg-white p-4 text-[#252A31]">
            <nav className="flex flex-col gap-1">
              {NAV.map((item) => {
                const active = isActive(pathname, item.href)
                const Icon = item.icon
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 rounded-xl px-3 py-3 text-[14px] font-medium transition-colors ${
                      active ? item.activeClass : 'hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <Icon />
                    <span>{item.label}</span>
                  </Link>
                )
              })}
            </nav>
            <div className="my-3 border-t border-[#F2F4F7]" />
            <button
              type="button"
              onClick={() => void logout('/')}
              className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-3 text-left text-[14px] font-medium text-[#E12D39] hover:bg-[#FEF3F2]"
            >
              <LogoutIcon />
              <span>Đăng xuất</span>
            </button>
          </div>
        </aside>

        <section className="min-w-0 flex-1 rounded-[16px] bg-white p-4 shadow-sm sm:p-5">{children}</section>
      </div>
    </main>
  )
}

function OrdersIcon() {
  return (
    <span className="inline-flex size-8 items-center justify-center rounded-lg bg-[#E8F8EF] text-[#12B76A]">
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
        <path d="M8 6h11M8 12h11M8 18h11M4 6h.01M4 12h.01M4 18h.01" />
      </svg>
    </span>
  )
}

function ReviewsIcon() {
  return (
    <span className="inline-flex size-8 items-center justify-center rounded-lg bg-[#E7F8F0] text-[#027A48]">
      <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
        <path d="M12 3.2 14.6 9l6.4.6-4.8 4.2 1.5 6.2L12 16.8 6.3 20l1.5-6.2L3 9.6 9.4 9 12 3.2Z" />
      </svg>
    </span>
  )
}

function VoucherWalletIcon() {
  return (
    <span className="inline-flex size-8 items-center justify-center rounded-lg bg-[#F3E8FF] text-[#7A5AF8]">
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
        <path d="M4 9a2 2 0 0 0 2-2V5a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v2a2 2 0 1 0 0 4v2a2 2 0 1 0 0 4v2a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-2a2 2 0 1 0 0-4V9Z" />
        <path d="M9 12h6" />
      </svg>
    </span>
  )
}

function ProfileIcon() {
  return (
    <span className="inline-flex size-8 items-center justify-center rounded-lg bg-[#E8F1FF] text-buy-link">
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
        <circle cx="12" cy="8" r="3" />
        <path d="M5 19a7 7 0 0 1 14 0" />
      </svg>
    </span>
  )
}

function LogoutIcon() {
  return (
    <span className="inline-flex size-8 items-center justify-center rounded-lg bg-[#FEE4E2] text-[#E12D39]">
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
        <path d="M10 17H5a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h5M14 16l4-4-4-4M18 12H9" />
      </svg>
    </span>
  )
}
