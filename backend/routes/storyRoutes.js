const express = require("express");
const router = express.Router();

const { protect, adminOnly } = require("../middleware/authMiddleware");
const { getStory, updateStory } = require("../controllers/storyController");

// GET — Public (No login needed)
router.get("/", getStory);

// PUT — Protected (Admin only)
router.put("/", protect, adminOnly, updateStory);

module.exports = router;
