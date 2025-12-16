const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  dept: String,
  doctor: String,
  apptDate: String,
  apptTime: String,
  patientName: String,
  patientAge: Number,
  patientMobile: String,
  patientEmail: String,
  reason: String,
  appointmentId: String
}, { timestamps: true });

module.exports = mongoose.model('Appointment', appointmentSchema);
