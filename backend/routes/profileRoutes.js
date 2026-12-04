const express = require('express');
const {
  getProfile,
  updateProfile,
  uploadProfileImage,
  deleteProfileImage,
  uploadResumeFile,
  deleteResumeFile,
} = require('../controllers/profileController');
const { protect } = require('../middleware/authMiddleware');
const { uploadImage, uploadResume } = require('../middleware/uploadMiddleware');

const router = express.Router();

router.get('/', getProfile);
router.put('/', protect, updateProfile);
router.post('/avatar', protect, uploadImage.single('image'), uploadProfileImage);
router.delete('/avatar', protect, deleteProfileImage);
router.post('/resume', protect, uploadResume.single('resume'), uploadResumeFile);
router.delete('/resume', protect, deleteResumeFile);

module.exports = router;
