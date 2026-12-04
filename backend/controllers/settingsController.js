const SiteSettings = require('../models/SiteSettings');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { persistUploadedFile, safeDeleteUploadedFile } = require('../utils/fileHelper');

// GET /api/settings
const getSettings = asyncHandler(async (req, res) => {
  let settings = await SiteSettings.findOne();
  if (!settings) {
    settings = await SiteSettings.create({});
  }
  res.json({ success: true, data: settings });
});

// PUT /api/settings
const updateSettings = asyncHandler(async (req, res) => {
  let settings = await SiteSettings.findOne();
  if (!settings) settings = new SiteSettings();

  const allowed = [
    'siteTitle',
    'metaDescription',
    'metaKeywords',
    'ogTitle',
    'ogDescription',
    'ogImageUrl',
    'enablePreloader',
    'enableCustomCursor',
    'enable3DHero',
    'contactFormEnabled',
    'footerText',
  ];

  allowed.forEach((key) => {
    if (req.body[key] !== undefined) {
      settings[key] = req.body[key];
    }
  });

  await settings.save();
  res.json({
    success: true,
    message: 'Site settings updated successfully.',
    data: settings,
  });
});

// POST /api/settings/og-image
const uploadOgImage = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new ApiError(400, 'Please select an Open Graph image to upload.');
  }
  let settings = await SiteSettings.findOne();
  if (!settings) settings = new SiteSettings();
  safeDeleteUploadedFile(settings.ogImageUrl);
  settings.ogImageUrl = await persistUploadedFile(req.file, 'images');
  await settings.save();

  res.json({
    success: true,
    message: 'OG image uploaded successfully.',
    data: settings,
  });
});

// DELETE /api/settings/og-image
const deleteOgImage = asyncHandler(async (req, res) => {
  let settings = await SiteSettings.findOne();
  if (!settings) {
    settings = await SiteSettings.create({});
  }

  safeDeleteUploadedFile(settings.ogImageUrl);
  settings.ogImageUrl = '';
  await settings.save();

  res.json({
    success: true,
    message: 'OG image removed.',
    data: settings,
  });
});

module.exports = {
  getSettings,
  updateSettings,
  uploadOgImage,
  deleteOgImage,
};
