const express = require("express");
const router = express.Router();

const { protect, adminOnly } = require("../middleware/authMiddleware");
const { getSlider, updateSlider } = require("../controllers/sliderController");

// GET Slider Images
router.get("/", getSlider);

// UPDATE Slider Images (Admin Only)
router.put("/", protect, adminOnly, updateSlider);

module.exports = router;
