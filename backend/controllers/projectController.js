const Project = require('../models/Project');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { persistUploadedFile } = require('../utils/fileHelper');

const slugify = (text) =>
  text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

// GET /api/projects
const getProjects = asyncHandler(async (req, res) => {
  const { category } = req.query;
  const filter = {};
  if (category && category !== 'All' && category !== 'All Projects') {
    filter.$or = [{ category }, { techStack: category }];
  }
  const projects = await Project.find(filter).sort({ order: 1, createdAt: -1 });
  res.json({ success: true, data: projects });
});

// GET /api/projects/:idOrSlug
const getProjectByIdOrSlug = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const isObjectId = /^[0-9a-fA-F]{24}$/.test(id);
  const project = isObjectId
    ? await Project.findById(id)
    : await Project.findOne({ slug: id });

  if (!project) {
    throw new ApiError(404, 'Project not found.');
  }
  res.json({ success: true, data: project });
});

// POST /api/projects
const createProject = asyncHandler(async (req, res) => {
  const {
    title,
    shortDescription,
    description,
    category,
    techStack,
    highlights,
    thumbnailUrl,
    githubUrl,
    liveUrl,
    featured,
    status,
  } = req.body;

  if (!title || !shortDescription || !description) {
    throw new ApiError(400, 'Title, short description, and description are required.');
  }

  let baseSlug = slugify(title);
  if (!baseSlug) baseSlug = `project-${Date.now()}`;
  let slug = baseSlug;
  let suffix = 1;
  while (await Project.exists({ slug })) {
    slug = `${baseSlug}-${suffix++}`;
  }

  const maxOrderDoc = await Project.findOne().sort({ order: -1 }).select('order');
  const nextOrder = maxOrderDoc ? maxOrderDoc.order + 1 : 1;

  const project = await Project.create({
    title,
    slug,
    shortDescription,
    description,
    category: category || 'MERN Stack',
    techStack: Array.isArray(techStack)
      ? techStack
      : typeof techStack === 'string'
        ? techStack.split(',').map((s) => s.trim()).filter(Boolean)
        : [],
    highlights: Array.isArray(highlights)
      ? highlights
      : typeof highlights === 'string'
        ? highlights.split('\n').map((s) => s.trim()).filter(Boolean)
        : [],
    thumbnailUrl: thumbnailUrl || '',
    githubUrl: githubUrl || '',
    liveUrl: liveUrl || '',
    featured: Boolean(featured),
    status: status || 'Completed',
    order: nextOrder,
  });

  res.status(201).json({
    success: true,
    message: 'Project created successfully.',
    data: project,
  });
});

// PUT /api/projects/:id
const updateProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) throw new ApiError(404, 'Project not found.');

  const fields = [
    'title',
    'shortDescription',
    'description',
    'category',
    'thumbnailUrl',
    'githubUrl',
    'liveUrl',
    'featured',
    'status',
    'order',
  ];

  fields.forEach((f) => {
    if (req.body[f] !== undefined) project[f] = req.body[f];
  });

  if (req.body.techStack !== undefined) {
    project.techStack = Array.isArray(req.body.techStack)
      ? req.body.techStack
      : String(req.body.techStack)
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);
  }

  if (req.body.highlights !== undefined) {
    project.highlights = Array.isArray(req.body.highlights)
      ? req.body.highlights
      : String(req.body.highlights)
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean);
  }

  await project.save();
  res.json({
    success: true,
    message: 'Project updated successfully.',
    data: project,
  });
});

// DELETE /api/projects/:id
const deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findByIdAndDelete(req.params.id);
  if (!project) throw new ApiError(404, 'Project not found.');
  res.json({
    success: true,
    message: 'Project deleted successfully.',
  });
});

// PATCH /api/projects/reorder
const reorderProjects = asyncHandler(async (req, res) => {
  const { orderedIds } = req.body;
  if (!Array.isArray(orderedIds) || orderedIds.length === 0) {
    throw new ApiError(400, 'orderedIds array is required.');
  }

  const bulkOps = orderedIds.map((id, idx) => ({
    updateOne: {
      filter: { _id: id },
      update: { $set: { order: idx + 1 } },
    },
  }));

  await Project.bulkWrite(bulkOps);
  const projects = await Project.find().sort({ order: 1, createdAt: -1 });
  res.json({
    success: true,
    message: 'Projects reordered successfully.',
    data: projects,
  });
});

// POST /api/projects/upload-thumbnail
const uploadProjectThumbnail = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new ApiError(400, 'Please upload a project thumbnail image.');
  }
  const url = await persistUploadedFile(req.file, 'images');
  res.json({
    success: true,
    message: 'Thumbnail uploaded.',
    data: { url },
  });
});

module.exports = {
  getProjects,
  getProjectByIdOrSlug,
  createProject,
  updateProject,
  deleteProject,
  reorderProjects,
  uploadProjectThumbnail,
};
