const Education = require('../models/Education');
const createCrudHandlers = require('../utils/crudFactory');

module.exports = createCrudHandlers(Education, 'Education entry', {
  sort: { order: 1, createdAt: -1 },
  pickFields: [
    'institution',
    'title',
    'type',
    'duration',
    'status',
    'description',
    'credentialUrl',
    'order',
  ],
});
