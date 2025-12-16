const Appointment = require('../models/Appointment');

const createAppointment = async (req, res) => {
  try {
    const appointmentId = 'AP' + Date.now().toString(36).toUpperCase();

    const { terms, ...appointmentData } = req.body;

    const appointment = new Appointment({
     ...appointmentData,
      appointmentId
    });

    await appointment.save();

    res.status(201).json({
      message: 'Appointment booked successfully',
      appointmentId
    });

  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};


module.exports = { createAppointment };