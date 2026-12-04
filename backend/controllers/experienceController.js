const Experience = require('../models/Experience');
const createCrudHandlers = require('../utils/crudFactory');

module.exports = createCrudHandlers(Experience, 'Experience', {
  sort: { order: 1, createdAt: -1 },
  pickFields: [
    'company',
    'location',
    'position',
    'duration',
    'status',
    'description',
    'responsibilities',
    'technologies',
    'order',
  ],
});
