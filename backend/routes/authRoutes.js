const express = require('express');
const rateLimit = require('express-rate-limit');
const {
  getSetupStatus,
  setupInitialAdmin,
  login,
  logout,
  getMe,
  changePassword,
} = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 25,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many authentication attempts. Please try again later.' },
});

router.get('/setup-status', getSetupStatus);
router.post('/setup', authLimiter, setupInitialAdmin);
router.post('/login', authLimiter, login);
router.post('/logout', logout);
router.get('/me', protect, getMe);
router.put('/password', protect, changePassword);

module.exports = router;
