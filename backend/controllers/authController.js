const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const env = require('../config/env');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

const signToken = (adminId) => {
  return jwt.sign({ id: adminId }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn,
  });
};

const sendAuthCookie = (res, token) => {
  res.cookie('admin_token', token, {
    httpOnly: true,
    secure: env.nodeEnv === 'production',
    sameSite: env.nodeEnv === 'production' ? 'none' : 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};

// GET /api/auth/setup-status
const getSetupStatus = asyncHandler(async (req, res) => {
  const adminCount = await Admin.countDocuments();
  res.json({
    success: true,
    data: {
      needsSetup: adminCount === 0,
    },
  });
});

// POST /api/auth/setup (Only allowed when no admin exists)
const setupInitialAdmin = asyncHandler(async (req, res) => {
  const adminCount = await Admin.countDocuments();
  if (adminCount > 0) {
    throw new ApiError(403, 'Initial admin setup has already been completed.');
  }

  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    throw new ApiError(400, 'Name, email, and password are required.');
  }
  if (password.length < 8) {
    throw new ApiError(400, 'Password must be at least 8 characters long.');
  }

  const admin = await Admin.create({
    name,
    email,
    password,
    role: 'superadmin',
    lastLoginAt: new Date(),
  });

  const token = signToken(admin._id);
  sendAuthCookie(res, token);

  res.status(201).json({
    success: true,
    message: 'Initial admin account created successfully.',
    data: {
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    },
  });
});

// POST /api/auth/login
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    throw new ApiError(400, 'Email and password are required.');
  }

  const admin = await Admin.findOne({ email: email.toLowerCase().trim() }).select('+password');
  if (!admin) {
    throw new ApiError(401, 'Invalid email or password.');
  }

  const isMatch = await admin.comparePassword(password);
  if (!isMatch) {
    throw new ApiError(401, 'Invalid email or password.');
  }

  admin.lastLoginAt = new Date();
  await admin.save({ validateBeforeSave: false });

  const token = signToken(admin._id);
  sendAuthCookie(res, token);

  res.json({
    success: true,
    message: 'Logged in successfully.',
    data: {
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        lastLoginAt: admin.lastLoginAt,
      },
    },
  });
});

// POST /api/auth/logout
const logout = asyncHandler(async (req, res) => {
  res.clearCookie('admin_token', {
    httpOnly: true,
    secure: env.nodeEnv === 'production',
    sameSite: env.nodeEnv === 'production' ? 'none' : 'lax',
  });
  res.json({
    success: true,
    message: 'Logged out successfully.',
  });
});

// GET /api/auth/me
const getMe = asyncHandler(async (req, res) => {
  res.json({
    success: true,
    data: {
      admin: {
        id: req.admin._id,
        name: req.admin.name,
        email: req.admin.email,
        role: req.admin.role,
        lastLoginAt: req.admin.lastLoginAt,
      },
    },
  });
});

// PUT /api/auth/password
const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword) {
    throw new ApiError(400, 'Current password and new password are required.');
  }
  if (newPassword.length < 8) {
    throw new ApiError(400, 'New password must be at least 8 characters long.');
  }

  const admin = await Admin.findById(req.admin._id).select('+password');
  const isMatch = await admin.comparePassword(currentPassword);
  if (!isMatch) {
    throw new ApiError(401, 'Current password is incorrect.');
  }

  admin.password = newPassword;
  await admin.save();

  res.json({
    success: true,
    message: 'Password updated successfully.',
  });
});

module.exports = {
  getSetupStatus,
  setupInitialAdmin,
  login,
  logout,
  getMe,
  changePassword,
};
