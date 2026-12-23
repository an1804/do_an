import DualPromoBanner, { ACCESSORY_DUAL_BANNERS, LAPTOP_DUAL_BANNERS, MONITOR_DUAL_BANNERS, PHONE_DUAL_BANNERS, SMARTWATCH_DUAL_BANNERS, TABLET_DUAL_BANNERS } from '@/components/home/DualPromoBanner'
import AccessoryCatalog from '@/components/product/AccessoryCatalog'
import LaptopCatalog from '@/components/product/LaptopCatalog'
import MonitorCatalog from '@/components/product/MonitorCatalog'
import PausedNotice from '@/components/product/PausedNotice'
import PhoneCatalog from '@/components/product/PhoneCatalog'
import ProductGrid from '@/components/product/ProductGrid'
import ScrollToCategoryTop, { CATEGORY_TOP_ID } from '@/components/product/ScrollToCategoryTop'
import SmartwatchCatalog from '@/components/product/SmartwatchCatalog'
import TabletCatalog from '@/components/product/TabletCatalog'
import ShopShell from '@/components/site/ShopShell'
import { fetchProducts } from '@/lib/catalog'
import { CATEGORIES, filterProducts, sortProducts } from '@/lib/products'

export const dynamic = 'force-dynamic'

type ProductsPageProps = {
  searchParams: Promise<{
    q?: string
    category?: string
    brand?: string
    sort?: string
    type?: string
    size?: string
    sub?: string
  }>
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams
  const query = params.q?.trim() ?? ''
  const category = params.category?.trim() ?? ''
  const brand = params.brand?.trim() ?? ''
  const sort = params.sort?.trim() ?? ''
  const type = params.type?.trim() ?? ''
  const size = params.size?.trim() ?? ''
  const sub = params.sub?.trim() ?? ''
  const catalog =
    category === 'phone' ||
    category === 'laptop' ||
    category === 'tablet' ||
    category === 'monitor' ||
    category === 'accessory'
  const isSmartwatch = category === 'smartwatch'
  const loaded = await fetchProducts({ category: category || undefined, q: query || undefined })
  const filtered = catalog || isSmartwatch ? loaded : filterProducts(loaded, undefined, undefined, brand)
  const products = sortProducts(filtered, sort)
  const categoryName = CATEGORIES.find((item) => item.slug === category)?.label

  return (
    <ShopShell activeCategory={category || 'all'}>
      <main className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col pb-5 pt-3">
        <ScrollToCategoryTop categoryKey={category || 'all'} />
        <DualPromoBanner
          banners={
            isSmartwatch
              ? SMARTWATCH_DUAL_BANNERS
              : category === 'tablet'
                ? TABLET_DUAL_BANNERS
                : category === 'monitor'
                  ? MONITOR_DUAL_BANNERS
                  : category === 'accessory'
                    ? ACCESSORY_DUAL_BANNERS
                    : category === 'laptop'
                      ? LAPTOP_DUAL_BANNERS
                      : category === 'phone'
                        ? PHONE_DUAL_BANNERS
                        : undefined
          }
        />
        <div id={CATEGORY_TOP_ID} className="scroll-mt-28 sm:scroll-mt-32">
          {category === 'tv' ? (
            <PausedNotice title="TV" />
          ) : isSmartwatch ? (
            <div className="mt-5 w-full">
              <SmartwatchCatalog products={filtered} brand={brand} series={type} sort={sort} />
            </div>
          ) : catalog ? (
            <div className="mt-5 w-full rounded-lg bg-white px-4 pb-4 pt-3">
              {category === 'phone' ? (
                <PhoneCatalog products={filtered} brand={brand} series={type} sort={sort} />
              ) : category === 'laptop' ? (
                <LaptopCatalog products={filtered} brand={brand} type={type} sort={sort} />
              ) : category === 'tablet' ? (
                <TabletCatalog products={filtered} brand={brand} sort={sort} />
              ) : category === 'accessory' ? (
                <AccessoryCatalog products={filtered} type={type} sub={sub} brand={brand} sort={sort} />
              ) : (
                <MonitorCatalog products={filtered} brand={brand} type={type} size={size} sort={sort} />
              )}
            </div>
          ) : (
            <>
              <div className="py-5">
                <h1 className="w-fit font-header text-[24px] font-bold leading-9 text-[#252A31]">
                  {categoryName || (query ? `Kết quả cho “${query}”` : 'Sản phẩm')}
                </h1>
                <p className="mt-1 font-header text-[14px] text-on-surface-variant">
                  {products.length} sản phẩm
                  {query ? ` · từ khóa “${query}”` : ''}
                </p>
              </div>
              <ProductGrid products={products} />
            </>
          )}
        </div>
      </main>
    </ShopShell>
  )
}
