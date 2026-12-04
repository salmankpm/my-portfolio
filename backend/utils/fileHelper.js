const fs = require('fs');
const path = require('path');
const { uploadsRoot, sanitizeFilename } = require('../middleware/uploadMiddleware');
const UploadAsset = require('../models/UploadAsset');

/**
 * Persists an uploaded Multer file either from disk (local) or memory buffer (serverless -> MongoDB).
 */
async function persistUploadedFile(file, folder = 'images') {
  if (!file) return '';

  if (file.filename && !file.buffer) {
    return `/uploads/${folder}/${file.filename}`;
  }

  const safeName = sanitizeFilename(file.originalname || `${folder}.bin`);
  const asset = await UploadAsset.create({
    filename: safeName,
    mimeType: file.mimetype || 'application/octet-stream',
    data: file.buffer,
  });

  return `/uploads/assets/${asset._id}/${safeName}`;
}

/**
 * Safely deletes a previously uploaded file under `/uploads/` (disk or MongoDB UploadAsset).
 */
function safeDeleteUploadedFile(fileUrl) {
  if (!fileUrl || !fileUrl.startsWith('/uploads/')) return;

  if (fileUrl.startsWith('/uploads/assets/')) {
    const parts = fileUrl.replace('/uploads/assets/', '').split('/');
    const assetId = parts[0];
    if (/^[0-9a-fA-F]{24}$/.test(assetId)) {
      UploadAsset.findByIdAndDelete(assetId).catch(() => {});
    }
    return;
  }

  const rel = fileUrl.replace(/^\/uploads\//, '');
  const fullPath = path.join(uploadsRoot, rel);
  if (fullPath.startsWith(uploadsRoot) && fs.existsSync(fullPath)) {
    fs.unlink(fullPath, () => {});
  }
}

module.exports = { persistUploadedFile, safeDeleteUploadedFile };
