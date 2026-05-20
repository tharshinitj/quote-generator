const Contact = require("../models/Contact");
const asyncHandler = require("../middleware/asyncHandler");

const getContacts = asyncHandler(async (req, res) => {
  const contacts = await Contact.find().sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: contacts.length,
    data: contacts
  });
});

const createContact = asyncHandler(async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    res.status(400);
    throw new Error("Name, email, and message are required.");
  }

  const contact = await Contact.create({ name, email, message });

  res.status(201).json({
    success: true,
    message: "Contact message sent successfully.",
    data: contact
  });
});

module.exports = {
  getContacts,
  createContact
};

