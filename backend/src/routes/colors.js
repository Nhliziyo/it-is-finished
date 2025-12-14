const express = require('express')
const Color = require('../models/Color')
const { verifyJWT, requireAdmin } = require('../middleware/auth')

const router = express.Router()

router.get('/', async (_req, res) => {
  try {
    const colors = await Color.find().lean()
    res.json(colors)
  } catch (e) {
    res.status(500).send('Failed to fetch colors')
  }
})

module.exports = router

// Admin CRUD
router.post('/', verifyJWT, requireAdmin, async (req, res) => {
  try {
    const { id, label, hex } = req.body || {}
    if (!id || !hex) return res.status(400).send('id and hex required')
    const doc = await Color.findOneAndUpdate({ id }, { $set: { id, label: label || id, hex } }, { upsert: true, new: true })
    res.status(201).json(doc)
  } catch (e) {
    console.error(e)
    res.status(500).send('Failed to create/update color')
  }
})

router.put('/:id', verifyJWT, requireAdmin, async (req, res) => {
  try {
    const { label, hex } = req.body || {}
    const doc = await Color.findOneAndUpdate({ id: req.params.id }, { $set: { ...(label && { label }), ...(hex && { hex }) } }, { new: true })
    if (!doc) return res.status(404).send('Not found')
    res.json(doc)
  } catch (e) {
    console.error(e)
    res.status(500).send('Failed to update color')
  }
})

router.delete('/:id', verifyJWT, requireAdmin, async (req, res) => {
  try {
    const del = await Color.deleteOne({ id: req.params.id })
    if (del.deletedCount === 0) return res.status(404).send('Not found')
    res.json({ ok: true })
  } catch (e) {
    console.error(e)
    res.status(500).send('Failed to delete color')
  }
})
