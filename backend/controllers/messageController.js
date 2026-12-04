const ContactMessage = require('../models/ContactMessage');
const SiteSettings = require('../models/SiteSettings');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

// POST /api/messages (Public)
const createMessage = asyncHandler(async (req, res) => {
  const settings = await SiteSettings.findOne();
  if (settings && settings.contactFormEnabled === false) {
    throw new ApiError(503, 'The contact form is currently disabled.');
  }

  const { name, email, subject, message } = req.body;
  if (!name || !email || !subject || !message) {
    throw new ApiError(400, 'Please fill in all required fields.');
  }

  const created = await ContactMessage.create({
    name,
    email,
    subject,
    message,
  });

  res.status(201).json({
    success: true,
    message: 'Your message has been sent successfully. Thank you for reaching out!',
    data: {
      id: created._id,
      createdAt: created.createdAt,
    },
  });
});

// GET /api/messages (Admin)
const getMessages = asyncHandler(async (req, res) => {
  const { status } = req.query;
  const filter = {};
  if (status === 'unread') filter.isRead = false;
  if (status === 'read') filter.isRead = true;

  const messages = await ContactMessage.find(filter).sort({ createdAt: -1 });
  res.json({ success: true, data: messages });
});

// PATCH /api/messages/:id/read (Admin)
const toggleMessageRead = asyncHandler(async (req, res) => {
  const msg = await ContactMessage.findById(req.params.id);
  if (!msg) throw new ApiError(404, 'Message not found.');

  const nextRead = req.body.isRead !== undefined ? Boolean(req.body.isRead) : !msg.isRead;
  msg.isRead = nextRead;
  msg.readAt = nextRead ? new Date() : null;
  await msg.save();

  res.json({
    success: true,
    message: nextRead ? 'Message marked as read.' : 'Message marked as unread.',
    data: msg,
  });
});

// DELETE /api/messages/:id (Admin)
const deleteMessage = asyncHandler(async (req, res) => {
  const msg = await ContactMessage.findByIdAndDelete(req.params.id);
  if (!msg) throw new ApiError(404, 'Message not found.');
  res.json({
    success: true,
    message: 'Message deleted successfully.',
  });
});

module.exports = {
  createMessage,
  getMessages,
  toggleMessageRead,
  deleteMessage,
};
