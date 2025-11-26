const express = require("express");
const router = express.Router();

const {
  getCertificateSection,
  updateCertificateSection
} = require("../controllers/Home/certificateSectionController");

// If you have protect/adminOnly middleware, import and use; otherwise remove them from the PUT
const { protect, adminOnly } = require("../middleware/authMiddleware") || { protect: (r,n)=>n(), adminOnly: (r,n)=>n() };

router.get("/", getCertificateSection);
router.put("/", protect, adminOnly, updateCertificateSection);

module.exports = router;
