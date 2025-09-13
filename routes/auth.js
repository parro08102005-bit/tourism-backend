const express = require('express');
const router = express.Router();
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');

// simple sha256
function sha256(text) {
  return crypto.createHash('sha256').update(text).digest('hex');
}

// signup — create user + digitalIdHash
router.post('/signup', async (req, res) => {
  try {
    const { name, phone, email, idPartial, tripStart, tripEnd } = req.body;
    if (!name || !phone) return res.status(400).json({ error: 'name and phone required' });

    const idHash = sha256(idPartial || phone);
    const digitalIdHash = sha256(idHash + '|' + (tripStart||'') + '|' + (tripEnd||''));
    const user = new User({ name, phone, email, digitalIdHash, tripStart, tripEnd });
    await user.save();
    return res.json({ userId: user._id, digitalIdHash });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: String(err) });
  }
});

// login by phone (demo) — returns JWT
router.post('/login', async (req, res) => {
  try {
    const { phone } = req.body;
    if (!phone) return res.status(400).json({ error: 'phone required' });
    const user = await User.findOne({ phone });
    if (!user) return res.status(404).json({ error: 'user not found' });
    const token = jwt.sign({ uid: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
    return res.json({ token, user });
  } catch (err) {
    console.error(err); res.status(500).json({ error: String(err) });
  }
});

module.exports=router;