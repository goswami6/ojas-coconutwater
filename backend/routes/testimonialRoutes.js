const express = require("express");
const router = express.Router();
const {
  getTestimonials,
  updateTestimonials
} = require("../controllers/testimonialController");

// GET
router.get("/", getTestimonials);

// UPDATE
router.put("/", updateTestimonials);

module.exports = router;
