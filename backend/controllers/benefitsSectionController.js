const BenefitsSection = require("../models/benefitsSectionModel");

exports.getBenefitsSection = async (req, res) => {
  let section = await BenefitsSection.findOne();

  if (!section) {
    section = await BenefitsSection.create({
      headingBig: "",
      headingHighlight: "",
      description: "",
      imageMain: "",
      imageSmall: "",
      benefits: []
    });
  }

  res.json(section);
};

exports.updateBenefitsSection = async (req, res) => {
  const updated = await BenefitsSection.findOneAndUpdate({}, req.body, {
    new: true,
    upsert: true,
  });

  res.json(updated);
};
