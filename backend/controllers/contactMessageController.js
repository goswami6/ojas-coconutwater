const ContactMessage = require("../models/ContactMessage");

// CREATE message
exports.createMessage = async (req, res) => {
  try {
    const msg = await ContactMessage.create(req.body);
    res.status(201).json({ success: true, message: msg });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// GET all messages
exports.getMessages = async (req, res) => {
  try {
    const msgs = await ContactMessage.find().sort({ createdAt: -1 });
    res.json(msgs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE seen status
exports.updateMessageSeen = async (req, res) => {
  try {
    const msg = await ContactMessage.findByIdAndUpdate(
      req.params.id,
      { seen: req.body.seen },
      { new: true }
    );
    res.json(msg);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
exports.deleteMessage = async (req, res) => {
  try {
    await ContactMessage.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Message deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
