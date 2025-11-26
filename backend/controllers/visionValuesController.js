const VisionValues = require("../models/VisionValues");

exports.getVisionValues = async (req, res) => {
  let data = await VisionValues.findOne();
  if (!data) {
    data = await VisionValues.create({
      visionTitle: "Our Vision",
      visionDescription: "",
      bgImage: "",
      sideImage: "",
      values: [],
    });
  }
  res.json(data);
};

exports.updateVisionValues = async (req, res) => {
  const body = req.body;

  const data = await VisionValues.findOneAndUpdate({}, body, {
    new: true,
    upsert: true,
  });

  res.json({ success: true, data });
};
