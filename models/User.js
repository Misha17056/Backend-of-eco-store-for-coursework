const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  username: { type: String, index: true, required: true, unique: true, trim: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['manager', 'customer'], required: true },
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer' }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);