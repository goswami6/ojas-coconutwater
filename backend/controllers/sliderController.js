const Slider = require("../models/Slider");

// Get slider images
exports.getSlider = async (req, res) => {
  try {
    let slider = await Slider.findOne();

    if (!slider) {
      slider = await Slider.create({ images: [] });
    }

    res.json(slider);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update slider images
exports.updateSlider = async (req, res) => {
  try {
    const { images } = req.body;

    let slider = await Slider.findOne();
    if (!slider) {
      slider = await Slider.create({ images });
    } else {
      slider.images = images;
      await slider.save();
    }

    res.json({ message: "Slider updated", slider });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete single image
exports.deleteSliderImage = async (req, res) => {
  try {
    const index = req.params.index;

    const slider = await Slider.findOne();
    if (!slider) return res.status(404).json({ error: "Slider not found" });

    slider.images.splice(index, 1);
    await slider.save();

    res.json({ message: "Image removed", slider });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
