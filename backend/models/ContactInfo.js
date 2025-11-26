const mongoose = require("mongoose");

const ContactInfoSchema = new mongoose.Schema(
  {
    phone: String,
    email: String,
    address: String,
    facebook: String,
    instagram: String,
    twitter: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("ContactInfo", ContactInfoSchema);
