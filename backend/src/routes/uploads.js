const express = require('express')
const multer = require('multer')
const { Storage } = require('@google-cloud/storage')
const path = require('path')
const crypto = require('crypto')
const { verifyJWT, requireAdmin } = require('../middleware/auth')

const router = express.Router()

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
})

function getPublicUrl(bucket, objectName) {
  const base = process.env.GCS_PUBLIC_BASE || `https://storage.googleapis.com/${bucket}`
  return `${base}/${objectName}`
}

// POST /uploads/product-image
// Accepts multipart/form-data with field `file`
router.post('/product-image', verifyJWT, requireAdmin, upload.single('file'), async (req, res) => {
  try {
    const file = req.file
    if (!file) return res.status(400).send('No file uploaded')
    if (!/^image\//.test(file.mimetype)) return res.status(400).send('Only image uploads allowed')

    const bucketName = process.env.GCS_BUCKET_NAME
    if (!bucketName) return res.status(500).send('GCS bucket not configured')

    const prefix = (process.env.GCS_PREFIX || 'uploads').replace(/\/+$/,'')
    const productId = req.query.productId || 'generic'
    const ext = path.extname(file.originalname) || '.bin'
    const hash = crypto.createHash('md5').update(file.buffer).digest('hex').slice(0, 8)
    const objectName = `${prefix}/products/${productId}/${Date.now()}-${hash}${ext}`

    const storage = new Storage()
    const bucket = storage.bucket(bucketName)
    const gcsFile = bucket.file(objectName)

    await gcsFile.save(file.buffer, {
      resumable: false,
      contentType: file.mimetype,
      public: true,
      metadata: { cacheControl: 'public, max-age=31536000' },
    })
    // Ensure public
    try { await gcsFile.makePublic() } catch (_) {}

    const url = getPublicUrl(bucketName, objectName)
    res.json({ ok: true, url, objectName })
  } catch (e) {
    console.error('Upload failed', e)
    res.status(500).send('Upload failed')
  }
})

module.exports = router

