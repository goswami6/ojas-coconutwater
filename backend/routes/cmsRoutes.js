const express = require("express");
const router = express.Router();
const CMS = require("../models/CMS");
const { upload } = require("../middleware/upload");
const { protect, adminOnly } = require("../middleware/authMiddleware");

// get CMS by key (public)
router.get("/:key", async (req, res) => {
  const item = await CMS.findOne({ key: req.params.key });
  res.json(item || { key: req.params.key, title:"", text:"", image:"", extra:null });
});

// upsert CMS (admin only) - supports text, image, extra JSON
router.post("/:key", protect, adminOnly, upload.single("image"), async (req, res) => {
  const key = req.params.key;
  const { title, text } = req.body;
  let extra = null;
  try { extra = req.body.extra ? JSON.parse(req.body.extra) : null; } catch(e){ extra = null; }
  const image = req.file ? `/uploads/${req.file.filename}` : undefined;

  const update = { title, text, updatedAt: new Date() };
  if (image !== undefined) update.image = image;
  if (extra) update.extra = extra;

  const doc = await CMS.findOneAndUpdate({ key }, update, { new: true, upsert: true });
  res.json({ success:true, doc });
});

module.exports = router;