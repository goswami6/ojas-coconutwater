const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    size: String,
    link: String,
    defaultImg: String,
    hoverImg: String
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", ProductSchema);
