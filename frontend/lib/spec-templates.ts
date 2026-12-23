import type { AccessorySubtype } from '@/lib/accessory-filters'
import { isMahOnlyPin } from '@/lib/battery-capacity'
import type { Product } from '@/lib/products'

export type SpecRow = { label: string; value: string }

export type SpecField = {
  label: string
  aliases?: string[]
  placeholder?: string
  managed?: boolean
}

export type SpecGroup = {
  title: string
  fields: SpecField[]
}

const PHONE_GROUPS: SpecGroup[] = [
  {
    title: 'Cấu hình & Bộ nhớ',
    fields: [
      { label: 'Hệ điều hành', placeholder: 'iOS 18 / Android 15' },
      { label: 'Chip', aliases: ['CPU'], placeholder: 'A18 Pro' },
      { label: 'Tốc độ CPU', placeholder: '3.2 GHz' },
      { label: 'GPU', aliases: ['Chip đồ họa'], placeholder: 'Xclipse 940' },
      { label: 'RAM / ROM', managed: true },
    ],
  },
  {
    title: 'Camera',
    fields: [
      { label: 'Camera sau', aliases: ['Camera'], placeholder: '48MP + 12MP' },
      { label: 'Camera trước', placeholder: '12MP' },
    ],
  },
  {
    title: 'Màn hình',
    fields: [{ label: 'Màn hình', managed: true, placeholder: '6.3 inch Super Retina XDR 120Hz' }],
  },
  {
    title: 'Pin & Sạc',
    fields: [
      { label: 'Dung lượng pin', placeholder: '5000 mAh' },
      { label: 'Pin', placeholder: 'Xem video tới 27 giờ' },
      { label: 'Sạc', placeholder: 'USB-C, sạc nhanh 45W' },
      { label: 'Nhóm sạc', managed: true },
    ],
  },
  {
    title: 'Kết nối',
    fields: [
      { label: 'SIM', placeholder: 'nano-SIM + eSIM, 5G' },
      { label: 'Cổng kết nối', aliases: ['Cổng'], placeholder: 'USB-C' },
    ],
  },
  {
    title: 'Thiết kế',
    fields: [
      { label: 'Kháng nước, bụi', aliases: ['Kháng nước'], placeholder: 'IP68' },
      { label: 'Kích thước, khối lượng', aliases: ['Kích thước', 'Khối lượng'], placeholder: '149.6 x 71.5 x 8.25 mm, 199 g' },
    ],
  },
  {
    title: 'Thông tin chung',
    fields: [
      { label: 'Thương hiệu', managed: true },
      { label: 'Loại sản phẩm', managed: true },
      { label: 'Series', managed: true },
      { label: 'Mã model', placeholder: 'iphone-16-pro' },
    ],
  },
]

const FEATURE_PHONE_GROUPS: SpecGroup[] = [
  {
    title: 'Cấu hình & Bộ nhớ',
    fields: [
      { label: 'Hệ điều hành', placeholder: 'S30+ / Series 30' },
      { label: 'RAM / ROM', managed: true },
      { label: 'Khe thẻ nhớ', placeholder: 'microSD tới 32 GB' },
    ],
  },
  {
    title: 'Màn hình',
    fields: [{ label: 'Màn hình', managed: true, placeholder: '2.4 inch QQVGA' }],
  },
  {
    title: 'Camera',
    fields: [{ label: 'Camera sau', aliases: ['Camera'], placeholder: '0.3 MP / Không' }],
  },
  {
    title: 'Pin & Sạc',
    fields: [
      { label: 'Dung lượng pin', placeholder: '1020 mAh' },
      { label: 'Pin', placeholder: 'Chờ tới 20 ngày, đàm thoại tới 12 giờ' },
      { label: 'Sạc', placeholder: 'micro-USB' },
    ],
  },
  {
    title: 'Kết nối',
    fields: [
      { label: 'SIM', placeholder: '2 SIM' },
      { label: 'Mạng', placeholder: '2G / 4G' },
      { label: 'Cổng kết nối', aliases: ['Cổng'], placeholder: 'micro-USB, jack 3.5 mm' },
    ],
  },
  {
    title: 'Tiện ích',
    fields: [
      { label: 'Đèn pin', placeholder: 'Có' },
      { label: 'Radio FM', aliases: ['Radio'], placeholder: 'Có, không cần tai nghe' },
    ],
  },
  {
    title: 'Thiết kế',
    fields: [
      { label: 'Kích thước, khối lượng', aliases: ['Kích thước', 'Khối lượng'], placeholder: '119.6 x 49.4 x 14.4 mm, 80 g' },
    ],
  },
  {
    title: 'Thông tin chung',
    fields: [
      { label: 'Thương hiệu', managed: true },
      { label: 'Loại sản phẩm', managed: true },
      { label: 'Series', managed: true },
      { label: 'Mã model', placeholder: 'nokia-105-4g' },
    ],
  },
]

function featurePhoneType(phoneType?: string | null) {
  return String(phoneType || '').trim().toLowerCase() === 'feature'
}

export function phoneTypeFromSpecs(specs?: { label: string; value: string }[] | null) {
  const raw = specs?.find((item) => item.label.trim().toLowerCase() === 'loại sản phẩm')?.value || ''
  const folded = raw.normalize('NFD').replace(/\p{M}+/gu, '').toLowerCase()
  if (folded.includes('pho thong') || folded.includes('feature')) return 'feature'
  if (folded.includes('gap') || folded.includes('fold')) return 'fold'
  return ''
}

const LAPTOP_GROUPS: SpecGroup[] = [
  {
    title: 'Cấu hình',
    fields: [
      { label: 'Hệ điều hành', placeholder: 'Windows 11 / macOS' },
      { label: 'CPU', aliases: ['Chip'], managed: true, placeholder: 'Intel Core i5 / Apple M3' },
      { label: 'RAM / SSD', managed: true },
      { label: 'GPU', managed: true },
    ],
  },
  {
    title: 'Màn hình',
    fields: [{ label: 'Màn hình', managed: true, placeholder: '15.6 inch OLED 120Hz' }],
  },
  {
    title: 'Kết nối & Pin',
    fields: [
      { label: 'Cổng kết nối', aliases: ['Cổng'], placeholder: 'USB-C, HDMI, jack 3.5mm' },
      { label: 'Pin', placeholder: 'Khoảng 8-12 giờ' },
      { label: 'Webcam', placeholder: 'Full HD' },
    ],
  },
  {
    title: 'Thiết kế',
    fields: [{ label: 'Khối lượng', placeholder: '1.4 kg' }],
  },
  {
    title: 'Thông tin chung',
    fields: [
      { label: 'Thương hiệu', managed: true },
      { label: 'Loại sản phẩm', managed: true },
      { label: 'Mã model', placeholder: 'asus-vivobook-15' },
    ],
  },
]

const TABLET_GROUPS: SpecGroup[] = [
  {
    title: 'Cấu hình & Bộ nhớ',
    fields: [
      { label: 'Hệ điều hành', placeholder: 'iPadOS 18 / Android 15' },
      { label: 'Chip', aliases: ['CPU'], placeholder: 'Apple M2' },
      { label: 'RAM / ROM', managed: true },
    ],
  },
  {
    title: 'Màn hình & Camera',
    fields: [
      { label: 'Màn hình', managed: true, placeholder: '11 inch Liquid Retina' },
      { label: 'Camera sau', aliases: ['Camera'], placeholder: '12MP' },
      { label: 'Camera trước', placeholder: '12MP' },
    ],
  },
  {
    title: 'Pin & Kết nối',
    fields: [
      { label: 'Dung lượng pin', placeholder: '8000 mAh' },
      { label: 'Pin', placeholder: 'Khoảng 10 giờ' },
      { label: 'Kết nối', managed: true, placeholder: 'WiFi, USB-C' },
    ],
  },
  {
    title: 'Thiết kế',
    fields: [{ label: 'Khối lượng', placeholder: '462 g' }],
  },
  {
    title: 'Thông tin chung',
    fields: [
      { label: 'Thương hiệu', managed: true },
      { label: 'Loại sản phẩm', managed: true },
      { label: 'Mã model', placeholder: 'ipad-air-m2-11' },
    ],
  },
]

const SMARTWATCH_GROUPS: SpecGroup[] = [
  {
    title: 'Cấu hình',
    fields: [
      { label: 'Hệ điều hành', placeholder: 'watchOS 11' },
      { label: 'Chip', placeholder: 'S10' },
      { label: 'Màn hình', placeholder: '46mm Retina LTPO3' },
    ],
  },
  {
    title: 'Sức khỏe & Tiện ích',
    fields: [
      { label: 'Loại sản phẩm', managed: true },
      { label: 'Kích thước mặt', managed: true },
      { label: 'Hình dáng mặt', managed: true },
      { label: 'Môn thể thao', managed: true },
      { label: 'Tiện ích', managed: true },
      { label: 'Theo dõi sức khoẻ', managed: true },
      { label: 'Cảm biến', placeholder: 'Nhịp tim, SpO2, nhiệt độ' },
    ],
  },
  {
    title: 'Pin & Kết nối',
    fields: [
      { label: 'Thời lượng pin', managed: true },
      { label: 'Pin', placeholder: 'Đến 18 giờ' },
      { label: 'Kết nối', placeholder: 'GPS, Bluetooth' },
      { label: 'Kháng nước', managed: true },
      { label: 'Tương thích', placeholder: 'iPhone' },
    ],
  },
  {
    title: 'Thông tin chung',
    fields: [
      { label: 'Thương hiệu', managed: true },
      { label: 'Mã model', placeholder: 'apple-watch-series-10' },
    ],
  },
]

const MONITOR_GROUPS: SpecGroup[] = [
  {
    title: 'Màn hình',
    fields: [
      { label: 'Kích thước', managed: true },
      { label: 'Độ phân giải', managed: true, placeholder: '2K / 2560x1440' },
      { label: 'Tấm nền', managed: true },
      { label: 'Tần số quét', managed: true },
      { label: 'Thời gian phản hồi', placeholder: '1ms' },
      { label: 'Độ sáng', placeholder: '350 nits' },
    ],
  },
  {
    title: 'Kết nối & Tiện ích',
    fields: [
      { label: 'Cổng kết nối', aliases: ['Cổng'], placeholder: 'HDMI, DisplayPort' },
      { label: 'Chân đế', placeholder: 'Nghiêng, xoay, nâng hạ' },
      { label: 'Loa', placeholder: '2 x 2W' },
    ],
  },
  {
    title: 'Thông tin chung',
    fields: [
      { label: 'Thương hiệu', managed: true },
      { label: 'Loại sản phẩm', managed: true },
    ],
  },
]

const TV_GROUPS: SpecGroup[] = [
  {
    title: 'Màn hình',
    fields: [
      { label: 'Kích thước', placeholder: '55 inch' },
      { label: 'Độ phân giải', placeholder: '4K UHD' },
      { label: 'Tấm nền', placeholder: 'LED' },
      { label: 'Tần số quét', placeholder: '60 Hz' },
    ],
  },
  {
    title: 'Hệ thống',
    fields: [
      { label: 'Hệ điều hành', placeholder: 'Tizen' },
      { label: 'Âm thanh', placeholder: '20W' },
      { label: 'Cổng kết nối', aliases: ['Cổng'], placeholder: 'HDMI, USB, WiFi' },
    ],
  },
  {
    title: 'Thông tin chung',
    fields: [{ label: 'Thương hiệu', managed: true }],
  },
]

const ACCESSORY_COMMON: SpecField[] = [
  { label: 'Thương hiệu', managed: true },
  { label: 'Nhóm phụ kiện', managed: true },
  { label: 'Loại phụ kiện', managed: true },
  { label: 'Tương thích', placeholder: 'iPhone 16 Pro, iPad' },
]

const ACCESSORY_BY_SUBTYPE: Record<AccessorySubtype, SpecField[]> = {
  earphone: [
    { label: 'Kiểu', placeholder: 'In-ear / Over-ear' },
    { label: 'Kết nối', placeholder: 'Bluetooth 5.4' },
    { label: 'Chống ồn', placeholder: 'ANC' },
    { label: 'Pin', placeholder: 'Đến 6 giờ' },
    { label: 'Cổng', placeholder: 'USB-C' },
    { label: 'Chuẩn kháng', placeholder: 'IP57' },
  ],
  charger: [
    { label: 'Công suất', placeholder: '45W' },
    { label: 'Cổng', placeholder: 'USB-C' },
    { label: 'Chuẩn', placeholder: 'PD 3.0' },
  ],
  cable: [
    { label: 'Chiều dài', placeholder: '1m' },
    { label: 'Chuẩn', placeholder: 'USB-C to USB-C' },
    { label: 'Công suất', placeholder: '60W' },
  ],
  powerbank: [
    { label: 'Dung lượng', placeholder: '20000mAh' },
    { label: 'Công suất', placeholder: '45W' },
    { label: 'Cổng', placeholder: 'USB-C + USB-A' },
  ],
  bag: [
    { label: 'Kích thước', placeholder: '15 inch' },
    { label: 'Chất liệu', placeholder: 'Polyester chống nước' },
    { label: 'Ngăn', placeholder: 'Laptop + phụ kiện' },
  ],
  mouse: [
    { label: 'Kết nối', placeholder: 'Bluetooth / USB receiver' },
    { label: 'Cảm biến', placeholder: '8000 DPI' },
    { label: 'Pin', placeholder: 'Sạc USB-C' },
    { label: 'Hệ điều hành', placeholder: 'Windows, macOS' },
  ],
  keyboard: [
    { label: 'Kết nối', placeholder: 'Bluetooth' },
    { label: 'Pin', placeholder: 'Đến 2 năm' },
    { label: 'Hệ điều hành', placeholder: 'Windows, macOS, iPad' },
  ],
  usb: [
    { label: 'Dung lượng', placeholder: '64GB' },
    { label: 'Chuẩn', placeholder: 'USB 3.2' },
    { label: 'Tốc độ', placeholder: 'Đọc đến 150MB/s' },
  ],
}

const ACCESSORY_CASE_FIELDS: SpecField[] = [
  { label: 'Chất liệu', placeholder: 'Silicon' },
  { label: 'Màu', placeholder: 'Đen' },
  { label: 'Bảo vệ', placeholder: 'Gờ camera, cạnh viền' },
]

function accessoryGroups(subtype?: AccessorySubtype | '' | null): SpecGroup[] {
  const extras =
    subtype && ACCESSORY_BY_SUBTYPE[subtype]
      ? ACCESSORY_BY_SUBTYPE[subtype]
      : [
          ...ACCESSORY_BY_SUBTYPE.earphone,
          ...ACCESSORY_BY_SUBTYPE.charger,
          ...ACCESSORY_CASE_FIELDS,
        ]
  const unique = new Map<string, SpecField>()
  const caseFields = subtype ? [] : ACCESSORY_CASE_FIELDS
  for (const field of [...ACCESSORY_COMMON, ...extras, ...caseFields]) {
    unique.set(field.label.toLowerCase(), field)
  }
  return [
    {
      title: 'Thông số phụ kiện',
      fields: [...unique.values()],
    },
  ]
}

export function specGroupsFor(
  category: string,
  accessorySubtype?: AccessorySubtype | '' | null,
  phoneType?: string | null,
): SpecGroup[] {
  if (category === 'phone') return featurePhoneType(phoneType) ? FEATURE_PHONE_GROUPS : PHONE_GROUPS
  if (category === 'laptop') return LAPTOP_GROUPS
  if (category === 'tablet') return TABLET_GROUPS
  if (category === 'smartwatch') return SMARTWATCH_GROUPS
  if (category === 'monitor') return MONITOR_GROUPS
  if (category === 'tv') return TV_GROUPS
  if (category === 'accessory') return accessoryGroups(accessorySubtype)
  return []
}

export function templateFields(
  category: string,
  accessorySubtype?: AccessorySubtype | '' | null,
  phoneType?: string | null,
) {
  return specGroupsFor(category, accessorySubtype, phoneType).flatMap((group) => group.fields)
}

function normalizeLabel(label: string) {
  return label.trim().toLowerCase()
}

function fieldMatches(field: SpecField, label: string) {
  const current = normalizeLabel(label)
  if (normalizeLabel(field.label) === current) return true
  return (field.aliases || []).some((alias) => normalizeLabel(alias) === current)
}

export function canonicalSpecLabel(
  category: string,
  label: string,
  accessorySubtype?: AccessorySubtype | '' | null,
  phoneType?: string | null,
) {
  const field = templateFields(category, accessorySubtype, phoneType).find((item) => fieldMatches(item, label))
  return field?.label || label.trim()
}

function specMap(
  specs: SpecRow[],
  category: string,
  accessorySubtype?: AccessorySubtype | '' | null,
  phoneType?: string | null,
) {
  const map = new Map<string, string>()
  for (const row of specs) {
    const label = canonicalSpecLabel(category, row.label, accessorySubtype, phoneType)
    const value = row.value.trim()
    if (!label || !value) continue
    if (!map.has(normalizeLabel(label))) map.set(normalizeLabel(label), value)
  }
  return map
}

export function splitSpecsForAdmin(
  category: string,
  specs: SpecRow[] | null | undefined,
  accessorySubtype?: AccessorySubtype | '' | null,
  phoneType?: string | null,
) {
  const fields = templateFields(category, accessorySubtype, phoneType || phoneTypeFromSpecs(specs))
  const known = new Set(fields.map((field) => normalizeLabel(field.label)))
  const values: Record<string, string> = {}
  const extras: SpecRow[] = []
  for (const row of specs || []) {
    const label = canonicalSpecLabel(category, row.label, accessorySubtype, phoneType || phoneTypeFromSpecs(specs))
    const value = row.value.trim()
    if (!label || !value) continue
    if (known.has(normalizeLabel(label))) {
      if (!values[label]) values[label] = value
      continue
    }
    extras.push({ label: row.label.trim(), value })
  }
  return { values, extras }
}

const ADMIN_HIDDEN_LABELS = new Set([
  'thương hiệu',
  'loại sản phẩm',
  'series',
  'ram / rom',
  'ram / ssd',
  'nhóm phụ kiện',
  'loại phụ kiện',
  'môn thể thao',
  'tiện ích',
  'theo dõi sức khoẻ',
  'kích thước mặt',
  'hình dáng mặt',
  'thời lượng pin',
  'nhóm sạc',
])

export function adminTemplateFields(
  category: string,
  accessorySubtype?: AccessorySubtype | '' | null,
  phoneType?: string | null,
) {
  return templateFields(category, accessorySubtype, phoneType).filter(
    (field) => !ADMIN_HIDDEN_LABELS.has(field.label.trim().toLowerCase()),
  )
}

export function mergeAdminSpecs(options: {
  category: string
  accessorySubtype?: AccessorySubtype | '' | null
  phoneType?: string | null
  templateValues: Record<string, string>
  extras: SpecRow[]
  managedSpecs: SpecRow[]
}) {
  const { category, accessorySubtype, phoneType, templateValues, extras, managedSpecs } = options
  const overlay = new Map<string, string>()
  for (const [label, value] of Object.entries(templateValues)) {
    const trimmed = value.trim()
    if (trimmed) overlay.set(normalizeLabel(label), trimmed)
  }

  const merged: SpecRow[] = []
  const seen = new Set<string>()
  const push = (label: string, value: string, preferValue = false) => {
    const key = normalizeLabel(label)
    const nextValue = preferValue ? value.trim() : overlay.get(key) || value.trim()
    if (!label.trim() || !nextValue || seen.has(key)) return
    seen.add(key)
    merged.push({ label: canonicalSpecLabel(category, label, accessorySubtype, phoneType), value: nextValue })
  }

  for (const row of managedSpecs) push(row.label, row.value, true)
  for (const field of templateFields(category, accessorySubtype, phoneType)) {
    const value = overlay.get(normalizeLabel(field.label))
    if (value) push(field.label, value)
  }
  for (const row of extras) {
    const label = row.label.trim()
    const value = row.value.trim()
    if (!label || !value) continue
    push(canonicalSpecLabel(category, label, accessorySubtype, phoneType), value)
  }
  return sortSpecs(category, merged, accessorySubtype, phoneType)
}

export function sortSpecs(
  category: string,
  specs: SpecRow[],
  accessorySubtype?: AccessorySubtype | '' | null,
  phoneType?: string | null,
) {
  const order = templateFields(category, accessorySubtype, phoneType).map((field) => normalizeLabel(field.label))
  return [...specs].sort((left, right) => {
    const a = order.indexOf(normalizeLabel(left.label))
    const b = order.indexOf(normalizeLabel(right.label))
    if (a === -1 && b === -1) return left.label.localeCompare(right.label, 'vi')
    if (a === -1) return 1
    if (b === -1) return -1
    return a - b
  })
}

function compactStorage(storage: string) {
  return storage.replace(/\s+/g, '')
}

export function specValueForStorage(label: string, value: string, storage?: string) {
  if (!storage) return value
  if (label !== 'RAM / ROM' && label !== 'RAM / SSD') return value
  const ram = value.split('/')[0]?.trim()
  if (!ram) return value
  return `${ram} / ${compactStorage(storage)}`
}

const HIDDEN_PDP_LABELS = new Set(['loại sản phẩm', 'series', 'nhóm phụ kiện', 'nhóm sạc'])

export function groupedDisplaySpecs(
  product: Pick<Product, 'category' | 'specs'>,
  storage?: string,
  accessorySubtype?: AccessorySubtype | '' | null,
) {
  const phoneType = product.category === 'phone' ? phoneTypeFromSpecs(product.specs) : ''
  const map = specMap(product.specs || [], product.category, accessorySubtype, phoneType)
  const used = new Set<string>()
  const groups = specGroupsFor(product.category, accessorySubtype, phoneType)
    .map((group) => {
      const rows = group.fields
        .map((field) => {
          const key = normalizeLabel(field.label)
          const raw = map.get(key)
          if (!raw || HIDDEN_PDP_LABELS.has(key)) return null
          if (key === 'pin' && isMahOnlyPin(raw) && map.get('dung lượng pin')) {
            used.add(key)
            return null
          }
          used.add(key)
          return { label: field.label, value: specValueForStorage(field.label, raw, storage) }
        })
        .filter((row): row is SpecRow => Boolean(row))
      return { title: group.title, rows }
    })
    .filter((group) => group.rows.length > 0)

  const leftovers = (product.specs || [])
    .map((row) => ({
      label: canonicalSpecLabel(product.category, row.label, accessorySubtype, phoneType),
      value: specValueForStorage(row.label, row.value, storage),
    }))
    .filter((row) => {
      const key = normalizeLabel(row.label)
      if (!row.label || !row.value || used.has(key) || HIDDEN_PDP_LABELS.has(key)) return false
      used.add(key)
      return true
    })

  if (leftovers.length > 0) groups.push({ title: 'Thông số khác', rows: leftovers })
  return groups
}

const HIGHLIGHT_LABELS: Record<string, string[]> = {
  phone: ['Chip', 'RAM / ROM', 'Màn hình', 'Camera sau', 'Dung lượng pin', 'Pin', 'Sạc'],
  laptop: ['CPU', 'RAM / SSD', 'Màn hình', 'GPU', 'Hệ điều hành'],
  tablet: ['Chip', 'RAM / ROM', 'Màn hình', 'Kết nối', 'Dung lượng pin', 'Pin'],
  smartwatch: ['Màn hình', 'Pin', 'Kết nối', 'Kháng nước', 'Theo dõi sức khoẻ'],
  monitor: ['Kích thước', 'Độ phân giải', 'Tấm nền', 'Tần số quét', 'Cổng kết nối'],
  accessory: ['Loại phụ kiện', 'Tương thích', 'Kết nối', 'Pin', 'Công suất'],
  tv: ['Kích thước', 'Độ phân giải', 'Hệ điều hành', 'Cổng kết nối'],
}

export function productHighlights(
  product: Pick<Product, 'category' | 'shortDescription' | 'specs'>,
  storage?: string,
) {
  const map = specMap(product.specs || [], product.category)
  const labels = HIGHLIGHT_LABELS[product.category] || []
  const rows = labels
    .map((label) => {
      const value = map.get(normalizeLabel(label))
      if (!value) return ''
      if (label === 'Pin' && isMahOnlyPin(value) && map.get('dung lượng pin')) return ''
      return `${label}: ${specValueForStorage(label, value, storage)}`
    })
    .filter(Boolean)
  return [product.shortDescription, ...rows].filter(Boolean)
}

export function isCapacitySpec(label: string) {
  return label === 'RAM / ROM' || label === 'RAM / SSD'
}
