const BASE = process.env.API_URL || 'http://localhost:8081'

async function login(email, password) {
  const res = await fetch(`${BASE}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })
  const setCookie = res.headers.getSetCookie?.() || []
  const cookie = setCookie.map((c) => c.split(';')[0]).join('; ')
  const body = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(`login ${email}: ${res.status} ${JSON.stringify(body)}`)
  return { cookie, role: body.role }
}

async function getJson(path, cookie) {
  const res = await fetch(`${BASE}${path}`, {
    headers: cookie ? { Cookie: cookie } : {},
  })
  if (!res.ok) throw new Error(`${path}: ${res.status}`)
  return res.json()
}

function byCategory(rows, key = 'category') {
  const map = {}
  for (const row of rows) {
    const cat = String(row[key] || row.categorySlug || 'unknown')
    map[cat] = (map[cat] || 0) + 1
  }
  return map
}

function statusBreakdown(rows) {
  const map = {}
  for (const row of rows) {
    const st = String(row.status || 'UNKNOWN')
    map[st] = (map[st] || 0) + 1
  }
  return map
}

const publicProducts = await getJson('/api/products')
const adminLogin = await login('admin@techstore.local', 'Admin@123')
const sellerLogin = await login('seller@techstore.local', 'Seller@123')
const adminProducts = await getJson('/api/admin/products', adminLogin.cookie)
const sellerProducts = await getJson('/api/seller/products', sellerLogin.cookie)
const adminInventory = await getJson('/api/admin/inventory', adminLogin.cookie)
const sellerInventory = await getJson('/api/seller/inventory', sellerLogin.cookie)

const publicIds = new Set(publicProducts.map((p) => String(p.id)))
const adminActive = adminProducts.filter((p) => String(p.status).toUpperCase() === 'ACTIVE')
const adminHidden = adminProducts.filter((p) => String(p.status).toUpperCase() !== 'ACTIVE')
const missingOnPublic = adminActive.filter((p) => !publicIds.has(String(p.id)))
const invProductIds = new Set(adminInventory.map((i) => String(i.productId || i.product?.id || '')))
const invActiveProductsMissingPublic = adminActive.filter((p) => {
  const hasInv = adminInventory.some((i) => String(i.productId) === String(p.id))
  return hasInv && !publicIds.has(String(p.id))
})

console.log(JSON.stringify({
  public: { total: publicProducts.length, byCategory: byCategory(publicProducts) },
  adminProducts: {
    total: adminProducts.length,
    status: statusBreakdown(adminProducts),
    byCategory: byCategory(adminProducts),
  },
  sellerProducts: {
    total: sellerProducts.length,
    status: statusBreakdown(sellerProducts),
    byCategory: byCategory(sellerProducts),
  },
  adminInventory: {
    variants: adminInventory.length,
    uniqueProducts: new Set(adminInventory.map((i) => String(i.productId))).size,
    byCategory: byCategory(adminInventory),
  },
  sellerInventory: {
    variants: sellerInventory.length,
    uniqueProducts: new Set(sellerInventory.map((i) => String(i.productId))).size,
  },
  gaps: {
    adminActiveMissingOnPublic: missingOnPublic.map((p) => ({ id: p.id, slug: p.slug, name: p.name, category: p.category, status: p.status })),
    adminActiveWithInventoryMissingPublic: invActiveProductsMissingPublic.map((p) => ({ id: p.id, slug: p.slug, name: p.name })),
    adminHidden: adminHidden.map((p) => ({ id: p.id, slug: p.slug, name: p.name, category: p.category })),
  },
}, null, 2))
