const express = require("express");
const router = express.Router();

const {
  getProductSection,
  updateProductSection
} = require("../controllers/Home/productSectionController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

// GET product section
router.get("/", getProductSection);

// UPDATE product section (Admin only)
router.put("/", protect, adminOnly, updateProductSection);

module.exports = router;
