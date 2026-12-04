const mongoose = require('mongoose');

const siteSettingsSchema = new mongoose.Schema(
  {
    siteTitle: {
      type: String,
      trim: true,
      default: 'Salman Faris | Full Stack MERN Developer',
    },
    metaDescription: {
      type: String,
      trim: true,
      default:
        'Portfolio of Salman Faris, a Full Stack MERN Stack Developer from Koppam, Kerala, India building modern, responsive, and scalable web applications.',
    },
    metaKeywords: {
      type: String,
      trim: true,
      default:
        'Salman Faris, MERN Stack Developer, Full Stack Developer, React.js, Node.js, Express.js, MongoDB, Portfolio',
    },
    ogTitle: {
      type: String,
      trim: true,
      default: 'Salman Faris — Full Stack MERN Developer',
    },
    ogDescription: {
      type: String,
      trim: true,
      default:
        'Building Digital Experiences That Make an Impact. Explore projects, skills, and services by Salman Faris.',
    },
    ogImageUrl: {
      type: String,
      default: '',
    },
    enablePreloader: {
      type: Boolean,
      default: true,
    },
    enableCustomCursor: {
      type: Boolean,
      default: true,
    },
    enable3DHero: {
      type: Boolean,
      default: true,
    },
    contactFormEnabled: {
      type: Boolean,
      default: true,
    },
    footerText: {
      type: String,
      trim: true,
      default: 'Crafted with precision by Salman Faris.',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('SiteSettings', siteSettingsSchema);
