const Story = require("../models/storyModel");

exports.getStory = async (req, res) => {
  try {
    const story = await Story.findOne();
    res.json(story || {});
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateStory = async (req, res) => {
  try {
    const updated = await Story.findOneAndUpdate({}, req.body, {
      new: true,
      upsert: true,
    });

    res.json({ message: "Story updated", story: updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
