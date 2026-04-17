const express = require('express');
const router = express.Router();
const reservationController = require('../controllers/reservationController');

router.get('/', reservationController.list);
router.post('/', reservationController.create);
router.get('/availability', reservationController.availability);
router.get('/usuario/:usuarioId', reservationController.listByUser);
router.put('/:id', reservationController.update);

module.exports = router;
