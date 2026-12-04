const experienceController = require('../controllers/experienceController');
const buildCrudRouter = require('./crudRouteFactory');

module.exports = buildCrudRouter(experienceController);
