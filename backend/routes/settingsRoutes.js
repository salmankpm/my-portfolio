const express = require('express');
const {
  getSettings,
  updateSettings,
  uploadOgImage,
  deleteOgImage,
} = require('../controllers/settingsController');
const { protect } = require('../middleware/authMiddleware');
const { uploadImage } = require('../middleware/uploadMiddleware');

const router = express.Router();

router.get('/', getSettings);
router.put('/', protect, updateSettings);
router.post('/og-image', protect, uploadImage.single('image'), uploadOgImage);
router.delete('/og-image', protect, deleteOgImage);

module.exports = router;
