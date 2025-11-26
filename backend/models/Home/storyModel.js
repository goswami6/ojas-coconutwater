const mongoose = require("mongoose");

const StorySectionSchema = new mongoose.Schema({
  headingMain: { type: String, default: "Our Story" },
  subHeading1: { type: String, default: "Empowering India," },
  subHeading2: { type: String, default: "One Wholesome Sip at a Time!" },
  paragraph: { type: String, default: "" },
  backgroundImage: { type: String, default: "" },
});

module.exports = mongoose.model("StorySection", StorySectionSchema);
