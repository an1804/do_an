export type BatteryBucket = {
  key: string
  label: string
  min: number
  max: number
}

export function parseBatteryMah(raw: string) {
  const normalized = raw.replace(/[.,](?=\d{3}\b)/g, '')
  const match = normalized.match(/(\d+)\s*mAh/i)
  return match ? Number(match[1]) : 0
}

export function batteryMahFromProduct(product: { specs?: { label: string; value: string }[] | null }) {
  const specs = product.specs || []
  const dedicated = specs.find((item) => item.label.trim().toLowerCase() === 'dung lượng pin')?.value || ''
  const fromDedicated = parseBatteryMah(dedicated)
  if (fromDedicated > 0) return fromDedicated
  const pin = specs.find((item) => item.label.trim().toLowerCase() === 'pin')?.value || ''
  return parseBatteryMah(pin)
}

export function matchesBatteryBuckets(mah: number, keys: string[], buckets: BatteryBucket[]) {
  if (keys.length === 0) return true
  if (mah <= 0) return false
  return buckets.some((bucket) => keys.includes(bucket.key) && mah >= bucket.min && mah <= bucket.max)
}

export function isMahOnlyPin(value: string) {
  return /^\s*[\d.,]+\s*mAh\s*$/i.test(value)
}
