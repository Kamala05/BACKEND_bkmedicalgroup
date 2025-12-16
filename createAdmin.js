const mongoose = require("mongoose");
const User = require("./models/User");
require("dotenv").config();

mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("MongoDB error:", err));

async function createAdmin() {
  const adminExists = await User.findOne({ role: "admin" });

  if (adminExists) {
    console.log("❌ Admin already exists");
    process.exit();
  }

  const admin = new User({
    name: "Admin",
    email: "admin@gmail.com",
    password: "Admin@123",
    role: "admin"
  });

  await admin.save();
  console.log("✅ Admin created successfully");
  process.exit();
}

createAdmin();
