const mongoose = require("mongoose");

const heroSchema = new mongoose.Schema({
  logo: { type: String, default: "" },

  tagline: { type: String, default: "" },

  titles: { type: [String], default: [] },

  description: { type: String, default: "" },

  btn1: { type: String, default: "" },
  btn2: { type: String, default: "" },

  leftCard: {
    title: String,
    img: String,
  },

  rightCard: {
    title: String,
    img: String,
  },

  updatedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Hero", heroSchema);
