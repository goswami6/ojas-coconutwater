const mongoose = require("mongoose");

const storySchema = new mongoose.Schema({
  headingSmall: { type: String, default: "" },
  headingLarge: { type: String, default: "" },
  description: { type: String, default: "" },
  buttonText: { type: String, default: "" },
  buttonLink: { type: String, default: "" },

  mainImage: { type: String, default: "" },
  floatingImage: { type: String, default: "" },

  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Story", storySchema);
