import Link from 'next/link'
import { FireIcon, StarIcon } from '@/components/product/CategoryIcons'
import ProductImage from '@/components/product/ProductImage'
import {
  catalogDisplayName,
  catalogDisplayOriginal,
  catalogDisplayPrice,
  discountPercent,
  formatSold,
  promoMeta,
  type Product,
} from '@/lib/products'

function formatPromoPrice(amount: number) {
  return `${new Intl.NumberFormat('vi-VN').format(amount)}đ`
}

export type FlashQuota = {
  sold: number
  total: number
}

export default function PromoProductCard({ product, quota }: { product: Product; quota?: FlashQuota }) {
  const displayPrice = catalogDisplayPrice(product)
  const displayName = catalogDisplayName(product)
  const displayOriginal = catalogDisplayOriginal(product)
  const discount = discountPercent({ ...product, price: displayPrice, originalPrice: displayOriginal })
  const meta = promoMeta(product)
  const quotaTotal = quota && quota.total > 0 ? quota.total : 0
  const quotaSold = quotaTotal > 0 ? Math.min(quotaTotal, Math.max(0, quota?.sold ?? 0)) : 0
  const quotaFill = quotaTotal > 0 ? Math.round((quotaSold / quotaTotal) * 100) : 0

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex h-full min-h-[380px] w-full flex-col gap-2 rounded-[6px] border border-[#E5E7EB] bg-white p-[10px] transition-shadow duration-200 hover:shadow-card"
    >
      <div className="relative mx-auto aspect-square w-full max-h-[180px] shrink-0 overflow-hidden">
        <ProductImage
          src={product.image}
          alt={product.name}
          fill
          className="object-contain p-1 transition-transform duration-300 group-hover:scale-105"
          sizes="162px"
        />
      </div>
      <div className="line-clamp-2 min-h-10 w-full font-header text-[14px] font-medium leading-5 text-[#1D2939]">
        {displayName}
      </div>
      <span className="h-5 w-fit font-header text-[16px] font-medium leading-5 text-[#DD2F2C]">
        {formatPromoPrice(displayPrice)}
      </span>
      <p className="min-h-4 text-[12px] text-on-surface-variant">
        {displayOriginal ? (
          <>
            <span className="line-through">{formatPromoPrice(displayOriginal)}</span>
            {discount > 0 ? <span className="ml-1 text-[#DD2F2C]">-{discount}%</span> : null}
          </>
        ) : (
          '\u00a0'
        )}
      </p>
      <div className="flex h-3 w-full shrink-0 items-center font-header text-[12px] leading-3 text-on-surface-variant">
        {meta.rating != null ? (
          <>
            <span className="text-star">
              <StarIcon />
            </span>
            <span>
              {meta.rating} • {formatSold(meta.sold)}
            </span>
          </>
        ) : (
          <span>{formatSold(meta.sold)}</span>
        )}
      </div>
      {quotaTotal > 0 ? (
        <div className="relative flex h-4 w-full shrink-0 items-center overflow-hidden rounded-full bg-[#FFF3C4]">
          <span
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary to-[#ffe566]"
            style={{ width: `${quotaFill}%` }}
          />
          <span className="absolute left-1 z-[1] text-flash">
            <FireIcon />
          </span>
          <p className="relative z-[2] w-full line-clamp-1 text-center font-header text-[12px] font-medium leading-4 text-[#252A31]">
            {quotaSold}/{quotaTotal} Suất
          </p>
        </div>
      ) : null}
      <span className="mt-auto flex h-8 w-full shrink-0 items-center justify-center rounded-lg bg-buy-link-bg px-3 font-header text-[14px] font-medium text-buy-link transition-colors duration-200 group-hover:bg-buy-link group-hover:text-white">
        Mua ngay
      </span>
    </Link>
  )
}
