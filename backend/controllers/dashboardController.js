const Project = require('../models/Project');
const Skill = require('../models/Skill');
const Experience = require('../models/Experience');
const Education = require('../models/Education');
const Service = require('../models/Service');
const ContactMessage = require('../models/ContactMessage');
const asyncHandler = require('../utils/asyncHandler');

// GET /api/dashboard/stats
const getDashboardStats = asyncHandler(async (req, res) => {
  const [
    totalProjects,
    featuredProjects,
    totalSkills,
    configuredSkillProficiencies,
    totalExperiences,
    totalEducation,
    totalServices,
    totalMessages,
    unreadMessages,
    recentMessages,
    recentProjects,
    projectsByCategory,
    skillsByCategory,
  ] = await Promise.all([
    Project.countDocuments(),
    Project.countDocuments({ featured: true }),
    Skill.countDocuments(),
    Skill.countDocuments({ proficiency: { $ne: null } }),
    Experience.countDocuments(),
    Education.countDocuments(),
    Service.countDocuments(),
    ContactMessage.countDocuments(),
    ContactMessage.countDocuments({ isRead: false }),
    ContactMessage.find().sort({ createdAt: -1 }).limit(5).lean(),
    Project.find().sort({ order: 1, createdAt: -1 }).limit(5).lean(),
    Project.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]),
    Skill.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]),
  ]);

  res.json({
    success: true,
    data: {
      counts: {
        projects: totalProjects,
        featuredProjects,
        skills: totalSkills,
        configuredSkillProficiencies,
        experiences: totalExperiences,
        education: totalEducation,
        services: totalServices,
        messages: totalMessages,
        unreadMessages,
      },
      charts: {
        projectsByCategory: projectsByCategory.map((item) => ({
          label: item._id,
          count: item.count,
        })),
        skillsByCategory: skillsByCategory.map((item) => ({
          label: item._id,
          count: item.count,
        })),
      },
      recentMessages,
      recentProjects,
    },
  });
});

module.exports = { getDashboardStats };
