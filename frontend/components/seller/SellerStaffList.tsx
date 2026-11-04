'use client'

import { useCallback, useEffect, useState } from 'react'
import { sellerAccountLabel } from '@/lib/auth'
import {
  createSellerAccount,
  listSellerStaff,
  sellerErrorMessage,
  type SellerStaffMember,
} from '@/lib/seller'

export default function SellerStaffList() {
  const [staff, setStaff] = useState<SellerStaffMember[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      setStaff(await listSellerStaff())
    } catch (err) {
      setError(sellerErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  const onCreate = async (event: React.FormEvent) => {
    event.preventDefault()
    setSubmitting(true)
    setError('')
    try {
      await createSellerAccount({
        fullName: fullName.trim(),
        email: email.trim(),
        password,
      })
      setFullName('')
      setEmail('')
      setPassword('')
      await load()
    } catch (err) {
      setError(sellerErrorMessage(err))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_0.9fr]">
      <section className="rounded-2xl bg-white p-5">
        <div>
          <h2 className="font-header text-[18px] font-bold">Tài khoản seller cùng shop</h2>
          <p className="mt-1 text-[#667085]">
            Vẫn chỉ có 3 role hệ thống: Admin / Seller / Khách. Các tài khoản dưới đây đều là Seller, dùng chung kho và đơn.
          </p>
        </div>

        {error ? <p className="mt-3 text-[13px] text-[#D92D20]">{error}</p> : null}

        {loading ? (
          <p className="mt-6 text-[#667085]">Đang tải...</p>
        ) : staff.length === 0 ? (
          <div className="mt-6 rounded-xl border border-dashed border-[#E5E7EB] px-4 py-10 text-center text-[#667085]">
            Chưa có tài khoản seller.
          </div>
        ) : (
          <ul className="mt-4 divide-y divide-[#E5E7EB]">
            {staff.map((member) => (
              <li key={member.email} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div>
                  <p className="font-medium">{member.fullName}</p>
                  <p className="text-[13px] text-[#667085]">{member.email}</p>
                </div>
                <span className="rounded-full bg-[#F2F4F7] px-2.5 py-1 text-[12px] font-medium text-[#344054]">
                  {sellerAccountLabel(member.staffRole)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="rounded-2xl bg-white p-5">
        <h3 className="font-header text-[16px] font-bold">Tạo thêm tài khoản seller</h3>
        <p className="mt-1 text-[13px] text-[#667085]">Người mới đăng nhập bằng email/mật khẩu này, vào cùng shop.</p>
        <form className="mt-4 space-y-3" onSubmit={(event) => void onCreate(event)}>
          <label className="block text-[13px] text-[#667085]">
            Họ tên
            <input
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              required
              className="mt-1 w-full rounded-lg border border-[#E5E7EB] px-3 py-2 outline-none focus:border-buy-link"
            />
          </label>
          <label className="block text-[13px] text-[#667085]">
            Email đăng nhập
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              className="mt-1 w-full rounded-lg border border-[#E5E7EB] px-3 py-2 outline-none focus:border-buy-link"
            />
          </label>
          <label className="block text-[13px] text-[#667085]">
            Mật khẩu (≥ 6 ký tự)
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              minLength={6}
              className="mt-1 w-full rounded-lg border border-[#E5E7EB] px-3 py-2 outline-none focus:border-buy-link"
            />
          </label>
          <button
            type="submit"
            disabled={submitting}
            className="w-full cursor-pointer rounded-xl bg-buy-link py-2.5 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            {submitting ? 'Đang tạo...' : 'Tạo tài khoản seller'}
          </button>
        </form>
      </section>
    </div>
  )
}
