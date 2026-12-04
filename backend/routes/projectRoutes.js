const express = require('express');
const {
  getProjects,
  getProjectByIdOrSlug,
  createProject,
  updateProject,
  deleteProject,
  reorderProjects,
  uploadProjectThumbnail,
} = require('../controllers/projectController');
const { protect } = require('../middleware/authMiddleware');
const { uploadImage } = require('../middleware/uploadMiddleware');

const router = express.Router();

router.get('/', getProjects);
router.patch('/reorder', protect, reorderProjects);
router.post('/upload-thumbnail', protect, uploadImage.single('image'), uploadProjectThumbnail);
router.get('/:id', getProjectByIdOrSlug);
router.post('/', protect, createProject);
router.put('/:id', protect, updateProject);
router.delete('/:id', protect, deleteProject);

module.exports = router;
