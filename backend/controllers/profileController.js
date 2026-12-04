const Profile = require('../models/Profile');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { persistUploadedFile, safeDeleteUploadedFile } = require('../utils/fileHelper');

// GET /api/profile
const getProfile = asyncHandler(async (req, res) => {
  let profile = await Profile.findOne();
  if (!profile) {
    profile = await Profile.create({
      shortIntro:
        'I am Salman Faris, a passionate Full Stack MERN Stack Developer interested in creating modern, responsive, and user-friendly web applications.',
      biography: 'Full Stack MERN Stack Developer from Koppam, Kerala, India.',
    });
  }
  res.json({ success: true, data: profile });
});

// PUT /api/profile
const updateProfile = asyncHandler(async (req, res) => {
  let profile = await Profile.findOne();
  if (!profile) {
    profile = new Profile();
  }

  const allowedFields = [
    'fullName',
    'role',
    'heroHeading',
    'rotatingRoles',
    'shortIntro',
    'biography',
    'careerObjective',
    'mainInterest',
    'interests',
    'location',
    'email',
    'phone',
    'availabilityText',
    'socialLinks',
  ];

  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) {
      profile[field] = req.body[field];
    }
  });

  await profile.save();
  res.json({
    success: true,
    message: 'Profile updated successfully.',
    data: profile,
  });
});

// POST /api/profile/avatar
const uploadProfileImage = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new ApiError(400, 'Please select an image file to upload.');
  }

  let profile = await Profile.findOne();
  if (!profile) profile = new Profile({ shortIntro: 'Developer', biography: 'Developer' });

  safeDeleteUploadedFile(profile.profileImageUrl);
  profile.profileImageUrl = await persistUploadedFile(req.file, 'images');
  await profile.save();

  res.json({
    success: true,
    message: 'Profile image uploaded successfully.',
    data: profile,
  });
});

// DELETE /api/profile/avatar
const deleteProfileImage = asyncHandler(async (req, res) => {
  const profile = await Profile.findOne();
  if (!profile) throw new ApiError(404, 'Profile not found.');

  safeDeleteUploadedFile(profile.profileImageUrl);
  profile.profileImageUrl = '';
  await profile.save();

  res.json({
    success: true,
    message: 'Profile image removed.',
    data: profile,
  });
});

// POST /api/profile/resume
const uploadResumeFile = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new ApiError(400, 'Please select a PDF file to upload.');
  }

  let profile = await Profile.findOne();
  if (!profile) profile = new Profile({ shortIntro: 'Developer', biography: 'Developer' });

  safeDeleteUploadedFile(profile.resumeUrl);
  profile.resumeUrl = await persistUploadedFile(req.file, 'resumes');
  profile.resumeFileName = req.file.originalname;
  await profile.save();

  res.json({
    success: true,
    message: 'Resume PDF uploaded successfully.',
    data: profile,
  });
});

// DELETE /api/profile/resume
const deleteResumeFile = asyncHandler(async (req, res) => {
  const profile = await Profile.findOne();
  if (!profile) throw new ApiError(404, 'Profile not found.');

  safeDeleteUploadedFile(profile.resumeUrl);
  profile.resumeUrl = '';
  profile.resumeFileName = '';
  await profile.save();

  res.json({
    success: true,
    message: 'Resume removed.',
    data: profile,
  });
});

module.exports = {
  getProfile,
  updateProfile,
  uploadProfileImage,
  deleteProfileImage,
  uploadResumeFile,
  deleteResumeFile,
};
