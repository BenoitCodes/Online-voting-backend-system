const express = require('express');
const router = express.Router();
const authMiddleware = require('../Middleware/authMiddleware');
const votingController = require('../Controller/votingController');

router.post('/',authMiddleware,votingController.voting);

module.exports = router;