const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  name: { type: String, index: true, required: true },
  category: { type: mongoose.Schema.Types.ObjectId, index: true, ref: 'Category', required: true },
  price: { type: Number, index: true, required: true, min: 0 },
  stock: { type: Number, index: true, required: true, min: 0 },
  description: { type: String },
  attributes: {
    weight: { type: Number, min: 0 },
    manufacturer: { type: String },
    organic: { type: Boolean }
  }
}, { timestamps: true });

module.exports = mongoose.model('Product', ProductSchema);