import Image from 'next/image'
import Link from 'next/link'

export default function TopPromoBar() {
  return (
    <Link
      href="/products"
      className="flex h-[44px] w-full justify-center bg-[#FFF0DD]"
      aria-label="Tất niên hoành tráng, chiết khấu ngập tràn"
    >
      <Image
        src="/banners/top-promo.png"
        alt="Tất niên hoành tráng, chiết khấu ngập tràn"
        width={3600}
        height={132}
        className="top-promo-image"
        unoptimized
        priority
      />
    </Link>
  )
}
