const mongoose = require("mongoose");

const sliderSchema = new mongoose.Schema({
  images: {
    type: [String],
    default: []
  }
});

module.exports = mongoose.model("Slider", sliderSchema);
