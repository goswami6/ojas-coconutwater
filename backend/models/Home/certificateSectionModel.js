const mongoose = require("mongoose");

const badgeSchema = new mongoose.Schema({
  image: { type: String, default: "" },
  title: { type: String, default: "" }
});

const certificateSectionSchema = new mongoose.Schema({
  heading: { type: String, default: "Certification & Trust Badges" },
  subHeading: { 
    type: String, 
    default: "Trusted by industry standards ensuring purity, authenticity, and top quality." 
  },

  certificates: {
    type: [badgeSchema],
    default: []
  },

  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("CertificateSection", certificateSectionSchema);
