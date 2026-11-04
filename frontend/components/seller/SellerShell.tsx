'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'

const NAV = [
  { href: '/seller/dashboard', label: 'Tổng quan' },
  { href: '/seller/products', label: 'Sản phẩm' },
  { href: '/seller/inventory', label: 'Kho' },
  { href: '/seller/orders', label: 'Đơn hàng' },
  { href: '/seller/pos', label: 'POS' },
  { href: '/seller/staff', label: 'Tài khoản seller' },
]

export default function SellerShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const { user, logout } = useAuth()

  return (
    <main className="mx-auto w-full max-w-[1200px] px-4 py-6 text-[14px] text-[#252A31]">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-header text-[24px] font-bold">{user?.shopName || 'Kênh người bán'}</h1>
          <p className="mt-1 text-[#667085]">
            {user?.fullName || 'Seller'} · {user?.email}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link href="/" className="rounded-lg border border-[#E5E7EB] px-3 py-2 hover:bg-[#F2F4F7]">
            Về cửa hàng
          </Link>
          <button
            type="button"
            onClick={() => void logout('/')}
            className="cursor-pointer rounded-lg border border-[#E5E7EB] px-3 py-2 hover:bg-[#F2F4F7]"
          >
            Đăng xuất
          </button>
        </div>
      </div>

      <nav className="mt-5 flex flex-wrap gap-2 border-b border-[#E5E7EB] pb-0">
        {NAV.map((item) => {
          const active = pathname === item.href || (item.href !== '/seller/dashboard' && pathname.startsWith(item.href))
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`-mb-px border-b-2 px-3 py-2 font-medium ${
                active ? 'border-buy-link text-buy-link' : 'border-transparent text-[#667085] hover:text-[#252A31]'
              }`}
            >
              {item.label}
            </Link>
          )
        })}
      </nav>

      <div className="mt-5">{children}</div>
    </main>
  )
}
