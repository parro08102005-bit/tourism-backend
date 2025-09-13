const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, unique: true, required: true },
  email: { type: String },
  role: { type: String, default: 'tourist' }, // tourist / guide / admin
  digitalIdHash: { type: String },
  tripStart: String,
  tripEnd: String,
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('User', userSchema);