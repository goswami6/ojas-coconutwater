// routes/highlightRoutes.js
const express = require("express");
const router = express.Router();
const { getHighlight, updateHighlight } = require("../controllers/highlightController");

router.get("/", getHighlight);
router.put("/", updateHighlight);

module.exports = router;
