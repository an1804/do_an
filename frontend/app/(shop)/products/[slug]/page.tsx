import { notFound } from 'next/navigation'
import PausedNotice from '@/components/product/PausedNotice'
import ProductPurchaseForm from '@/components/product/ProductPurchaseForm'
import ShopShell from '@/components/site/ShopShell'
import { fetchProductBySlug, fetchProducts } from '@/lib/catalog'

export const dynamic = 'force-dynamic'

type ProductDetailPageProps = {
  params: Promise<{ slug: string }>
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { slug } = await params
  const product = await fetchProductBySlug(slug)
  if (!product) notFound()
  const related = (await fetchProducts({ category: product.category }))
    .filter((item) => item.slug !== product.slug)
    .slice(0, 4)

  return (
    <ShopShell activeCategory={product.category}>
      <main className="relative mx-auto min-h-screen w-full max-w-[1200px] py-5 text-[14px]">
        {product.category === 'tv' ? (
          <PausedNotice title={product.name} />
        ) : (
          <ProductPurchaseForm product={product} related={related} />
        )}
      </main>
    </ShopShell>
  )
}
