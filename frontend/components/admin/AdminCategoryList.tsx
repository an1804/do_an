'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  adminOpsError,
  createAdminCategory,
  deleteAdminCategory,
  listAdminCategories,
  updateAdminCategory,
  type AdminCategory,
} from '@/lib/admin-ops'

export default function AdminCategoryList() {
  const [rows, setRows] = useState<AdminCategory[]>([])
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [slug, setSlug] = useState('')
  const [label, setLabel] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      setRows(await listAdminCategories())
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
      if (editingId) await updateAdminCategory(editingId, { slug, label })
      else await createAdminCategory({ slug, label })
      setEditingId(null)
      setSlug('')
      setLabel('')
      await load()
    } catch (err) {
      setError(adminOpsError(err))
    } finally {
      setSaving(false)
    }
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return rows
    return rows.filter((row) => `${row.label} ${row.slug}`.toLowerCase().includes(q))
  }, [query, rows])

  if (loading) return <p className="rounded-2xl bg-white p-6 text-[#667085]">Đang tải danh mục...</p>

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_0.9fr]">
      <section className="rounded-2xl bg-white p-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-header text-[18px] font-bold">Danh mục sản phẩm</h2>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Lọc tên / slug"
            className="rounded-lg border px-3 py-2 outline-none focus:border-buy-link"
          />
        </div>
        {error ? <p className="mt-3 text-[13px] text-[#D92D20]">{error}</p> : null}
        <ul className="mt-4 divide-y">
          {filtered.map((row) => (
            <li key={row.id} className="flex items-center justify-between gap-3 py-3">
              <div>
                <p className="font-medium">{row.label}</p>
                <p className="font-mono text-[12px] text-[#667085]">{row.slug}</p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  className="rounded-lg border px-3 py-1.5 text-[13px]"
                  onClick={() => {
                    setEditingId(row.id)
                    setSlug(row.slug)
                    setLabel(row.label)
                  }}
                >
                  Sửa
                </button>
                <button
                  type="button"
                  className="rounded-lg border border-[#FEE4E2] px-3 py-1.5 text-[13px] text-[#B42318]"
                  onClick={() => {
                    if (!window.confirm(`Xóa danh mục ${row.label}?`)) return
                    void deleteAdminCategory(row.id)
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
      </section>
      <section className="rounded-2xl bg-white p-5">
        <h3 className="font-header text-[16px] font-bold">{editingId ? 'Sửa danh mục' : 'Thêm danh mục'}</h3>
        <div className="mt-4 space-y-3">
          <label className="block text-[13px] text-[#667085]">
            Slug
            <input
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              className="mt-1 w-full rounded-lg border px-3 py-2 outline-none focus:border-buy-link"
            />
          </label>
          <label className="block text-[13px] text-[#667085]">
            Tên hiển thị
            <input
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              className="mt-1 w-full rounded-lg border px-3 py-2 outline-none focus:border-buy-link"
            />
          </label>
          <button
            type="button"
            disabled={saving}
            onClick={() => void save()}
            className="cursor-pointer rounded-lg bg-buy-link px-4 py-2 font-semibold text-white"
          >
            {saving ? 'Đang lưu...' : 'Lưu'}
          </button>
        </div>
      </section>
    </div>
  )
}
