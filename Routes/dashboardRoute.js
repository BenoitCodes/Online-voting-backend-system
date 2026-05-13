const express = require('express');
const router = express.Router();
const authMiddleware = require('../Middleware/authMiddleware');
const dashboardController = require('../Controller/dashboardController');

router.get('/',authMiddleware,dashboardController.dashboard);

module.exports = router;