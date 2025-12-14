require('dotenv').config()
const express = require('express')
const cors = require('cors')
const { connect } = require('./db')
const cookieParser = require('cookie-parser')
const { verifyJWT, requireAdmin } = require('./middleware/auth')

const products = require('./routes/products')
const colors = require('./routes/colors')
const scripture = require('./routes/scripture')
const categories = require('./routes/categories')
const auth = require('./routes/auth')
const uploads = require('./routes/uploads')

const app = express()

app.use(express.json())
app.use(cors({
  origin: process.env.CORS_ORIGIN?.split(',') || '*',
  credentials: true,
}))
app.use(cookieParser())

app.get('/health', (_req, res) => res.json({ ok: true }))

app.use('/products', products)
app.use('/colors', colors)
app.use('/scripture', scripture)
app.use('/categories', categories)
app.use('/auth', auth)
app.use('/uploads', uploads)

const PORT = process.env.PORT || 4000
connect()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Backend running on http://localhost:${PORT}`)
    })
  })
  .catch((e) => {
    console.error('Failed to start backend', e)
    process.exit(1)
  })
