const mongoose = require('mongoose');
const alertSchema = new mongoose.Schema({
  uid: String,
  name: String,
  phone: String,
  lat: Number,
  lng: Number,
  type: { type: String, default: 'panic' },
  status: { type: String, default: 'ACTIVE' },
  ts: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Alert',alertSchema);