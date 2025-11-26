const mongoose = require("mongoose");

const TestimonialSectionSchema = new mongoose.Schema({
  heading: { type: String, default: "What People Say About Our Coconut Water" },
  reviewCountText: { type: String, default: "( 0+ Verified Reviews )" },
  stars: { type: Number, default: 5 },

  reviews: [
    {
      text: { type: String, required: true },
      name: { type: String, required: true },
      img: { type: String, required: true },
      rating: { type: Number, default: 5 },
      verified: { type: Boolean, default: true }
    }
  ]
});

module.exports = mongoose.model("TestimonialSection", TestimonialSectionSchema);
