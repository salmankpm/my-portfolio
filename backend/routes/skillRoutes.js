const skillController = require('../controllers/skillController');
const buildCrudRouter = require('./crudRouteFactory');

module.exports = buildCrudRouter(skillController);
