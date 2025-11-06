
const mongoose = require('mongoose');
const { Schema } = mongoose;

// Review subdocument
const ReviewSchema = new Schema({
  user: { type: String, required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: String,
  createdAt: { type: Date, default: Date.now }
}, { _id: true });

// Variant subdocument (nested)
const VariantSchema = new Schema({
  sku: { type: String, required: true },
  attributes: { type: Map, of: String }, // e.g., { color: 'red', size: 'M' }
  price: { type: Number, required: true },
  stock: { type: Number, default: 0 }
}, { _id: true });

// Product schema with nested structure
const ProductSchema = new Schema({
  name: { type: String, required: true },
  description: String,
  category: {
    id: { type: Schema.Types.ObjectId, ref: 'Category' },
    name: String
  },
  tags: [String],
  attributes: { type: Map, of: String },
  variants: [VariantSchema],
  reviews: [ReviewSchema],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

ProductSchema.pre('save', function(next){ this.updatedAt = Date.now(); next(); });

module.exports = mongoose.model('Product', ProductSchema);
