const express = require("express");
const router = express.Router();
const { getHero, updateHero } = require("../controllers/heroController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

router.get("/", getHero);

// Admin only update
router.put("/", protect, adminOnly, updateHero);

module.exports = router;
