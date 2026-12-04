const Skill = require('../models/Skill');
const createCrudHandlers = require('../utils/crudFactory');

module.exports = createCrudHandlers(Skill, 'Skill', {
  sort: { order: 1, createdAt: 1 },
  pickFields: ['name', 'category', 'proficiency', 'iconKey', 'description', 'order'],
});
