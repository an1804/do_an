export type CartItem = {
  key: string
  productId: string
  slug: string
  name: string
  image: string
  price: number
  storage: string
  color: string
  colorName: string
  qty: number
  category?: string
}

export function cartLineKey(productId: string, storage: string, color: string) {
  return `${productId}|${storage}|${color}`
}

export function formatCartPrice(amount: number) {
  return `${Math.round(amount).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}₫`
}
