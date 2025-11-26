// backend/controllers/Home/storyController.js

const StorySection = require("../../models/Home/storyModel");

// ============================
// GET Story Section
// ============================
exports.getStorySection = async (req, res) => {
  try {
    let section = await StorySection.findOne();

    // Create default entry if missing
    if (!section) {
      section = await StorySection.create({
        headingMain: "",
        subHeading1: "",
        subHeading2: "",
        paragraph: "",
        backgroundImage: ""
      });
    }

    res.status(200).json(section);

  } catch (err) {
    console.error("GET Story Error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// ============================
// UPDATE Story Section
// ============================
exports.updateStorySection = async (req, res) => {
  try {
    const payload = req.body;

    // Ensure required fields exist (prevents undefined)
    const validatedData = {
      headingMain: payload.headingMain || "",
      subHeading1: payload.subHeading1 || "",
      subHeading2: payload.subHeading2 || "",
      paragraph: payload.paragraph || "",
      backgroundImage: payload.backgroundImage || ""
    };

    const section = await StorySection.findOneAndUpdate(
      {},
      validatedData,
      { new: true, upsert: true }
    );

    res.status(200).json({
      success: true,
      message: "Story section updated successfully",
      section
    });

  } catch (err) {
    console.error("UPDATE Story Error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};
