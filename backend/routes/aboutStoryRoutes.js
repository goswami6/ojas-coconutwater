// backend/routes/storyRoutes.js

const express = require("express");
const router = express.Router();

const { 
  getStorySection, 
  updateStorySection 
} = require("../controllers/Home/storyController");

// GET story section
router.get("/", getStorySection);

// UPDATE story section
router.put("/", updateStorySection);

module.exports = router;
