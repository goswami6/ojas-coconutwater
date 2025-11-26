const CMS = require("../models/CMS");

const getPage = async (req, res) => {
  const page = await CMS.findOne({ key: req.params.key });
  if (!page) return res.json({ title: "", content: "" });
  res.json(page);
};

const upsertPage = async (req, res) => {
  const { key } = req.params;
  const { title, content } = req.body;
  const page = await CMS.findOneAndUpdate({ key }, { title, content, updatedAt: new Date() }, { upsert: true, new: true });
  res.json(page);
};

module.exports = { getPage, upsertPage };
