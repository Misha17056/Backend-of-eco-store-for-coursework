const mongoose = require('mongoose');

const CustomerSchema = new mongoose.Schema({
  full_name: { type: String, index:true, required: true },
  contacts: {
    email: { type: String, required: true, lowercase: true, trim: true, match: /[^\s@]+@[^\s@]+\.[^\s@]+/ },
    phone: { type: String, required: true }
  },
  address: {
    city: { type: String, index: true },
    street: { type: String },
    building: { type: String }
  },
  order_history: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Order' }]
}, { timestamps: true });

module.exports = mongoose.model('Customer', CustomerSchema);