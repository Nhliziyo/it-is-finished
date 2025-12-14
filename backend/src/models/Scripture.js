const { Schema, model, models } = require('mongoose')

const ScriptureSchema = new Schema(
  {
    reference: { type: String, required: true },
    book: { type: String, required: true },
    chapter: { type: Number, required: true },
    verse: { type: String, required: true },
    text: { type: String, required: true },
    category: { type: String, required: true },
  },
  { timestamps: true }
)

module.exports = models.Scripture || model('Scripture', ScriptureSchema)

