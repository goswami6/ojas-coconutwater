const mongoose = require("mongoose");

const productSectionSchema = new mongoose.Schema({
  headingTop: { type: String, default: "" },   // 🔥 NEW FIELD (Top Center Heading)

  headingSmall: { type: String, default: "" },
  headingLarge: { type: String, default: "" },

  description: { type: String, default: "" },

  btn1Text: { type: String, default: "" },
  btn1Link: { type: String, default: "" },

  btn2Text: { type: String, default: "" },
  btn2Link: { type: String, default: "" },

  backImage: { type: String, default: "" },
  frontImage: { type: String, default: "" },

  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("ProductSection", productSectionSchema);
