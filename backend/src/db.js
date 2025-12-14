const mongoose = require('mongoose')

let cached = global.__mongoose || { conn: null, promise: null }
global.__mongoose = cached

async function connect() {
  if (cached.conn) return cached.conn
  if (!cached.promise) {
    const uri = process.env.MONGODB_URI
    if (!uri) throw new Error('MONGODB_URI not set for backend')
    cached.promise = mongoose.connect(uri, {
      dbName: process.env.MONGODB_DB || undefined,
    })
  }
  cached.conn = await cached.promise
  return cached.conn
}

module.exports = { connect }

