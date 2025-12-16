const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Connect DB
mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => console.log("MongoDB Error", err));

// Routes
const userRoutes = require("./routes/userRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");
const departmentRoutes = require('./routes/departmentRoutes');
app.use('/api/departments', departmentRoutes);

app.use("/api/user", userRoutes);
app.use("/api/appointments", appointmentRoutes);
// server.js
app.use("/api/user", require("./routes/userRoutes"));
app.use('/api/departments', require('./routes/departmentRoutes'));
app.use('/api/doctors', require('./routes/doctorRoutes'));


app.listen(5000, () => console.log("Server running on port 5000"));
