const TestimonialSection = require("../models/TestimonialSection");

// GET SECTION
exports.getTestimonials = async (req, res) => {
  try {
    let section = await TestimonialSection.findOne();

    if (!section) {
      section = await TestimonialSection.create({ reviews: [] });
    }

    res.json(section);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE SECTION
exports.updateTestimonials = async (req, res) => {
  try {
    const updated = await TestimonialSection.findOneAndUpdate({}, req.body, {
      new: true,
      upsert: true,
    });

    res.json({
      success: true,
      message: "Testimonials updated successfully",
      data: updated,
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
