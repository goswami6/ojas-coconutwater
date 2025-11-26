const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");

// Dummy login
router.post("/login", (req, res) => {
  const { email, pass } = req.body;

  if (email === "admin@gmail.com" && pass === "12345") {
    const token = jwt.sign({ admin: true }, "SECRET_KEY");
    return res.json({ success: true, token });
  }

  return res.json({ success: false, message: "Invalid credentials" });
});

module.exports = router;
