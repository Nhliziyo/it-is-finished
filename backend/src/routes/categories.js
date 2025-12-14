const express = require('express')
const Category = require('../models/Category')
const { verifyJWT, requireAdmin } = require('../middleware/auth')

const router = express.Router()

router.get('/', async (_req, res) => {
  try {
    const cats = await Category.find().lean()
    res.json(cats)
  } catch (e) {
    res.status(500).send('Failed to fetch categories')
  }
})

router.post('/', verifyJWT, requireAdmin, async (req, res) => {
  try {
    const { id, label } = req.body || {}
    if (!id || !label) return res.status(400).send('id and label required')
    const doc = await Category.findOneAndUpdate({ id }, { $set: { id, label } }, { upsert: true, new: true })
    res.status(201).json(doc)
  } catch (e) {
    res.status(500).send('Failed to create/update category')
  }
})

router.put('/:id', verifyJWT, requireAdmin, async (req, res) => {
  try {
    const { label } = req.body || {}
    const doc = await Category.findOneAndUpdate({ id: req.params.id }, { $set: { label } }, { new: true })
    if (!doc) return res.status(404).send('Not found')
    res.json(doc)
  } catch (e) {
    res.status(500).send('Failed to update category')
  }
})

router.delete('/:id', verifyJWT, requireAdmin, async (req, res) => {
  try {
    const del = await Category.deleteOne({ id: req.params.id })
    if (del.deletedCount === 0) return res.status(404).send('Not found')
    res.json({ ok: true })
  } catch (e) {
    res.status(500).send('Failed to delete category')
  }
})

module.exports = router

