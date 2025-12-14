require('dotenv').config()
const bcrypt = require('bcryptjs')
const { connect } = require('../src/db')
const AdminUser = require('../src/models/AdminUser')

async function main() {
  const email = process.env.ADMIN_EMAIL
  const password = process.env.ADMIN_PASSWORD
  if (!email || !password) {
    console.error('Set ADMIN_EMAIL and ADMIN_PASSWORD in backend/.env (or env)')
    process.exit(1)
  }
  await connect()
  const hash = await bcrypt.hash(password, 10)
  await AdminUser.updateOne({ email }, { $set: { email, passwordHash: hash, role: 'admin' } }, { upsert: true })
  console.log('Admin user set:', email)
  process.exit(0)
}

main().catch((e) => { console.error(e); process.exit(1) })

