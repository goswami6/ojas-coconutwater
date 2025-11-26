const mongoose = require("mongoose");

const BenefitSchema = new mongoose.Schema({
  icon: String,         // lucide-react icon name
  title: String,
  description: String
});

const BenefitsSectionSchema = new mongoose.Schema({
  headingBig: String,
  headingHighlight: String,
  description: String,
  imageMain: String,
  imageSmall: String,
  benefits: [BenefitSchema]
});

module.exports = mongoose.model("BenefitsSection", BenefitsSectionSchema);
