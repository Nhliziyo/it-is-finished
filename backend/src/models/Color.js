const { Schema, model, models } = require('mongoose')

const ColorSchema = new Schema(
  {
    // slug identifier, e.g. 'navy', 'forest-green'
    id: { type: String, required: true, unique: true, index: true },
    label: { type: String, required: true }, // display name
    hex: { type: String, required: true }, // normalized field name
  },
  { timestamps: true }
)

module.exports = models.Color || model('Color', ColorSchema)
