const express = require('express');
const router = express.Router();
const { createAppointment } = require('../controllers/appointmentcontroller');

router.post('/', createAppointment);

module.exports = router;
