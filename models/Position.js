const mongoose = require('mongoose');
const posSchema = new mongoose.Schema({
  uid: String,
  lat: Number,
  lng: Number,
  ts: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Position',posSchema);