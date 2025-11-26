const router = require("express").Router();
const {
  getVisionValues,
  updateVisionValues
} = require("../controllers/visionValuesController");

router.get("/", getVisionValues);
router.put("/", updateVisionValues);

module.exports = router;
