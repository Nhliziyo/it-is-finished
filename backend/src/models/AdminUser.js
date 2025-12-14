const { Schema, model, models } = require('mongoose')

const AdminUserSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, index: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['admin'], default: 'admin' },
  },
  { timestamps: true }
)

module.exports = models.AdminUser || model('AdminUser', AdminUserSchema)

