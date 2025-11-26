const ContactInfo = require("../models/ContactInfo");

// GET
exports.getContactInfo = async (req, res) => {
  const info = await ContactInfo.findOne();
  res.json(info || {});
};

// UPDATE
exports.updateContactInfo = async (req, res) => {
  let info = await ContactInfo.findOne();
  if (!info) info = await ContactInfo.create(req.body);
  else {
    info.phone = req.body.phone;
    info.email = req.body.email;
    info.address = req.body.address;
    info.facebook = req.body.facebook;
    info.instagram = req.body.instagram;
    info.twitter = req.body.twitter;
    await info.save();
  }
  res.json({ success: true, info });
};
