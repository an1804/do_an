'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { CartIcon, UserIcon, VoucherIcon } from '@/components/product/CategoryIcons'
import SearchBox from '@/components/site/SearchBox'
import { useAuth } from '@/contexts/AuthContext'
import { useCart } from '@/contexts/CartContext'
import { getAccountPath } from '@/lib/auth'
import { listPublicActiveVouchers } from '@/lib/vouchers'

export default function Header() {
  const pathname = usePathname()
  const { user, isLoading, logout, openAuthPrompt } = useAuth()
  const { count, addPulse } = useCart()
  const accountPath = user ? getAccountPath(user.role) : '/login'
  const [voucherCount, setVoucherCount] = useState(0)
  const [cartPop, setCartPop] = useState(false)

  useEffect(() => {
    if (addPulse < 1) return
    setCartPop(true)
    const timer = window.setTimeout(() => setCartPop(false), 450)
    return () => window.clearTimeout(timer)
  }, [addPulse])

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const rows = await listPublicActiveVouchers()
        if (!cancelled) setVoucherCount(rows.length)
      } catch {
        if (!cancelled) setVoucherCount(0)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  const voucherInner = (
    <>
      <span className="relative">
        <VoucherIcon />
        {voucherCount > 0 ? (
          <span className="absolute -right-2 -top-2 min-w-4 rounded-full bg-[#E12D39] px-1 text-center text-[10px] leading-4 text-white">
            {voucherCount > 9 ? '9+' : voucherCount}
          </span>
        ) : null}
      </span>
      <span className="hidden lg:inline">Voucher</span>
    </>
  )

  return (
    <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center gap-4 px-4">
      <Link
        href="/"
        className="shrink-0 whitespace-nowrap font-header text-2xl font-extrabold leading-none tracking-tight"
        onClick={(event) => {
          if (pathname === '/') {
            event.preventDefault()
            window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
          }
        }}
      >
        thegioicongnghe
      </Link>
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <SearchBox />
        <div className="flex shrink-0 items-center gap-6 font-medium">
        {user ? (
          <>
            <Link href={accountPath} className="flex max-w-[140px] items-center gap-1 truncate hover:underline">
              <UserIcon />
              <span className="hidden lg:inline">{user.fullName || user.email}</span>
            </Link>
            <button type="button" onClick={() => void logout('/')} className="hidden cursor-pointer hover:underline lg:inline">
              Đăng xuất
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={openAuthPrompt}
            disabled={isLoading}
            className={`flex cursor-pointer items-center gap-1 ${isLoading ? 'pointer-events-none opacity-60' : 'hover:underline'}`}
          >
            <UserIcon />
            <span className="hidden lg:inline">Đăng nhập</span>
          </button>
        )}
        {user?.role === 'CUSTOMER' ? (
          <Link href="/customer/vouchers" className="relative flex items-center gap-1 hover:underline">
            {voucherInner}
          </Link>
        ) : user ? (
          <Link href="/vouchers" className="relative flex items-center gap-1 hover:underline">
            {voucherInner}
          </Link>
        ) : (
          <button
            type="button"
            onClick={openAuthPrompt}
            disabled={isLoading}
            className={`relative flex cursor-pointer items-center gap-1 ${isLoading ? 'pointer-events-none opacity-60' : 'hover:underline'}`}
          >
            {voucherInner}
          </button>
        )}
        <Link href="/cart" className="relative flex items-center gap-1 hover:underline">
          <span className={`relative inline-flex ${cartPop ? 'cart-icon-pop' : ''}`}>
            <CartIcon />
            {count > 0 ? (
              <span
                className={`absolute -right-2 -top-2 min-w-4 rounded-full bg-[#E12D39] px-1 text-center text-[10px] leading-4 text-white ${
                  cartPop ? 'cart-badge-pop' : ''
                }`}
              >
                {count > 9 ? '9+' : count}
              </span>
            ) : null}
          </span>
          <span className="hidden lg:inline">Giỏ hàng</span>
        </Link>
        </div>
      </div>
    </div>
  )
}
