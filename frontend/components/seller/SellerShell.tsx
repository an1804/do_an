'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'

const NAV = [
  { href: '/seller/dashboard', label: 'Overview', labelVi: 'Tổng quan', icon: OverviewIcon },
  { href: '/seller/pos', label: 'POS', labelVi: 'Bán tại quầy', icon: PosIcon },
  { href: '/seller/vouchers', label: 'Voucher', labelVi: 'Voucher', icon: VoucherIcon },
  { href: '/seller/customers', label: 'Customers', labelVi: 'Khách hàng', icon: VipIcon },
  { href: '/seller/orders', label: 'Orders', labelVi: 'Đơn hàng', icon: OrdersIcon },
  { href: '/seller/inventory', label: 'Inventory', labelVi: 'Kho hàng', icon: InventoryIcon },
  { href: '/seller/products', label: 'Catalog', labelVi: 'Sản phẩm', icon: ProductsIcon },
  { href: '/seller/reports', label: 'Reports', labelVi: 'Doanh số', icon: ReportsIcon },
  { href: '/seller/staff', label: 'Team', labelVi: 'Tôi & KPI', icon: StaffIcon },
] as const

function isActive(pathname: string, href: string) {
  if (href === '/seller/dashboard') return pathname === href
  if (href === '/seller/customers') {
    return pathname === href || pathname.startsWith(`${href}/`) || pathname.startsWith('/seller/reviews')
  }
  return pathname === href || pathname.startsWith(`${href}/`)
}

export default function SellerShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const { user, logout } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [pageKey, setPageKey] = useState(0)
  const activeItem = NAV.find((item) => isActive(pathname, item.href))

  useEffect(() => {
    const main = document.getElementById('seller-main')
    if (main) main.scrollTop = 0
    window.scrollTo(0, 0)
  }, [pathname, pageKey])

  return (
    <div className="min-h-screen bg-[#F4F5F7] text-[14px] text-[#111827]">
      {mobileOpen ? (
        <button
          type="button"
          aria-label="Đóng menu"
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      ) : null}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col border-r border-[#E5E7EB] bg-[#0F172A] text-white transition-transform lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="border-b border-white/10 px-5 py-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50">Seller workspace</p>
          <p className="mt-2 truncate font-header text-[17px] font-bold leading-tight">
            {user?.shopName || 'TechStore'}
          </p>
          <p className="mt-1 truncate text-[12px] text-white/55">{user?.email}</p>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {NAV.map((item) => {
            const active = isActive(pathname, item.href)
            const Icon = item.icon
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={(event) => {
                  setMobileOpen(false)
                  // Re-click current menu → reset that page to its initial state.
                  if (active) {
                    event.preventDefault()
                    setPageKey((value) => value + 1)
                    router.replace(item.href)
                  }
                }}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors ${
                  active
                    ? 'bg-white/12 text-white'
                    : 'text-white/65 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon />
                <span className="font-medium">{item.labelVi}</span>
              </Link>
            )
          })}
        </nav>

        <div className="space-y-2 border-t border-white/10 p-3">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-white/65 transition-colors hover:bg-white/10 hover:text-white"
          >
            <StoreIcon />
            <span>Xem cửa hàng</span>
          </Link>
          <button
            type="button"
            onClick={() => void logout('/')}
            className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-left text-white/65 transition-colors hover:bg-white/10 hover:text-white"
          >
            <LogoutIcon />
            <span>Đăng xuất</span>
          </button>
        </div>
      </aside>

      <div className="lg:pl-[260px]">
        <header className="sticky top-0 z-30 border-b border-[#E5E7EB] bg-white/95 backdrop-blur">
          <div className="flex h-14 items-center justify-between gap-3 px-4 sm:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E5E7EB] text-[#344054] lg:hidden"
                onClick={() => setMobileOpen(true)}
                aria-label="Mở menu"
              >
                <MenuIcon />
              </button>
              <div className="min-w-0">
                <p className="truncate font-header text-[15px] font-semibold text-[#111827]">
                  {activeItem?.labelVi || 'Seller'}
                </p>
                <p className="hidden truncate text-[12px] text-[#667085] sm:block">
                  {user?.fullName || 'Seller'} · Staff console
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden rounded-full bg-[#EEF2FF] px-2.5 py-1 text-[12px] font-medium text-[#3730A3] sm:inline">
                ROLE_SELLER
              </span>
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0F172A] text-[12px] font-semibold text-white">
                {(user?.fullName || user?.email || 'S').slice(0, 1).toUpperCase()}
              </div>
            </div>
          </div>
        </header>

        <main id="seller-main" key={pageKey} className="px-4 py-5 sm:px-6 sm:py-6">
          {children}
        </main>
      </div>
    </div>
  )
}

function OverviewIcon() {
  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M4 13h7V4H4v9Zm9 7h7V4h-7v16ZM4 20h7v-5H4v5Z" />
    </svg>
  )
}

function PosIcon() {
  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M7 9h4M7 13h10M15 9h2" />
    </svg>
  )
}

function VoucherIcon() {
  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M4 9a2 2 0 0 0 2-2V5a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v2a2 2 0 1 0 0 4v2a2 2 0 1 0 0 4v2a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-2a2 2 0 1 0 0-4V9Z" />
      <path d="M10 8v8" strokeDasharray="2 2" />
    </svg>
  )
}

function VipIcon() {
  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="m12 3 2.2 4.5 5 .7-3.6 3.5.9 5L12 14.8 7.5 16.7l.9-5L4.8 8.2l5-.7L12 3Z" />
    </svg>
  )
}

function OrdersIcon() {
  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
    </svg>
  )
}

function InventoryIcon() {
  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M21 8H3l2-4h14l2 4ZM4 8v11a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V8M10 12h4" />
    </svg>
  )
}

function ProductsIcon() {
  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
      <path d="M12 12 4.5 7.5M12 12l7.5-4.5M12 12v9" />
    </svg>
  )
}

function ReportsIcon() {
  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M4 19V5M4 19h16M8 16v-5M12 16V8M16 16v-3" />
    </svg>
  )
}

function StaffIcon() {
  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <circle cx="9" cy="8" r="3" />
      <path d="M2 19a7 7 0 0 1 14 0" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M22 19a5.5 5.5 0 0 0-6-5.3" />
    </svg>
  )
}

function StoreIcon() {
  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M4 10 6 4h12l2 6M4 10v9a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-9M9 20v-6h6v6" />
    </svg>
  )
}

function LogoutIcon() {
  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M10 17H5a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h5M14 16l4-4-4-4M18 12H9" />
    </svg>
  )
}

function MenuIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}
