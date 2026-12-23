'use client'

import Image from 'next/image'
import { useEffect, type ReactNode } from 'react'
import {
  BATTERY_OPTIONS,
  FACE_SHAPE_OPTIONS,
  FACE_SIZE_OPTIONS,
  HEALTH_OPTIONS,
  PRICE_CHIPS,
  PRICE_MAX,
  PRICE_MIN,
  PRODUCT_TYPES,
  SMARTWATCH_BRANDS,
  SPORT_OPTIONS,
  UTILITY_OPTIONS,
  WATER_OPTIONS,
  formatFilterPrice,
  smartwatchBrandLabel,
  toggleFilterValue,
  type SmartwatchFilterState,
} from '@/lib/smartwatch-filters'

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`h-9 shrink-0 cursor-pointer rounded-full border px-3 font-header text-[13px] ${
        active ? 'border-buy-link bg-buy-link-bg text-buy-link' : 'border-outline bg-white text-[#333333]'
      }`}
    >
      {label}
    </button>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-6">
      <h3 className="mb-3 font-header text-[16px] font-semibold text-[#252A31]">{title}</h3>
      {children}
    </section>
  )
}

export default function SmartwatchFilterModal({
  open,
  draft,
  resultCount,
  onChange,
  onClose,
  onClear,
  onApply,
}: {
  open: boolean
  draft: SmartwatchFilterState
  resultCount: number
  onChange: (next: SmartwatchFilterState) => void
  onClose: () => void
  onClear: () => void
  onApply: () => void
}) {
  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[80] flex cursor-pointer items-center justify-center bg-black/40 p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="smartwatch-filter-title"
        className="flex max-h-[90vh] w-full max-w-[920px] cursor-default flex-col overflow-hidden rounded-2xl bg-white shadow-card"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative flex h-14 shrink-0 items-center justify-center border-b border-outline-variant px-5">
          <h2 id="smartwatch-filter-title" className="font-header text-[18px] font-semibold text-[#252A31]">
            Tất cả bộ lọc
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-1/2 flex -translate-y-1/2 cursor-pointer items-center gap-1 font-header text-[14px] text-on-surface-variant hover:text-[#252A31]"
          >
            <span className="text-lg leading-none">×</span> Đóng
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">
          {draft.brands.length > 0 ? (
            <div className="mb-5 flex flex-wrap items-center gap-2">
              <span className="font-header text-[14px] text-on-surface-variant">Đã chọn:</span>
              {draft.brands.map((slug) => (
                <button
                  key={slug}
                  type="button"
                  onClick={() => onChange({ ...draft, brands: draft.brands.filter((item) => item !== slug), series: '' })}
                  className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-full bg-slot-track px-3 font-header text-[13px] text-[#252A31]"
                >
                  {smartwatchBrandLabel(slug)}
                  <span aria-hidden>×</span>
                </button>
              ))}
              <button
                type="button"
                onClick={onClear}
                className="cursor-pointer font-header text-[13px] font-medium text-buy-link hover:underline"
              >
                Xóa tất cả
              </button>
            </div>
          ) : null}

          <Section title="Thương hiệu">
            <div className="flex flex-wrap gap-2">
              {SMARTWATCH_BRANDS.map((item) => {
                const active = draft.brands.includes(item.slug)
                return (
                  <button
                    key={item.slug}
                    type="button"
                    aria-label={item.label}
                    onClick={() =>
                      onChange({
                        ...draft,
                        brands: toggleFilterValue(draft.brands, item.slug),
                        series: '',
                      })
                    }
                    className={`flex h-12 w-[120px] cursor-pointer items-center justify-center rounded-xl bg-slot-track px-2 ${
                      active ? 'ring-2 ring-buy-link' : ''
                    }`}
                  >
                    <Image src={item.src} alt={item.label} width={90} height={24} className="h-6 w-[90px] object-contain" unoptimized />
                  </button>
                )
              })}
            </div>
          </Section>

          <Section title="Khoảng giá">
            <div className="flex flex-wrap gap-2">
              {PRICE_CHIPS.map((item) => (
                <FilterChip
                  key={item.key}
                  label={item.label}
                  active={draft.priceKey === item.key}
                  onClick={() =>
                    onChange({
                      ...draft,
                      priceKey: item.key,
                      priceMin: Math.max(item.min, PRICE_MIN),
                      priceMax: Math.min(item.max, PRICE_MAX),
                    })
                  }
                />
              ))}
            </div>
            <p className="mt-3 font-header text-[13px] text-on-surface-variant">
              Đang chọn: {formatFilterPrice(draft.priceMin)} – {formatFilterPrice(draft.priceMax)}
            </p>
          </Section>

          <Section title="Loại sản phẩm">
            <div className="flex flex-wrap gap-2">
              {PRODUCT_TYPES.map((item) => (
                <FilterChip
                  key={item.key}
                  label={item.label}
                  active={draft.types.includes(item.key)}
                  onClick={() => onChange({ ...draft, types: toggleFilterValue(draft.types, item.key) })}
                />
              ))}
            </div>
          </Section>

          <Section title="Môn thể thao">
            <div className="flex flex-wrap gap-2">
              {SPORT_OPTIONS.map((item) => (
                <FilterChip
                  key={item.key}
                  label={item.label}
                  active={draft.sports.includes(item.key)}
                  onClick={() => onChange({ ...draft, sports: toggleFilterValue(draft.sports, item.key) })}
                />
              ))}
            </div>
          </Section>

          <Section title="Tiện ích">
            <div className="flex flex-wrap gap-2">
              {UTILITY_OPTIONS.map((item) => (
                <FilterChip
                  key={item.key}
                  label={item.label}
                  active={draft.utilities.includes(item.key)}
                  onClick={() => onChange({ ...draft, utilities: toggleFilterValue(draft.utilities, item.key) })}
                />
              ))}
            </div>
          </Section>

          <Section title="Kích thước mặt">
            <div className="flex flex-wrap gap-2">
              {FACE_SIZE_OPTIONS.map((item) => (
                <FilterChip
                  key={item.key}
                  label={item.label}
                  active={draft.faceSizes.includes(item.key)}
                  onClick={() => onChange({ ...draft, faceSizes: toggleFilterValue(draft.faceSizes, item.key) })}
                />
              ))}
            </div>
          </Section>

          <Section title="Hình dáng mặt">
            <div className="flex flex-wrap gap-2">
              {FACE_SHAPE_OPTIONS.map((item) => (
                <FilterChip
                  key={item.key}
                  label={item.label}
                  active={draft.faceShapes.includes(item.key)}
                  onClick={() => onChange({ ...draft, faceShapes: toggleFilterValue(draft.faceShapes, item.key) })}
                />
              ))}
            </div>
          </Section>

          <Section title="Thời lượng pin">
            <div className="flex flex-wrap gap-2">
              {BATTERY_OPTIONS.map((item) => (
                <FilterChip
                  key={item.key}
                  label={item.label}
                  active={draft.batteries.includes(item.key)}
                  onClick={() => onChange({ ...draft, batteries: toggleFilterValue(draft.batteries, item.key) })}
                />
              ))}
            </div>
          </Section>

          <Section title="Theo dõi sức khoẻ">
            <div className="flex flex-wrap gap-2">
              {HEALTH_OPTIONS.map((item) => (
                <FilterChip
                  key={item.key}
                  label={item.label}
                  active={draft.health.includes(item.key)}
                  onClick={() => onChange({ ...draft, health: toggleFilterValue(draft.health, item.key) })}
                />
              ))}
            </div>
          </Section>

          <Section title="Kháng nước">
            <div className="flex flex-wrap gap-2">
              {WATER_OPTIONS.map((item) => (
                <FilterChip
                  key={item.key}
                  label={item.label}
                  active={draft.water.includes(item.key)}
                  onClick={() => onChange({ ...draft, water: toggleFilterValue(draft.water, item.key) })}
                />
              ))}
            </div>
          </Section>
        </div>

        <div className="flex shrink-0 items-center justify-center gap-3 border-t border-outline-variant px-6 py-4">
          <button
            type="button"
            onClick={onClear}
            className="h-11 cursor-pointer rounded-full border border-sale px-6 font-header text-[14px] font-medium text-sale"
          >
            Bỏ chọn
          </button>
          <button
            type="button"
            onClick={onApply}
            className="h-11 cursor-pointer rounded-full bg-buy-link px-8 font-header text-[14px] font-medium text-white hover:bg-buy-link/90"
          >
            Xem {resultCount} kết quả
          </button>
        </div>
      </div>
    </div>
  )
}
