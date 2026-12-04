const ApiError = require('./ApiError');
const asyncHandler = require('./asyncHandler');

function createCrudHandlers(Model, resourceName, options = {}) {
  const { sort = { order: 1, createdAt: -1 }, pickFields = null } = options;

  const filterPayload = (body) => {
    if (!pickFields) return body;
    const payload = {};
    pickFields.forEach((field) => {
      if (body[field] !== undefined) payload[field] = body[field];
    });
    return payload;
  };

  const getAll = asyncHandler(async (req, res) => {
    const items = await Model.find().sort(sort);
    res.json({ success: true, data: items });
  });

  const create = asyncHandler(async (req, res) => {
    const payload = filterPayload(req.body);
    if (payload.order === undefined) {
      const maxDoc = await Model.findOne().sort({ order: -1 }).select('order');
      payload.order = maxDoc ? maxDoc.order + 1 : 1;
    }
    const item = await Model.create(payload);
    res.status(201).json({
      success: true,
      message: `${resourceName} created successfully.`,
      data: item,
    });
  });

  const update = asyncHandler(async (req, res) => {
    const payload = filterPayload(req.body);
    const item = await Model.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
    });
    if (!item) {
      throw new ApiError(404, `${resourceName} not found.`);
    }
    res.json({
      success: true,
      message: `${resourceName} updated successfully.`,
      data: item,
    });
  });

  const remove = asyncHandler(async (req, res) => {
    const item = await Model.findByIdAndDelete(req.params.id);
    if (!item) {
      throw new ApiError(404, `${resourceName} not found.`);
    }
    res.json({
      success: true,
      message: `${resourceName} deleted successfully.`,
    });
  });

  return { getAll, create, update, remove };
}

module.exports = createCrudHandlers;
