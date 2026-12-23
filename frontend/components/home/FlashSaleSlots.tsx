'use client'

import { useEffect, useState } from 'react'
import type { FlashSaleSlot } from '@/lib/flash-sales'
import { formatRemaining } from '@/lib/flash-sales'

type Props = {
  slots: FlashSaleSlot[]
  selectedId: string | null
  onSelect: (slotId: string) => void
}

function remainingFor(slot: FlashSaleSlot, nowMs: number) {
  const targetIso = slot.status === 'LIVE' ? slot.endsAt : slot.startsAt
  const target = Date.parse(targetIso)
  if (Number.isNaN(target)) return Math.max(0, slot.remainingSeconds)
  return Math.max(0, Math.floor((target - nowMs) / 1000))
}

export default function FlashSaleSlots({ slots, selectedId, onSelect }: Props) {
  const [nowMs, setNowMs] = useState(() => Date.now())

  useEffect(() => {
    const timer = window.setInterval(() => setNowMs(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  if (slots.length === 0) {
    return (
      <div className="mx-auto mt-4 flex h-[76px] w-fit max-w-full items-center justify-center rounded-[20px] bg-slot-track px-6 text-[13px] text-[#667085]">
        Chưa có khung Flash Sale — Admin hãy tạo trong Ưu đãi.
      </div>
    )
  }

  return (
    <div className="mx-auto mt-4 flex h-[76px] w-fit max-w-full shrink-0 items-stretch gap-1 overflow-x-auto overscroll-x-contain rounded-[20px] bg-slot-track p-1 [scrollbar-width:none] [touch-action:pan-x] [&::-webkit-scrollbar]:hidden">
      {slots.map((slot) => {
        const isSelected = selectedId === slot.id
        const isLive = slot.status === 'LIVE'
        const label = isLive ? 'Chỉ còn' : 'Sắp diễn ra'
        const value = isLive ? formatRemaining(remainingFor(slot, nowMs)) : slot.clockLabel
        return (
          <button
            key={slot.id}
            type="button"
            onClick={() => onSelect(slot.id)}
            className={`flex h-full w-[160px] shrink-0 cursor-pointer flex-col items-center justify-center rounded-[16px] text-[12px] leading-none ${
              isSelected ? 'bg-flash text-on-flash' : 'bg-transparent text-on-surface-variant'
            }`}
          >
            <span>{label}</span>
            <span
              className={`mt-1.5 font-header text-[16px] font-bold leading-none tabular-nums ${
                isSelected ? 'text-on-flash' : 'text-[#252A31]'
              }`}
            >
              {value}
            </span>
          </button>
        )
      })}
    </div>
  )
}
