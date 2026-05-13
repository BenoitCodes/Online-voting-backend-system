const express = require('express');
const router = express.Router();
const userController = require('../Controller/userController');

router.post('/signup',userController.signup);
router.post('/',userController.login);
router.post('/logout',userController.logout);

module.exports = router;