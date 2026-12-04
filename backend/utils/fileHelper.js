const fs = require('fs');
const path = require('path');
const { uploadsRoot } = require('../middleware/uploadMiddleware');

/**
 * Safely deletes a previously uploaded file under `/uploads/` if it exists on disk.
 */
function safeDeleteUploadedFile(fileUrl) {
  if (!fileUrl || !fileUrl.startsWith('/uploads/')) return;
  const rel = fileUrl.replace(/^\/uploads\//, '');
  const fullPath = path.join(uploadsRoot, rel);
  if (fullPath.startsWith(uploadsRoot) && fs.existsSync(fullPath)) {
    fs.unlink(fullPath, () => {});
  }
}

module.exports = { safeDeleteUploadedFile };
