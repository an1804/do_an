'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'

const NAV = [
  { href: '/admin/dashboard', labelVi: 'Tổng quan' },
  { href: '/admin/products', labelVi: 'Sản phẩm' },
  { href: '/admin/categories', labelVi: 'Danh mục' },
  { href: '/admin/stores', labelVi: 'Cửa hàng' },
  { href: '/admin/inventory', labelVi: 'Tồn kho' },
  { href: '/admin/orders', labelVi: 'Đơn hàng' },
  { href: '/admin/customers', labelVi: 'Khách hàng' },
  { href: '/admin/sellers', labelVi: 'Nhân sự' },
  { href: '/admin/promotions', labelVi: 'Ưu đãi' },
  { href: '/admin/reports', labelVi: 'Báo cáo' },
] as const

function isActive(pathname: string, href: string) {
  if (href === '/admin/dashboard') return pathname === href
  if (href === '/admin/customers') {
    return pathname === href || pathname.startsWith(`${href}/`) || pathname.startsWith('/admin/reviews')
  }
  if (href === '/admin/sellers') {
    return (
      pathname === href ||
      pathname.startsWith(`${href}/`) ||
      pathname.startsWith('/admin/staff-kpi')
    )
  }
  if (href === '/admin/promotions') {
    return (
      pathname === href ||
      pathname.startsWith(`${href}/`) ||
      pathname.startsWith('/admin/vouchers') ||
      pathname.startsWith('/admin/gift-campaigns') ||
      pathname.startsWith('/admin/loyalty')
    )
  }
  return pathname === href || pathname.startsWith(`${href}/`)
}

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const { user, logout } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)
  const activeItem = NAV.find((item) => isActive(pathname, item.href))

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
        className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col border-r border-[#E5E7EB] bg-[#111827] text-white transition-transform lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="border-b border-white/10 px-5 py-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50">Admin console</p>
          <p className="mt-2 font-header text-[17px] font-bold">System</p>
          <p className="mt-1 truncate text-[12px] text-white/55">{user?.email}</p>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-4">
          {NAV.map((item) => {
            const active = isActive(pathname, item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block rounded-lg px-3 py-2.5 font-medium transition-colors ${
                  active ? 'bg-white/12 text-white' : 'text-white/65 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.labelVi}
              </Link>
            )
          })}
        </nav>

        <div className="space-y-2 border-t border-white/10 p-3">
          <Link
            href="/"
            className="block rounded-lg px-3 py-2.5 text-white/65 transition-colors hover:bg-white/10 hover:text-white"
          >
            Xem cửa hàng
          </Link>
          <button
            type="button"
            onClick={() => void logout('/')}
            className="w-full cursor-pointer rounded-lg px-3 py-2.5 text-left text-white/65 transition-colors hover:bg-white/10 hover:text-white"
          >
            Đăng xuất
          </button>
        </div>
      </aside>

      <div className="lg:pl-[260px]">
        <header className="sticky top-0 z-30 border-b border-[#E5E7EB] bg-white/95 backdrop-blur">
          <div className="flex h-14 items-center justify-between gap-3 px-4 sm:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E5E7EB] lg:hidden"
                onClick={() => setMobileOpen(true)}
                aria-label="Mở menu"
              >
                <span className="text-lg leading-none">☰</span>
              </button>
              <div className="min-w-0">
                <p className="truncate font-header text-[15px] font-semibold">{activeItem?.labelVi || 'Admin'}</p>
                <p className="hidden truncate text-[12px] text-[#667085] sm:block">{user?.fullName || 'Admin'}</p>
              </div>
            </div>
            <span className="rounded-full bg-[#FEF3C7] px-2.5 py-1 text-[12px] font-medium text-[#92400E]">
              ROLE_ADMIN
            </span>
          </div>
        </header>
        <main className="px-4 py-5 sm:px-6 sm:py-6">{children}</main>
      </div>
    </div>
  )
}
