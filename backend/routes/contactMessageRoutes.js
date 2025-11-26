const express = require("express");
const router = express.Router();

// require controller - ensure relative path is correct
const controller = require("../controllers/contactMessageController");

// defensive checks
if (!controller) {
  throw new Error("contactMessageController import returned undefined. Check path and exports.");
}

const { createMessage, getMessages, updateMessageSeen } = controller;

if (typeof createMessage !== "function" ||
    typeof getMessages !== "function" ||
    typeof updateMessageSeen !== "function") {
  console.error("Controller functions types:", {
    createMessage: typeof createMessage,
    getMessages: typeof getMessages,
    updateMessageSeen: typeof updateMessageSeen
  });
  throw new Error("One or more controller handlers are not functions. Check controllers/contactMessageController.js exports.");
}

// routes
router.post("/", createMessage);
router.get("/", getMessages);
router.put("/:id", updateMessageSeen);

module.exports = router;
