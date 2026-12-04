const express = require('express');
const rateLimit = require('express-rate-limit');
const {
  createMessage,
  getMessages,
  toggleMessageRead,
  deleteMessage,
} = require('../controllers/messageController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many messages submitted. Please wait a few minutes.' },
});

router.post('/', contactLimiter, createMessage);
router.get('/', protect, getMessages);
router.patch('/:id/read', protect, toggleMessageRead);
router.delete('/:id', protect, deleteMessage);

module.exports = router;
