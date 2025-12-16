const Department = require('../models/Department');

const getDepartments = async (req, res) => {
  try {
    const departments = await Department.find();
    res.json(departments);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getDepartments};