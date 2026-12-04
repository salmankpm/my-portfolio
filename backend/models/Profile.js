const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
      default: 'Salman Faris',
    },
    role: {
      type: String,
      required: true,
      trim: true,
      default: 'Full Stack MERN Stack Developer',
    },
    heroHeading: {
      type: String,
      required: true,
      trim: true,
      default: 'Building Digital Experiences That Make an Impact.',
    },
    rotatingRoles: {
      type: [String],
      default: [
        'Full Stack Developer',
        'MERN Stack Developer',
        'Creative Web Developer',
        'Problem Solver',
      ],
    },
    shortIntro: {
      type: String,
      required: true,
      trim: true,
    },
    biography: {
      type: String,
      required: true,
      trim: true,
    },
    careerObjective: {
      type: String,
      trim: true,
      default: '',
    },
    mainInterest: {
      type: String,
      trim: true,
      default: 'Full Stack Web Development',
    },
    interests: {
      type: [String],
      default: [],
    },
    location: {
      type: String,
      trim: true,
      default: 'Koppam, Kerala, India',
    },
    email: {
      type: String,
      trim: true,
      default: '',
    },
    phone: {
      type: String,
      trim: true,
      default: '',
    },
    availabilityText: {
      type: String,
      trim: true,
      default: 'Open to Full-Stack Opportunities & Collaborations',
    },
    profileImageUrl: {
      type: String,
      default: '',
    },
    resumeUrl: {
      type: String,
      default: '',
    },
    resumeFileName: {
      type: String,
      default: '',
    },
    socialLinks: {
      github: { type: String, trim: true, default: '' },
      linkedin: { type: String, trim: true, default: '' },
      twitter: { type: String, trim: true, default: '' },
      instagram: { type: String, trim: true, default: '' },
      website: { type: String, trim: true, default: '' },
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Profile', profileSchema);
