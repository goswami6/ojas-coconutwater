const express = require("express");
const router = express.Router();
const { listOrders, createOrder, updateStatus } = require("../controllers/orderController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

router.get("/", protect, adminOnly, listOrders);
router.post("/", createOrder); // public create (or protect based on need)
router.put("/:id/status", protect, adminOnly, updateStatus);

module.exports = router;
