const educationController = require('../controllers/educationController');
const buildCrudRouter = require('./crudRouteFactory');

module.exports = buildCrudRouter(educationController);
