import type { AccessorySubtype } from '@/lib/accessory-filters'
import type { Product } from '@/lib/products'
import { groupedDisplaySpecs, type SpecRow } from '@/lib/spec-templates'

export type DisplaySpecRow = SpecRow & {
  link?: boolean
  group: string
}

export type DisplaySpecGroup = {
  title: string
  rows: DisplaySpecRow[]
}

const LINK_LABELS = new Set(['Chip xử lý (CPU)', 'RAM', 'Chip đồ họa (GPU)'])

const PREVIEW_LABELS: Record<string, string[]> = {
  phone: [
    'Hệ điều hành',
    'Chip xử lý (CPU)',
    'Tốc độ CPU',
    'Chip đồ họa (GPU)',
    'RAM',
    'Dung lượng lưu trữ',
    'Màn hình',
    'Camera sau',
    'Dung lượng pin',
    'Pin',
    'Camera trước',
  ],
  laptop: ['Hệ điều hành', 'Chip xử lý (CPU)', 'RAM', 'Ổ cứng', 'Chip đồ họa (GPU)', 'Màn hình', 'Pin', 'Cổng kết nối'],
  tablet: ['Hệ điều hành', 'Chip xử lý (CPU)', 'RAM', 'Dung lượng lưu trữ', 'Màn hình', 'Dung lượng pin', 'Pin', 'Camera sau', 'Kết nối'],
  smartwatch: ['Hệ điều hành', 'Chip xử lý (CPU)', 'Màn hình', 'Pin', 'Kết nối', 'Kháng nước', 'Cảm biến'],
  monitor: ['Kích thước', 'Độ phân giải', 'Tấm nền', 'Tần số quét', 'Cổng kết nối', 'Độ sáng', 'Thời gian phản hồi'],
  accessory: ['Loại phụ kiện', 'Tương thích', 'Kết nối', 'Pin', 'Công suất', 'Cổng', 'Chống ồn', 'Kiểu'],
  tv: ['Kích thước', 'Độ phân giải', 'Tấm nền', 'Tần số quét', 'Hệ điều hành', 'Cổng kết nối', 'Âm thanh'],
}

function displayLabel(label: string) {
  if (label === 'Chip' || label === 'CPU') return 'Chip xử lý (CPU)'
  if (label === 'GPU') return 'Chip đồ họa (GPU)'
  if (label === 'Kháng nước') return 'Kháng nước'
  return label
}

function splitCapacity(value: string) {
  const parts = value.split('/')
  if (parts.length < 2) return null
  const left = parts[0]?.trim()
  const right = parts.slice(1).join('/').trim()
  if (!left || !right) return null
  return { left, right }
}

function groupTitle(title: string, category: string) {
  if (category === 'phone' && (title === 'Camera' || title === 'Màn hình')) return 'Camera & Màn hình'
  if (category === 'laptop' && title === 'Cấu hình') return 'Cấu hình & Bộ nhớ'
  return title
}

export function displaySpecGroups(
  product: Pick<Product, 'category' | 'specs'>,
  storage?: string,
  accessorySubtype?: AccessorySubtype | '' | null,
): DisplaySpecGroup[] {
  const source = groupedDisplaySpecs(product, storage, accessorySubtype)
  const merged = new Map<string, DisplaySpecRow[]>()

  for (const group of source) {
    const title = groupTitle(group.title, product.category)
    const rows = merged.get(title) ?? []
    for (const row of group.rows) {
      if (row.label === 'RAM / ROM' || row.label === 'RAM / SSD') {
        const split = splitCapacity(row.value)
        if (split) {
          rows.push({ label: 'RAM', value: split.left, link: true, group: title })
          rows.push({
            label: row.label === 'RAM / SSD' ? 'Ổ cứng' : 'Dung lượng lưu trữ',
            value: split.right,
            group: title,
          })
          continue
        }
      }
      const label = displayLabel(row.label)
      rows.push({
        label,
        value: row.value,
        link: LINK_LABELS.has(label),
        group: title,
      })
    }
    merged.set(title, rows)
  }

  return [...merged.entries()]
    .map(([title, rows]) => ({ title, rows }))
    .filter((group) => group.rows.length > 0 && group.title !== 'Thông tin chung')
}

export function previewSpecs(groups: DisplaySpecGroup[], category: string): DisplaySpecRow[] {
  const flat = groups.flatMap((group) => group.rows)
  const preferred = PREVIEW_LABELS[category] || []
  const picked: DisplaySpecRow[] = []
  const used = new Set<string>()

  for (const label of preferred) {
    const row = flat.find((item) => item.label === label)
    if (!row || used.has(row.label)) continue
    picked.push(row)
    used.add(row.label)
  }

  for (const row of flat) {
    if (picked.length >= 6) break
    if (used.has(row.label)) continue
    if (row.label === 'Thương hiệu' || row.label === 'Mã model' || row.label === 'Series') continue
    picked.push(row)
    used.add(row.label)
  }

  return picked.slice(0, 6)
}
