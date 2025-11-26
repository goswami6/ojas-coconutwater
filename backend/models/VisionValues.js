const mongoose = require("mongoose");

const ValueItemSchema = new mongoose.Schema({
  title: String,
  description: String,
  icon: String, // Icon name like "FaLeaf"
});

const VisionValuesSchema = new mongoose.Schema({
  visionTitle: String,
  visionDescription: String,
  bgImage: String,
  sideImage: String,
  values: [ValueItemSchema],
});

module.exports = mongoose.model("VisionValues", VisionValuesSchema);
