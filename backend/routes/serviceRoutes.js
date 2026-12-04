const serviceController = require('../controllers/serviceController');
const buildCrudRouter = require('./crudRouteFactory');

module.exports = buildCrudRouter(serviceController);
