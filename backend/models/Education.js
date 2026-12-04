const mongoose = require('mongoose');

const educationSchema = new mongoose.Schema(
  {
    institution: {
      type: String,
      required: [true, 'Institution name is required'],
      trim: true,
    },
    title: {
      type: String,
      required: [true, 'Degree or certification title is required'],
      trim: true,
    },
    type: {
      type: String,
      enum: ['Education', 'Training', 'Certification'],
      default: 'Education',
    },
    duration: {
      type: String,
      trim: true,
      default: '',
    },
    status: {
      type: String,
      enum: ['Completed', 'Ongoing'],
      default: 'Completed',
    },
    description: {
      type: String,
      trim: true,
      default: '',
    },
    credentialUrl: {
      type: String,
      trim: true,
      default: '',
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

educationSchema.index({ order: 1, createdAt: -1 });

module.exports = mongoose.model('Education', educationSchema);
