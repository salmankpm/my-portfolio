const Profile = require('../models/Profile');
const Project = require('../models/Project');
const Skill = require('../models/Skill');
const Experience = require('../models/Experience');
const Education = require('../models/Education');
const Service = require('../models/Service');
const SiteSettings = require('../models/SiteSettings');
const asyncHandler = require('../utils/asyncHandler');

// GET /api/portfolio
const getFullPortfolio = asyncHandler(async (req, res) => {
  const [profile, projects, skills, experiences, education, services, settings] =
    await Promise.all([
      Profile.findOne().lean(),
      Project.find().sort({ order: 1, createdAt: -1 }).lean(),
      Skill.find().sort({ order: 1, createdAt: 1 }).lean(),
      Experience.find().sort({ order: 1, createdAt: -1 }).lean(),
      Education.find().sort({ order: 1, createdAt: -1 }).lean(),
      Service.find({ isActive: true }).sort({ order: 1, createdAt: 1 }).lean(),
      SiteSettings.findOne().lean(),
    ]);

  res.json({
    success: true,
    data: {
      profile,
      projects,
      skills,
      experiences,
      education,
      services,
      settings,
    },
  });
});

module.exports = { getFullPortfolio };
