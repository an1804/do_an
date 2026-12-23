'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import SafeBannerImage from '@/components/home/SafeBannerImage'

const SLIDES = [
  {
    title: 'OPPO Find X10 Series',
    href: '/products?category=phone',
    image: '/banners/hero-oppo.png',
  },
  {
    title: 'Galaxy Z Fold8 Ultra Fold8 Flip8',
    href: '/products?category=phone',
    image: '/banners/hero-galaxy.png',
  },
  {
    title: 'Tháng 10 Deal đúng ý cổ say meee',
    href: '/products',
    image: '/banners/hero-deal.jpg',
  },
]

export default function HomeHero() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % SLIDES.length)
    }, 4000)
    return () => window.clearInterval(timer)
  }, [])

  // Preload remaining slides so swaps do not flash empty frames.
  useEffect(() => {
    SLIDES.forEach((slide, i) => {
      if (i === 0) return
      const img = new window.Image()
      img.src = slide.image
    })
  }, [])

  return (
    <section className="relative w-full overflow-hidden rounded-[8px] bg-[#EEF2F6]">
      <div className="relative aspect-[5/1] w-full">
        {SLIDES.map((slide, i) => {
          const active = i === index
          return (
            <Link
              key={slide.image}
              href={slide.href}
              aria-label={slide.title}
              aria-hidden={!active}
              tabIndex={active ? 0 : -1}
              className={`absolute inset-0 block transition-opacity duration-500 ease-out ${
                active ? 'z-10 opacity-100' : 'z-0 pointer-events-none opacity-0'
              }`}
            >
              <SafeBannerImage
                src={slide.image}
                alt={slide.title}
                fill
                className="rounded-[8px] object-cover object-center"
                sizes="1200px"
                priority={i === 0}
              />
            </Link>
          )
        })}
      </div>
      <div className="pointer-events-none absolute bottom-2 left-1/2 z-20 flex -translate-x-1/2 gap-1.5">
        {SLIDES.map((slide, i) => (
          <span
            key={slide.image}
            className={`h-1.5 rounded-full transition-all ${
              i === index ? 'w-4 bg-white' : 'w-1.5 bg-white/50'
            }`}
          />
        ))}
      </div>
    </section>
  )
}
