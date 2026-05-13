const express = require('express');
const router = express.Router();
const reportController = require('../Controller/reportController');

router.get('/',reportController.report);

module.exports = router;