const mongoose = require("mongoose");
const cmsSchema = new mongoose.Schema({
  key: { type: String, unique: true, required: true },
  title: String,
  text: String,
  image: String, // path like /uploads/xxx
  extra: mongoose.Schema.Types.Mixed, // any extra JSON (e.g., faq array)
  updatedAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model("CMS", cmsSchema);