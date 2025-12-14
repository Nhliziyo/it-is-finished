const { Schema, model, models } = require('mongoose')

const CategorySchema = new Schema(
  {
    id: { type: String, required: true, unique: true, index: true }, // slug
    label: { type: String, required: true },
  },
  { timestamps: true }
)

module.exports = models.Category || model('Category', CategorySchema)

