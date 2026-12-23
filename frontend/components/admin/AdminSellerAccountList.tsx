'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  adminErrorMessage,
  createAdminSellerAccount,
  listAdminSellerAccounts,
  updateAdminSellerAccount,
  type AdminSellerAccount,
} from '@/lib/admin'
import { listAdminStores, type AdminStore } from '@/lib/admin-ops'

function sellerAccountLabel(role: string) {
  return role === 'OWNER' ? 'Chủ shop' : 'Nhân viên'
}

export default function AdminSellerAccountList() {
  const [staff, setStaff] = useState<AdminSellerAccount[]>([])
  const [stores, setStores] = useState<AdminStore[]>([])
  const [employeeQuery, setEmployeeQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [employeeCode, setEmployeeCode] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const [accounts, storeRows] = await Promise.all([listAdminSellerAccounts(), listAdminStores()])
      setStaff(accounts)
      setStores(storeRows)
    } catch (err) {
      setError(adminErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  const filtered = useMemo(() => {
    const q = employeeQuery.trim().toLowerCase()
    if (!q) return staff
    return staff.filter((member) => {
      const hay = `${member.employeeCode || ''} ${member.fullName} ${member.email} ${member.storeName || ''}`.toLowerCase()
      return hay.includes(q)
    })
  }, [employeeQuery, staff])

  const onCreate = async (event: React.FormEvent) => {
    event.preventDefault()
    setSubmitting(true)
    setError('')
    try {
      await createAdminSellerAccount({
        fullName: fullName.trim(),
        email: email.trim(),
        password,
        employeeCode: employeeCode.trim(),
      })
      setFullName('')
      setEmail('')
      setPassword('')
      setEmployeeCode('')
      await load()
    } catch (err) {
      setError(adminErrorMessage(err))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_0.9fr]">
      <section className="rounded-2xl bg-white p-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-header text-[18px] font-bold">Tài khoản seller</h2>
            <p className="mt-1 text-[#667085]">Mã NV · gán chi nhánh · khóa/mở tài khoản</p>
          </div>
          <input
            value={employeeQuery}
            onChange={(e) => setEmployeeQuery(e.target.value)}
            placeholder="Lọc mã NV / tên / email"
            className="rounded-lg border px-3 py-2 outline-none focus:border-buy-link"
          />
        </div>
        {error ? <p className="mt-3 text-[13px] text-[#D92D20]">{error}</p> : null}
        {loading ? (
          <p className="mt-6 text-[#667085]">Đang tải...</p>
        ) : filtered.length === 0 ? (
          <div className="mt-6 rounded-xl border border-dashed px-4 py-10 text-center text-[#667085]">
            {employeeQuery.trim() ? 'Không có nhân viên khớp bộ lọc.' : 'Chưa có tài khoản seller.'}
          </div>
        ) : (
          <ul className="mt-4 divide-y divide-[#E5E7EB]">
            {filtered.map((member) => (
              <li key={member.email} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div>
                  <p className="font-medium">{member.fullName}</p>
                  <p className="text-[13px] text-[#667085]">
                    {member.employeeCode ? (
                      <>
                        Mã NV <span className="font-mono font-semibold text-[#111827]">{member.employeeCode}</span>
                        {' · '}
                      </>
                    ) : null}
                    {member.email}
                  </p>
                  <p className="text-[12px] text-[#98A2B3]">
                    {member.storeName || 'Chưa gán CN'} · {member.enabled === false ? 'Đã khóa' : 'Đang hoạt động'}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#F2F4F7] px-2.5 py-1 text-[12px] font-medium text-[#344054]">
                    {sellerAccountLabel(member.staffRole)}
                  </span>
                  {member.accountId ? (
                    <>
                      <select
                        value={member.storeId || ''}
                        onChange={(e) => {
                          const storeId = e.target.value ? Number(e.target.value) : null
                          void updateAdminSellerAccount(member.accountId!, { storeId })
                            .then(load)
                            .catch((err) => setError(adminErrorMessage(err)))
                        }}
                        className="rounded-lg border px-2 py-1.5 text-[12px]"
                      >
                        <option value="">Chọn CN</option>
                        {stores.map((store) => (
                          <option key={store.id} value={store.id}>
                            {store.name}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() =>
                          void updateAdminSellerAccount(member.accountId!, {
                            enabled: member.enabled === false,
                          })
                            .then(load)
                            .catch((err) => setError(adminErrorMessage(err)))
                        }
                        className="rounded-lg border px-2.5 py-1.5 text-[12px]"
                      >
                        {member.enabled === false ? 'Mở' : 'Khóa'}
                      </button>
                    </>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="rounded-2xl bg-white p-5">
        <h3 className="font-header text-[16px] font-bold">Tạo tài khoản seller</h3>
        <p className="mt-1 text-[13px] text-[#667085]">Bắt buộc mã nhân viên để tra cứu sau này.</p>
        <form className="mt-4 space-y-3" onSubmit={(event) => void onCreate(event)}>
          <label className="block text-[13px] text-[#667085]">
            Mã nhân viên
            <input
              value={employeeCode}
              onChange={(event) => setEmployeeCode(event.target.value.replace(/\D/g, '').slice(0, 32))}
              required
              minLength={4}
              placeholder="22010038"
              className="mt-1 w-full rounded-lg border px-3 py-2 font-mono outline-none focus:border-buy-link"
            />
          </label>
          <label className="block text-[13px] text-[#667085]">
            Họ tên
            <input
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              required
              className="mt-1 w-full rounded-lg border px-3 py-2 outline-none focus:border-buy-link"
            />
          </label>
          <label className="block text-[13px] text-[#667085]">
            Email đăng nhập
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              className="mt-1 w-full rounded-lg border px-3 py-2 outline-none focus:border-buy-link"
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
              className="mt-1 w-full rounded-lg border px-3 py-2 outline-none focus:border-buy-link"
            />
          </label>
          <button
            type="submit"
            disabled={submitting}
            className="w-full cursor-pointer rounded-xl bg-buy-link py-2.5 font-semibold text-white disabled:opacity-50"
          >
            {submitting ? 'Đang tạo...' : 'Tạo seller'}
          </button>
        </form>
      </section>
    </div>
  )
}
