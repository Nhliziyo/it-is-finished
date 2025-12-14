require('dotenv').config()
const path = require('path')
const fs = require('fs/promises')
const { connect } = require('../src/db')
const Product = require('../src/models/Product')
const Color = require('../src/models/Color')
const Scripture = require('../src/models/Scripture')
const AdminUser = require('../src/models/AdminUser')
const bcrypt = require('bcryptjs')

async function readJSON(p) {
  const raw = await fs.readFile(p, 'utf8')
  return JSON.parse(raw)
}

async function main() {
  await connect()
  const dataDir = path.join(__dirname, '..', '..','frontend','public', 'data')
  const items = await readJSON(path.join(dataDir, 'items.json')).catch(() => [])
  const shop = await readJSON(path.join(dataDir, 'shop.json')).catch(() => ({}))
  const scriptures = await readJSON(path.join(dataDir, 'scripture.json')).catch(() => [])

  // Colors (normalize to { id, label, hex })
  const colourCategory = (shop.filters?.categories || []).find(c => (c.title || '').toLowerCase().includes('colour'))
  const colorOptions = (colourCategory?.options || []).map(c => ({ id: c.id, label: c.label, hex: c.colour }))
  for (const c of colorOptions) {
    await Color.updateOne({ id: c.id }, { $set: c }, { upsert: true })
  }

  // Helper to derive category
  const deriveCategory = (name = '', fallbackType = '') => {
    const lower = name.toLowerCase()
    if (lower.includes('hoodie')) return 'hoodie'
    if (lower.includes('t-shirt') || lower.includes('tshirt') || lower.includes('tee')) return 'tshirt'
    if (fallbackType && ['hoodie', 'tshirt'].includes(fallbackType)) return fallbackType
    return 'other'
  }

  // Products (normalized)
  for (const p of items) {
    const colorSlug = (p.colourId || '').toString().toLowerCase().replace(/\s+/g, '-');
    const colorDoc = await Color.findOne({ id: colorSlug })
    const releaseIso = (() => {
      // Try parse known dd/mm/yyyy, else treat as ISO
      const v = p['release-date']
      if (typeof v === 'string' && v.match(/^\d{2}\/\d{2}\/\d{4}$/)) {
        const [d, m, y] = v.split('/')
        return new Date(Number(y), Number(m) - 1, Number(d)).toISOString()
      }
      const d = new Date(v)
      return isNaN(d.getTime()) ? new Date().toISOString() : d.toISOString()
    })()

    const doc = {
      productId: p.id,
      slug: p.name?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      name: p.name,
      description: p.description,
      priceCents: Math.round((Number(p.price) || 0) * 100),
      imageUrl: p.imgUrl?.startsWith('/') ? p.imgUrl : `/${p.imgUrl || ''}`,
      category: deriveCategory(p.name, (p.type || '').toLowerCase()),
      color: colorDoc?._id,
      releaseDate: releaseIso,
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
      tags: [],
    }

    // Ensure color exists for fallback
    if (!doc.color) {
      // create minimal color if missing
      const fallbackColorId = colorSlug || 'unknown'
      const fallbackColor = await Color.findOneAndUpdate(
        { id: fallbackColorId },
        { $setOnInsert: { id: fallbackColorId, label: p.colourId || 'Unknown', hex: p.colour || '#000000' } },
        { upsert: true, new: true }
      )
      doc.color = fallbackColor._id
    }

    await Product.updateOne({ productId: doc.productId }, { $set: doc }, { upsert: true })
  }

  // Scripture
  for (const s of scriptures) {
    await Scripture.updateOne({ reference: s.reference }, { $set: s }, { upsert: true })
  }

  console.log('Seed complete', {
    colors: colorOptions.length,
    products: items.length,
    scriptures: scriptures.length,
  })
  // Seed admin user if env provided
  const adminEmail = process.env.ADMIN_EMAIL
  const adminPassword = process.env.ADMIN_PASSWORD
  if (adminEmail && adminPassword) {
    const hash = await bcrypt.hash(adminPassword, 10)
    await AdminUser.updateOne({ email: adminEmail }, { $set: { email: adminEmail, passwordHash: hash, role: 'admin' } }, { upsert: true })
    console.log('Admin user ensured:', adminEmail)
  } else {
    console.log('Tip: set ADMIN_EMAIL and ADMIN_PASSWORD in backend/.env to create an admin user')
  }
  process.exit(0)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
