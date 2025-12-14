const jwt = require('jsonwebtoken')

function getTokenFromReq(req) {
  // Prefer cookie, fallback to Authorization header
  const cookieName = process.env.ADMIN_JWT_COOKIE || 'admin_token'
  const tokenFromCookie = req.cookies?.[cookieName]
  if (tokenFromCookie) return tokenFromCookie
  const h = req.headers['authorization'] || ''
  if (h.startsWith('Bearer ')) return h.slice(7)
  return null
}

function verifyJWT(req, res, next) {
  try {
    const token = getTokenFromReq(req)
    if (!token) return res.status(401).send('Unauthorized')
    const decoded = jwt.verify(token, process.env.ADMIN_JWT_SECRET)
    req.user = decoded
    next()
  } catch (e) {
    return res.status(401).send('Unauthorized')
  }
}

function requireAdmin(req, res, next) {
  if (!req.user || req.user.role !== 'admin') return res.status(403).send('Forbidden')
  next()
}

module.exports = { verifyJWT, requireAdmin }

