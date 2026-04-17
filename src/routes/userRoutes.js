const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.get('/', userController.list);
router.put('/:id/role', userController.updateRole);

module.exports = router;
