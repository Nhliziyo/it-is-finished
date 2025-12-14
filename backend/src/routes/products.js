const express = require('express')
const Product = require('../models/Product')
const Color = require('../models/Color')
const { verifyJWT, requireAdmin } = require('../middleware/auth')

const router = express.Router()

// GET /products
router.get('/', async (req, res) => {
  try {
    const docs = await Product.find().populate('color').lean()
    const products = docs.map(doc => mapProductToFrontendShape(doc))
    res.json(products)
  } catch (e) {
    console.error(e)
    res.status(500).send('Failed to fetch products')
  }
})

// GET /products/:id
router.get('/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)
    if (Number.isNaN(id)) return res.status(400).send('Invalid id')
    const doc = await Product.findOne({ productId: id }).populate('color').lean()
    if (!doc) return res.status(404).send('Not found')
    res.json(mapProductToFrontendShape(doc))
  } catch (e) {
    console.error(e)
    res.status(500).send('Failed to fetch product')
  }
})

function mapProductToFrontendShape(doc) {
  const color = doc.color
  return {
    id: doc.productId,
    name: doc.name,
    price: Number(((doc.priceCents || 0) / 100).toFixed(2)),
    imgUrl: doc.imageUrl,
    description: doc.description,
    colourId: color?.id || 'unknown',
    colour: color?.hex || '#000000',
    'release-date': doc.releaseDate instanceof Date ? doc.releaseDate.toISOString() : doc.releaseDate,
    type: doc.category,
  }
}

module.exports = router

// ADMIN ROUTES
// Create product
router.post('/', verifyJWT, requireAdmin, async (req, res) => {
  try {
    // Accepts either normalized or UI shape; map to normalized
    const body = req.body || {}
    const productId = Number(body.productId ?? body.id)
    if (!productId) return res.status(400).send('productId required')
    const colorSlug = (body.colourId || body.colorId || '').toString().toLowerCase() || null
    let colorDoc = null
    if (colorSlug) colorDoc = await Color.findOne({ id: colorSlug })
    if (!colorDoc && (body.colour || body.colorHex)) {
      const fallbackId = colorSlug || 'unknown'
      colorDoc = await Color.findOneAndUpdate(
        { id: fallbackId },
        { $setOnInsert: { id: fallbackId, label: body.colourId || 'Unknown', hex: body.colour || body.colorHex } },
        { upsert: true, new: true }
      )
    }
    const normalized = {
      productId,
      slug: (body.slug || body.name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      name: body.name,
      description: body.description || '',
      priceCents: Math.round((Number(body.price) || 0) * 100),
      imageUrl: body.imgUrl || body.imageUrl,
      category: (body.category || body.type || 'other').toLowerCase(),
      color: colorDoc?._id,
      releaseDate: body.releaseDate ? new Date(body.releaseDate) : new Date(),
      sizes: body.sizes || ['XS','S','M','L','XL','XXL'],
      tags: body.tags || [],
    }
    await Product.updateOne({ productId }, { $set: normalized }, { upsert: true })
    const doc = await Product.findOne({ productId }).populate('color').lean()
    res.status(201).json(mapProductToFrontendShape(doc))
  } catch (e) {
    console.error(e)
    res.status(500).send('Failed to create/update product')
  }
})

// Update product
router.put('/:id', verifyJWT, requireAdmin, async (req, res) => {
  try {
    const id = Number(req.params.id)
    const body = req.body || {}
    const updates = {}
    if (body.name) updates.name = body.name
    if (body.description) updates.description = body.description
    if (body.price != null) updates.priceCents = Math.round(Number(body.price) * 100)
    if (body.imgUrl || body.imageUrl) updates.imageUrl = body.imgUrl || body.imageUrl
    if (body.category || body.type) updates.category = (body.category || body.type).toLowerCase()
    if (body.colourId || body.colorId) {
      const colorDoc = await Color.findOne({ id: (body.colourId || body.colorId).toLowerCase() })
      if (colorDoc) updates.color = colorDoc._id
    }
    if (body.releaseDate) updates.releaseDate = new Date(body.releaseDate)
    if (body.sizes) updates.sizes = body.sizes
    const result = await Product.findOneAndUpdate({ productId: id }, { $set: updates }, { new: true }).populate('color').lean()
    if (!result) return res.status(404).send('Not found')
    res.json(mapProductToFrontendShape(result))
  } catch (e) {
    console.error(e)
    res.status(500).send('Failed to update product')
  }
})

// Delete product
router.delete('/:id', verifyJWT, requireAdmin, async (req, res) => {
  try {
    const id = Number(req.params.id)
    const del = await Product.deleteOne({ productId: id })
    if (del.deletedCount === 0) return res.status(404).send('Not found')
    res.json({ ok: true })
  } catch (e) {
    console.error(e)
    res.status(500).send('Failed to delete product')
  }
})
