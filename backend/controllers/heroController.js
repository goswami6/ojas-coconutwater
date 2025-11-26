const Hero = require("../models/Hero");

// GET HERO DATA
exports.getHero = async (req, res) => {
  try {
    const hero = await Hero.findOne();
    res.json(hero);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE HERO DATA
exports.updateHero = async (req, res) => {
  try {
    const data = req.body;

    const hero = await Hero.findOneAndUpdate({}, data, {
      new: true,
      upsert: true,
    });

    res.json({
      success: true,
      message: "Hero section updated",
      hero,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
