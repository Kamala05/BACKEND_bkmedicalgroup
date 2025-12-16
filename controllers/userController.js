// controllers/userController.js
const User = require("../models/User");

/* ===================== SIMPLE SIGNUP ===================== */
const signup = async (req, res) => {
  try {
    const { name, email, mobile, password } = req.body;

    // Validation
    // if (!name || !email || !password) {
    //   return res.status(400).json({
    //     success: false,
    //     message: "All fields are required"
    //   });
    // }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already exists"
      });
    }

    // Create user directly without hashing
    const newUser = await User.create({
      name,
      email,
      mobile,
      password, // plain text (for testing only)
      role: "patient"
    });

    return res.status(201).json({
      success: true,
      message: "Signup successful",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        mobile: newUser.mobile,
        role: newUser.role
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = { signup };


/* ===================== SIMPLE LOGIN ===================== */
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required"
      });
    }

    // Check user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User not found"
      });
    }

    // Check password (plain text – as per your signup)
    if (user.password !== password) {
      return res.status(400).json({
        success: false,
        message: "Invalid password"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        mobile: user.mobile,
        role: user.role
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = { signup, login };
