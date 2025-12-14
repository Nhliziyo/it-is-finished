const { Schema, model, models } = require('mongoose')

const ProductSchema = new Schema(
  {
    // Stable numeric product id to keep compatibility with UI routing
    productId: { type: Number, required: true, unique: true, index: true },
    slug: { type: String, required: false, index: true },
    name: { type: String, required: true },
    description: { type: String, required: true },
    priceCents: { type: Number, required: true },
    imageUrl: { type: String, required: true },
    // normalized category; keep simple for now
    category: { type: String, enum: ['hoodie', 'tshirt', 'other'], required: true },
    // reference to Color document
    color: { type: Schema.Types.ObjectId, ref: 'Color', required: true },
    releaseDate: { type: Date, required: true },
    // optional: available sizes
    sizes: { type: [String], default: ['XS', 'S', 'M', 'L', 'XL', 'XXL'] },
    tags: { type: [String], default: [] },
  },
  { timestamps: true }
)

module.exports = models.Product || model('Product', ProductSchema)
