const express = require('express');
const router = express.Router();
const Alert = require('../models/Alert');
const Position = require('../models/Position');

// create SOS alert
router.post('/create', async (req, res) => {
  try {
    const { uid, name, phone, lat, lng, type } = req.body;
    if (!uid || lat === undefined || lng === undefined) return res.status(400).json({ error: 'uid, lat, lng required' });
    const a = new Alert({ uid, name, phone, lat, lng, type });
    await a.save();
    // later: send notification (email/SMS)
    return res.json({ success: true, alertId: a._id });
  } catch (err) {
    console.error(err); res.status(500).json({ error: String(err) });
  }
});

// save location update
router.post('/position', async (req, res) => {
  try {
    const { uid, lat, lng } = req.body;
    if (!uid || lat === undefined || lng === undefined) return res.status(400).json({ error: 'uid, lat, lng required' });
    const p = new Position({ uid, lat, lng });
    await p.save();
    return res.json({ success: true });
  } catch (err) {
    console.error(err); res.status(500).json({ error: String(err) });
  }
});

// get active alerts
router.get('/active', async (req, res) => {
  try {
    const list = await Alert.find({ status: 'ACTIVE' }).sort({ ts: -1 }).limit(100);
    return res.json(list);
  } catch (err) {
    console.error(err); res.status(500).json({ error: String(err) });
  }
});

module.exports=router;