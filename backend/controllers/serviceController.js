const Service = require('../models/Service');
const createCrudHandlers = require('../utils/crudFactory');

module.exports = createCrudHandlers(Service, 'Service', {
  sort: { order: 1, createdAt: 1 },
  pickFields: ['title', 'description', 'iconKey', 'features', 'isActive', 'order'],
});
