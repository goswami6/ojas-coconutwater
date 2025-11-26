// models/HighlightSection.js
const mongoose = require("mongoose");

const CardSchema = new mongoose.Schema({
  icon: { type: String, default: "FaTint" }, // store component name (react-icons or lucide)
  title: { type: String, required: true },
  description: { type: String, default: "" },
  bg: { type: String, default: "linear-gradient(135deg,#a8e6cf,#dcedc1)" } // optional custom bg
});

const HighlightSectionSchema = new mongoose.Schema({
  heading: { type: String, default: "Why Choose Our Coconut Water" },
  subHeading: { type: String, default: "" },
  cards: [CardSchema]
});

module.exports = mongoose.model("HighlightSection", HighlightSectionSchema);
