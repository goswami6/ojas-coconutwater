const express = require("express");
const router = express.Router();
const { getBenefitsSection, updateBenefitsSection } = require("../controllers/benefitsSectionController");

router.get("/", getBenefitsSection);
router.put("/", updateBenefitsSection);

module.exports = router;
