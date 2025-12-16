const Doctor = require('../models/Doctor');

const getDoctorsByDepartment = async (req, res) => {
  try {
    const doctors = await Doctor.find({ department: req.params.deptId });
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getDoctorsByDepartment = getDoctorsByDepartment;