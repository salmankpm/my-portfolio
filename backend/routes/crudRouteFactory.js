const express = require('express');
const { protect } = require('../middleware/authMiddleware');

function buildCrudRouter(controller) {
  const router = express.Router();
  router.get('/', controller.getAll);
  router.post('/', protect, controller.create);
  router.put('/:id', protect, controller.update);
  router.delete('/:id', protect, controller.remove);
  return router;
}

module.exports = buildCrudRouter;
