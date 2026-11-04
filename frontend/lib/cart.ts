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
}

export function cartLineKey(productId: string, storage: string, color: string) {
  return `${productId}|${storage}|${color}`
}

export function formatCartPrice(amount: number) {
  return `${Math.round(amount).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}₫`
}

export const CART_GIFTS = [
  'Phiếu mua hàng Apple Watch trị giá 1.000.000đ',
  'Phiếu mua hàng MacBook Air, MacBook Pro trị giá 1.000.000đ',
  'Phiếu mua hàng Apple Watch SE trị giá 500.000đ',
  'Phiếu mua hàng phụ kiện trị giá 500.000đ',
  'Tặng gói bảo hiểm rơi vỡ màn hình 6 tháng',
  'Phiếu mua hàng tai nghe trị giá 200.000đ',
]

export const CART_PROMOS = [
  'Giảm ngay 700.000₫ (đã giảm vào giá sản phẩm)',
  'Phiếu mua hàng smartphone, tablet, phụ kiện trị giá 900.000đ',
]
