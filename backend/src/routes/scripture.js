const express = require('express')
const Scripture = require('../models/Scripture')
const { verifyJWT, requireAdmin } = require('../middleware/auth')

const router = express.Router()

router.get('/', async (_req, res) => {
  try {
    const verses = await Scripture.find().lean()
    res.json(verses)
  } catch (e) {
    res.status(500).send('Failed to fetch scripture')
  }
})

module.exports = router

// Admin: batch upsert scriptures
router.post('/batch', verifyJWT, requireAdmin, async (req, res) => {
  try {
    const arr = Array.isArray(req.body) ? req.body : []
    let count = 0
    for (const s of arr) {
      if (!s.reference) continue
      await Scripture.updateOne({ reference: s.reference }, { $set: s }, { upsert: true })
      count++
    }
    res.json({ ok: true, upserted: count })
  } catch (e) {
    console.error(e)
    res.status(500).send('Batch upsert failed')
  }
})

// Admin: batch delete by references
router.delete('/batch', verifyJWT, requireAdmin, async (req, res) => {
  try {
    const refs = Array.isArray(req.body?.references) ? req.body.references : []
    const result = await Scripture.deleteMany({ reference: { $in: refs } })
    res.json({ ok: true, deleted: result.deletedCount })
  } catch (e) {
    console.error(e)
    res.status(500).send('Batch delete failed')
  }
})

// Admin: create or update single by reference
router.post('/', verifyJWT, requireAdmin, async (req, res) => {
  try {
    const s = req.body || {}
    if (!s.reference) return res.status(400).send('reference required')
    const update = {
      reference: s.reference,
      book: s.book,
      chapter: s.chapter,
      verse: s.verse,
      text: s.text,
      category: s.category,
    }
    await Scripture.updateOne({ reference: s.reference }, { $set: update }, { upsert: true })
    const out = await Scripture.findOne({ reference: s.reference }).lean()
    res.status(201).json(out)
  } catch (e) {
    console.error(e)
    res.status(500).send('Upsert failed')
  }
})

// Admin: update by reference param
router.put('/:reference', verifyJWT, requireAdmin, async (req, res) => {
  try {
    const reference = req.params.reference
    const s = req.body || {}
    const update = {}
    for (const k of ['book','chapter','verse','text','category']) {
      if (s[k] != null) update[k] = s[k]
    }
    const doc = await Scripture.findOneAndUpdate({ reference }, { $set: update }, { new: true }).lean()
    if (!doc) return res.status(404).send('Not found')
    res.json(doc)
  } catch (e) {
    console.error(e)
    res.status(500).send('Update failed')
  }
})

// Admin: delete by reference param
router.delete('/:reference', verifyJWT, requireAdmin, async (req, res) => {
  try {
    const reference = req.params.reference
    const result = await Scripture.deleteOne({ reference })
    if (result.deletedCount === 0) return res.status(404).send('Not found')
    res.json({ ok: true })
  } catch (e) {
    console.error(e)
    res.status(500).send('Delete failed')
  }
})
