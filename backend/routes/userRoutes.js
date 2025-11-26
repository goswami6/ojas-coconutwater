const express = require("express");
const router = express.Router();
const { listUsers, createUser, deleteUser } = require("../controllers/userController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

router.get("/", protect, adminOnly, listUsers);
router.post("/", protect, adminOnly, createUser);
router.delete("/:id", protect, adminOnly, deleteUser);

module.exports = router;
