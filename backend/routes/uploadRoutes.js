const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");

// ---------------------- UNIVERSAL UPLOAD STORAGE ----------------------
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");   // ⭐ All images stored in one folder
  },
  filename: function (req, file, cb) {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// ---------------------- UNIVERSAL UPLOAD API ----------------------
router.post("/", upload.single("image"), (req, res) => {
  
  const fullUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;

  res.json({
    success: true,
    imageUrl: fullUrl,   // ⭐ ALWAYS FULL URL
  });
});

module.exports = router;
