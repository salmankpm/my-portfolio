const multer = require('multer');
const path = require('path');
const fs = require('fs');
const ApiError = require('../utils/ApiError');
const env = require('../config/env');

const ensureDir = (dirPath) => {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
};

const uploadsRoot = env.isServerless
  ? path.join('/tmp', 'uploads')
  : path.resolve(__dirname, '..', 'uploads');
const imageDir = path.join(uploadsRoot, 'images');
const resumeDir = path.join(uploadsRoot, 'resumes');

if (!env.isServerless) {
  try {
    ensureDir(imageDir);
    ensureDir(resumeDir);
  } catch (err) {
    console.warn('Could not create upload directories:', err.message);
  }
}

const sanitizeFilename = (originalName) => {
  const ext = path.extname(originalName).toLowerCase();
  const base = path
    .basename(originalName, ext)
    .toLowerCase()
    .replace(/[^a-z0-9-_]/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 48);
  return `${base || 'file'}-${Date.now()}-${Math.round(Math.random() * 1e6)}${ext}`;
};

const imageStorage = env.isServerless
  ? multer.memoryStorage()
  : multer.diskStorage({
      destination: (req, file, cb) => {
        ensureDir(imageDir);
        cb(null, imageDir);
      },
      filename: (req, file, cb) => {
        cb(null, sanitizeFilename(file.originalname));
      },
    });

const resumeStorage = env.isServerless
  ? multer.memoryStorage()
  : multer.diskStorage({
      destination: (req, file, cb) => {
        ensureDir(resumeDir);
        cb(null, resumeDir);
      },
      filename: (req, file, cb) => {
        cb(null, sanitizeFilename(file.originalname));
      },
    });

const imageFileFilter = (req, file, cb) => {
  const allowedMimes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml'];
  const allowedExts = ['.jpg', '.jpeg', '.png', '.webp', '.gif', '.svg'];
  const ext = path.extname(file.originalname).toLowerCase();
  if (allowedMimes.includes(file.mimetype) && allowedExts.includes(ext)) {
    cb(null, true);
  } else {
    cb(new ApiError(400, 'Only image files (JPG, PNG, WEBP, GIF, SVG) are allowed.'));
  }
};

const resumeFileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  if (file.mimetype === 'application/pdf' && ext === '.pdf') {
    cb(null, true);
  } else {
    cb(new ApiError(400, 'Only PDF files are allowed for resume uploads.'));
  }
};

const uploadImage = multer({
  storage: imageStorage,
  fileFilter: imageFileFilter,
  limits: { fileSize: 5 * 1024 * 1024 },
});

const uploadResume = multer({
  storage: resumeStorage,
  fileFilter: resumeFileFilter,
  limits: { fileSize: 10 * 1024 * 1024 },
});

module.exports = {
  uploadImage,
  uploadResume,
  uploadsRoot,
  sanitizeFilename,
};
