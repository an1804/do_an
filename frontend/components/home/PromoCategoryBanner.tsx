import SafeBannerImage from '@/components/home/SafeBannerImage'
import type { ProductCategory } from '@/lib/products'

const BANNERS: Partial<Record<ProductCategory, { src: string; alt: string }>> = {
  phone: {
    src: '/banners/promo-phone.png',
    alt: 'Điện thoại giá sốc – dịch vụ đẳng cấp',
  },
  laptop: {
    src: '/banners/promo-laptop.png',
    alt: 'HSSV - Giáo viên giảm thêm 500.000 - 1.000.000',
  },
  accessory: {
    src: '/banners/promo-accessory.png',
    alt: 'Thế giới phụ kiện bao la rất đã',
  },
}

export default function PromoCategoryBanner({ category }: { category: ProductCategory }) {
  const banner = BANNERS[category]
  if (!banner) return null

  return (
    <div className="mx-auto box-border flex h-[80px] w-full max-w-[1200px] shrink-0 items-center justify-center p-4">
      <div className="relative h-[48px] w-full max-w-[1160px] overflow-hidden rounded-lg">
        <SafeBannerImage
          src={banner.src}
          alt={banner.alt}
          fill
          className="object-cover object-center"
          sizes="1160px"
          priority
        />
      </div>
    </div>
  )
}
