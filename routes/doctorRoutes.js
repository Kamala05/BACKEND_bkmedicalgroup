const express = require('express');
const router = express.Router();
const { getDoctorsByDepartment } = require('../controllers/doctorController');

router.get('/:deptId', getDoctorsByDepartment);

module.exports = router;
