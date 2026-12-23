'use client'

import { useCallback, useEffect, useState } from 'react'
import {
  adminOpsError,
  createAdminStore,
  deleteAdminStore,
  listAdminStores,
  updateAdminStore,
  type AdminStore,
  type UpsertStoreInput,
} from '@/lib/admin-ops'

const EMPTY: UpsertStoreInput = {
  name: 'TechStore Cầu Giấy',
  phone: '',
  address: 'TechStore Cầu Giấy',
  city: 'Hà Nội',
  district: 'Cầu Giấy',
  active: true,
}

export default function AdminStoreList() {
  const [rows, setRows] = useState<AdminStore[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [formOpen, setFormOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState<UpsertStoreInput>(EMPTY)
  const [saving, setSaving] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      setRows(await listAdminStores())
    } catch (err) {
      setError(adminOpsError(err))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  const save = async () => {
    setSaving(true)
    setError('')
    try {
      if (editingId) await updateAdminStore(editingId, form)
      else await createAdminStore(form)
      setFormOpen(false)
      await load()
    } catch (err) {
      setError(adminOpsError(err))
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <p className="rounded-2xl bg-white p-6 text-[#667085]">Đang tải cửa hàng...</p>

  return (
    <div className="rounded-2xl bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-header text-[18px] font-bold">Cửa hàng / Chi nhánh</h2>
          <p className="mt-1 text-[#667085]">Hiện vận hành 1 chi nhánh Cầu Giấy · kho chung toàn shop</p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditingId(null)
            setForm(EMPTY)
            setFormOpen(true)
          }}
          className="cursor-pointer rounded-xl bg-buy-link px-4 py-2.5 font-semibold text-white"
        >
          + Thêm cửa hàng
        </button>
      </div>
      {error ? <p className="mt-3 text-[13px] text-[#D92D20]">{error}</p> : null}
      {formOpen ? (
        <div className="mt-4 grid gap-3 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-4 sm:grid-cols-2">
          {(['name', 'phone', 'address', 'city', 'district'] as const).map((key) => (
            <label key={key} className="block text-[13px] text-[#667085]">
              {key}
              <input
                value={form[key] || ''}
                onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                className="mt-1 w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 outline-none focus:border-buy-link"
              />
            </label>
          ))}
          <label className="flex items-center gap-2 text-[13px] text-[#344054] sm:col-span-2">
            <input
              type="checkbox"
              checked={form.active}
              onChange={(e) => setForm((f) => ({ ...f, active: e.target.checked }))}
            />
            Đang hoạt động
          </label>
          <div className="flex gap-2 sm:col-span-2">
            <button
              type="button"
              disabled={saving}
              onClick={() => void save()}
              className="cursor-pointer rounded-lg bg-buy-link px-4 py-2 font-semibold text-white"
            >
              Lưu
            </button>
            <button type="button" onClick={() => setFormOpen(false)} className="rounded-lg border px-4 py-2">
              Hủy
            </button>
          </div>
        </div>
      ) : null}
      <ul className="mt-4 space-y-3">
        {rows.map((store) => (
          <li key={store.id} className="flex flex-wrap items-start justify-between gap-3 rounded-xl border px-4 py-3">
            <div>
              <p className="font-medium">{store.name}</p>
              <p className="text-[13px] text-[#667085]">
                {store.address} · {store.district}, {store.city}
              </p>
              <p className="text-[12px] text-[#98A2B3]">
                {store.phone || '—'} · {store.active ? 'Active' : 'Tắt'}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                className="rounded-lg border px-3 py-1.5 text-[13px]"
                onClick={() => {
                  setEditingId(store.id)
                  setForm({
                    name: store.name,
                    phone: store.phone,
                    address: store.address,
                    city: store.city,
                    district: store.district,
                    active: store.active,
                  })
                  setFormOpen(true)
                }}
              >
                Sửa
              </button>
              <button
                type="button"
                className="rounded-lg border border-[#FEE4E2] px-3 py-1.5 text-[13px] text-[#B42318]"
                onClick={() => {
                  if (!window.confirm(`Xóa ${store.name}?`)) return
                  void deleteAdminStore(store.id)
                    .then(load)
                    .catch((err) => setError(adminOpsError(err)))
                }}
              >
                Xóa
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
