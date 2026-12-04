const express = require('express');
const { getFullPortfolio } = require('../controllers/portfolioController');

const router = express.Router();

router.get('/', getFullPortfolio);

module.exports = router;
