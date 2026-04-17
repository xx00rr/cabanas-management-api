const express = require('express');
const router = express.Router();
const cabanaController = require('../controllers/cabanaController');

router.get('/', cabanaController.list);
router.post('/', cabanaController.create);
router.get('/:id', cabanaController.getById);
router.put('/:id', cabanaController.update);

module.exports = router;
