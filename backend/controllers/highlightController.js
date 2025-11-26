// controllers/highlightController.js
const HighlightSection = require("../models/HighlightSection");

exports.getHighlight = async (req, res) => {
  try {
    let section = await HighlightSection.findOne();
    if (!section) {
      section = await HighlightSection.create({
        heading: "Why Choose Our Coconut Water",
        subHeading: "",
        cards: []
      });
    }
    res.json(section);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateHighlight = async (req, res) => {
  try {
    const updated = await HighlightSection.findOneAndUpdate({}, req.body, {
      new: true,
      upsert: true
    });
    res.json({ success: true, data: updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
