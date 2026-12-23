'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import ProductImage from '@/components/product/ProductImage'
import {
  displaySpecGroups,
  previewSpecs,
  type DisplaySpecRow,
} from '@/lib/spec-display'
import type { Product } from '@/lib/products'
import type { AccessorySubtype } from '@/lib/accessory-filters'

type ProductSpecPanelProps = {
  product: Product
  image?: string
  storage?: string
  accessorySubtype?: AccessorySubtype | '' | null
  sectionId?: string
}

function specGroupId(title: string) {
  return `spec-group-${title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')}`
}

function ChevronRight() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 40 40" fill="none" aria-hidden>
      <path
        d="M15 11.6666L22.7441 19.4107C23.0695 19.7361 23.0695 20.2638 22.7441 20.5892L15 28.3333"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  )
}

function SpecValue({
  row,
  onOpen,
}: {
  row: DisplaySpecRow
  onOpen: (group: string) => void
}) {
  if (!row.link) return <span className="font-header text-[14px] font-bold text-[#252A31]">{row.value}</span>
  return (
    <button
      type="button"
      onClick={() => onOpen(row.group)}
      className="cursor-pointer text-left font-header text-[14px] font-bold text-buy-link"
    >
      {row.value}
    </button>
  )
}

function SpecDiagram({ product, image }: { product: Product; image: string }) {
  if (!image) return null

  return (
    <div className="relative h-[min(28vh,220px)] w-full shrink-0 overflow-hidden border-b border-[#F2F4F7] bg-[#F8FAFC] sm:h-[240px]">
      <ProductImage
        src={image}
        alt={product.name}
        fill
        className="object-contain object-center p-3"
        sizes="(max-width: 640px) 100vw, 640px"
      />
    </div>
  )
}

export default function ProductSpecPanel({
  product,
  image,
  storage,
  accessorySubtype,
  sectionId = 'product-spec-panel',
}: ProductSpecPanelProps) {
  const diagramImage = image?.trim() || product.image
  const groups = useMemo(
    () => displaySpecGroups(product, storage, accessorySubtype),
    [product, storage, accessorySubtype],
  )
  const preview = useMemo(() => previewSpecs(groups, product.category), [groups, product.category])
  const [open, setOpen] = useState(false)
  const [activeGroup, setActiveGroup] = useState(groups[0]?.title ?? '')
  const scrollerRef = useRef<HTMLDivElement>(null)
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const pendingGroupRef = useRef('')
  const lockSpyRef = useRef(false)
  const unlockTimerRef = useRef<number>(0)

  useEffect(() => {
    if (!groups.some((group) => group.title === activeGroup)) {
      setActiveGroup(groups[0]?.title ?? '')
    }
  }, [groups, activeGroup])

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const scrollTabIntoView = (title: string) => {
    tabRefs.current[title]?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })
  }

  const scrollToGroup = (title: string, behavior: ScrollBehavior = 'smooth') => {
    const scroller = scrollerRef.current
    const section = scroller?.querySelector<HTMLElement>(`#${CSS.escape(specGroupId(title))}`)
    if (!scroller || !section) return
    lockSpyRef.current = true
    window.clearTimeout(unlockTimerRef.current)
    const top = section.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop
    scroller.scrollTo({ top: Math.max(0, top), behavior })
    setActiveGroup(title)
    scrollTabIntoView(title)
    unlockTimerRef.current = window.setTimeout(() => {
      lockSpyRef.current = false
    }, behavior === 'smooth' ? 450 : 50)
  }

  useEffect(() => {
    if (!open) return
    const frame = window.requestAnimationFrame(() => {
      const title = pendingGroupRef.current || groups[0]?.title || ''
      if (title) scrollToGroup(title, 'auto')
    })
    return () => window.cancelAnimationFrame(frame)
    // Open once per dialog session; later tab clicks call scrollToGroup directly.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  useEffect(() => {
    return () => window.clearTimeout(unlockTimerRef.current)
  }, [])

  if (preview.length === 0) return null

  const openDetail = (group?: string) => {
    const next = group || groups[0]?.title || ''
    pendingGroupRef.current = next
    setActiveGroup(next)
    setOpen(true)
  }

  const onSpecScroll = () => {
    const scroller = scrollerRef.current
    if (!scroller || lockSpyRef.current) return
    const marker = scroller.scrollTop + 12
    let current = groups[0]?.title ?? ''
    for (const group of groups) {
      const section = scroller.querySelector<HTMLElement>(`#${CSS.escape(specGroupId(group.title))}`)
      if (!section) continue
      const top = section.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop
      if (top <= marker) current = group.title
    }
    const atBottom = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 2
    if (atBottom) current = groups[groups.length - 1]?.title ?? current
    if (current && current !== activeGroup) {
      setActiveGroup(current)
      scrollTabIntoView(current)
    }
  }

  return (
    <>
      <section id={sectionId} className="cv-auto scroll-mt-16 rounded-[12px] bg-white p-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-header text-[16px] font-bold text-[#252A31]">Thông số kỹ thuật</h2>
          <button
            type="button"
            onClick={() => openDetail()}
            className="inline-flex cursor-pointer items-center gap-0.5 text-[14px] text-buy-link"
          >
            Xem chi tiết
            <ChevronRight />
          </button>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-4 rounded-[12px] border border-[#E5E7EB] px-4 py-4 sm:grid-cols-3">
          {preview.map((row) => (
            <div key={row.label} className="min-w-0">
              <p className="text-[13px] leading-5 text-[#667085]">{row.label}</p>
              <div className="mt-0.5">
                <SpecValue row={row} onOpen={openDetail} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {open ? (
        <div className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-4">
          <button
            type="button"
            aria-label="Đóng"
            onClick={() => setOpen(false)}
            className="absolute inset-0 cursor-pointer bg-[#1A1A1A]/45"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-spec-dialog-title"
            className="relative flex h-[92vh] w-full max-w-[640px] flex-col overflow-hidden rounded-t-2xl bg-white shadow-card sm:h-[min(92vh,760px)] sm:rounded-2xl"
          >
            <div className="flex shrink-0 items-center justify-between border-b border-[#F2F4F7] px-4 py-3">
              <h2 id="product-spec-dialog-title" className="font-header text-[18px] font-bold text-[#252A31]">
                Thông số kỹ thuật
              </h2>
              <button
                type="button"
                aria-label="Đóng"
                onClick={() => setOpen(false)}
                className="cursor-pointer text-[28px] leading-none text-[#9AA0A6]"
              >
                ×
              </button>
            </div>
            <SpecDiagram product={product} image={diagramImage} />
            <div className="shrink-0 overflow-x-auto border-b border-[#E5E7EB] bg-white">
              <div
                className={`flex min-w-max px-2 sm:grid sm:min-w-0 sm:px-0 ${
                  groups.length > 1 ? 'sm:grid-flow-col sm:auto-cols-fr' : 'sm:grid-cols-1'
                }`}
              >
                {groups.map((group) => {
                  const active = group.title === activeGroup
                  return (
                    <button
                      key={group.title}
                      ref={(node) => {
                        tabRefs.current[group.title] = node
                      }}
                      type="button"
                      onClick={() => scrollToGroup(group.title)}
                      className={`cursor-pointer whitespace-nowrap px-3 py-3 text-center text-[14px] leading-4 sm:w-full sm:whitespace-normal sm:px-1.5 sm:text-[13px] ${
                        active
                          ? 'border-b-2 border-buy-link font-semibold text-buy-link'
                          : 'border-b-2 border-transparent text-[#252A31]'
                      }`}
                    >
                      {group.title}
                    </button>
                  )
                })}
              </div>
            </div>
            <div ref={scrollerRef} onScroll={onSpecScroll} className="relative min-h-0 flex-1 overflow-y-auto pb-4">
              {groups.map((group) => (
                <section key={group.title} id={specGroupId(group.title)} className="px-4 py-3">
                  <h3 className="font-header text-[15px] font-bold text-[#252A31]">{group.title}</h3>
                  <ul className="mt-1">
                    {group.rows.map((row) => (
                      <li
                        key={`${row.group}-${row.label}`}
                        className="grid grid-cols-[minmax(132px,38%)_1fr] items-start gap-4 border-b border-[#F2F4F7] py-2.5 last:border-b-0"
                      >
                        <span className="text-[14px] leading-5 text-[#667085]">{row.label}</span>
                        <span className={`text-[14px] leading-5 ${row.link ? 'text-buy-link' : 'text-[#252A31]'}`}>{row.value}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}
