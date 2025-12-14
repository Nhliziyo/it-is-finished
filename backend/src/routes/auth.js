const express = require('express')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const AdminUser = require('../models/AdminUser')

const router = express.Router()
const JWT_SECRET = process.env.ADMIN_JWT_SECRET || (process.env.NODE_ENV !== 'production' ? 'dev-secret-change-me' : null)

function ciEmailQuery(email) {
  return { email: { $regex: `^${email.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, $options: 'i' } }
}

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body || {}
    if (!email || !password) return res.status(400).send('Missing credentials')
    const user = await AdminUser.findOne(ciEmailQuery(email)).lean()
    if (!user) return res.status(401).send('Invalid credentials')
    const ok = await bcrypt.compare(password, user.passwordHash)
    if (!ok) return res.status(401).send('Invalid credentials')

    if (!JWT_SECRET) {
      console.error('ADMIN_JWT_SECRET is not set')
      return res.status(500).send('Server misconfigured')
    }
    const token = jwt.sign({ sub: user._id.toString(), role: 'admin', email }, JWT_SECRET, {
      expiresIn: '2h',
    })
    const cookieName = process.env.ADMIN_JWT_COOKIE || 'admin_token'
    res.cookie(cookieName, token, {
      httpOnly: true,
      sameSite: 'strict',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 2 * 60 * 60 * 1000,
      path: '/',
    })
    res.json({ ok: true })
  } catch (e) {
    console.error(e)
    res.status(500).send('Login failed')
  }
})

router.post('/logout', (req, res) => {
  const cookieName = process.env.ADMIN_JWT_COOKIE || 'admin_token'
  res.clearCookie(cookieName, { path: '/' })
  res.json({ ok: true })
})

router.get('/me', (req, res) => {
  // trust middleware to decode token; handled by route mounting order
  try {
    const cookieName = process.env.ADMIN_JWT_COOKIE || 'admin_token'
    const token = req.cookies?.[cookieName]
    if (!token) return res.json({ authenticated: false })
    if (!JWT_SECRET) return res.json({ authenticated: false })
    const decoded = jwt.verify(token, JWT_SECRET)
    res.json({ authenticated: true, role: decoded.role, email: decoded.email })
  } catch (e) {
    res.json({ authenticated: false })
  }
})

module.exports = router
