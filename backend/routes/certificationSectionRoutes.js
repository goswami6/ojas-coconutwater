const express = require("express");
const router = express.Router();

const { 
  getCertificateSection,
  updateCertificateSection 
} = require("../controllers/Home/certificateSectionController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

router.get("/", getCertificateSection);
router.put("/", protect, adminOnly, updateCertificateSection);

module.exports = router;
