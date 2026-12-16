const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { getJwtSecret } = require("../config/jwt");

/* Register user */
const registerUser = async (req, res) => {
  try {
    if (!req.body || typeof req.body !== "object") {
      return res.status(400).json({
        message: "Request body is missing or invalid"
      });
    }

    const { name, email, password } = req.body;

    if (
      !name ||
      !email ||
      !password ||
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string"
    ) {
      return res.status(400).json({
        message: "Please fill all fields"
      });
    }

    const trimmedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (!trimmedName || !normalizedEmail) {
      return res.status(400).json({
        message: "Please fill all fields"
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters"
      });
    }

    const existingUser = await User.findOne({ email: normalizedEmail });

    if (existingUser) {
      return res.status(409).json({
        message: "Email already registered"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name: trimmedName,
      email: normalizedEmail,
      password: hashedPassword
    });

    res.status(201).json({
      message: "Registration successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    console.error("Registration error:", error.message || error);
    if (error.code === 11000) {
      const dupField = Object.keys(error.keyPattern || error.keyValue || {})[0];
      if (dupField === "email") {
        return res.status(409).json({
          message: "Email already registered"
        });
      }
      return res.status(409).json({
        message: "An account with these details already exists"
      });
    }
    if (error.name === "ValidationError") {
      const firstMsg = Object.values(error.errors || {})[0]?.message;
      return res.status(400).json({
        message: firstMsg || "Invalid registration details"
      });
    }
    res.status(500).json({
      message: "Registration failed. Please try again."
    });
  }
};

/* Login user */
const loginUser = async (req, res) => {
  try {
    if (!req.body || typeof req.body !== "object") {
      return res.status(400).json({
        message: "Request body is missing or invalid"
      });
    }

    const { email, password } = req.body;

    if (!email || !password || typeof email !== "string" || typeof password !== "string") {
      return res.status(400).json({
        message: "Please enter email and password"
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail) {
      return res.status(400).json({
        message: "Please enter a valid email address"
      });
    }

    const user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      console.warn("LOGIN_AUTH: User lookup failed - no account with email");
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    if (!user.password || typeof user.password !== "string") {
      console.warn("LOGIN_AUTH: User record has no valid password hash");
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    let passwordMatch = false;
    try {
      if (
        user.password.startsWith("$2a$") ||
        user.password.startsWith("$2b$") ||
        user.password.startsWith("$2y$")
      ) {
        passwordMatch = await bcrypt.compare(password, user.password);
      } else {
        // Fallback for legacy passwords with auto-upgrade to bcrypt hash
        passwordMatch = password === user.password;
        if (passwordMatch) {
          user.password = await bcrypt.hash(password, 10);
          await user.save();
        }
      }
    } catch (bcryptErr) {
      console.error("LOGIN_BCRYPT_ERROR:", bcryptErr.message || bcryptErr);
      passwordMatch = false;
    }

    if (!passwordMatch) {
      console.warn("LOGIN_AUTH: Password verification failed");
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const token = jwt.sign(
      {
        userId: user._id.toString()
      },
      getJwtSecret(),
      {
        expiresIn: "7d"
      }
    );

    return res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    console.error("LOGIN_ERROR:", error.message || error);
    return res.status(500).json({
      message: "Login failed. Please try again."
    });
  }
};

/* user profile */
const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    console.error("GetMe error:", error.message || error);
    res.status(500).json({
      message: "Failed to fetch user profile"
    });
  }
};

/* Update profile */
const updateProfile = async (req, res) => {
  try {
    if (!req.body || typeof req.body !== "object") {
      return res.status(400).json({
        message: "Request body is missing or invalid"
      });
    }

    const { name, email } = req.body;

    if (!name || !email || typeof name !== "string" || typeof email !== "string") {
      return res.status(400).json({
        message: "Name and email are required"
      });
    }

    const trimmedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (!trimmedName || !normalizedEmail) {
      return res.status(400).json({
        message: "Name and email are required"
      });
    }

    const existingUser = await User.findOne({
      email: normalizedEmail,
      _id: { $ne: req.userId }
    });

    if (existingUser) {
      return res.status(400).json({
        message: "Email is already being used"
      });
    }

    const user = await User.findByIdAndUpdate(
      req.userId,
      {
        name: trimmedName,
        email: normalizedEmail
      },
      {
        returnDocument: "after",
        runValidators: true
      }
    );

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.json({
      message: "Profile updated successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    console.error("UpdateProfile error:", error.message || error);
    if (error.name === "ValidationError") {
      const firstMsg = Object.values(error.errors || {})[0]?.message;
      return res.status(400).json({
        message: firstMsg || "Invalid profile details"
      });
    }
    res.status(500).json({
      message: "Failed to update profile"
    });
  }
};

/* Change password */
const changePassword = async (req, res) => {
  try {
    if (!req.body || typeof req.body !== "object") {
      return res.status(400).json({
        message: "Request body is missing or invalid"
      });
    }

    const { currentPassword, newPassword } = req.body;

    if (
      !currentPassword ||
      !newPassword ||
      typeof currentPassword !== "string" ||
      typeof newPassword !== "string"
    ) {
      return res.status(400).json({
        message: "All password fields are required"
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        message: "New password must be at least 6 characters"
      });
    }

    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    const passwordMatch = await bcrypt.compare(currentPassword, user.password);

    if (!passwordMatch) {
      return res.status(400).json({
        message: "Current password is incorrect"
      });
    }

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    res.json({
      message: "Password changed successfully"
    });
  } catch (error) {
    console.error("ChangePassword error:", error.message || error);
    res.status(500).json({
      message: "Failed to change password"
    });
  }
};

module.exports = {
  registerUser,
  loginUser,
  getMe,
  updateProfile,
  changePassword
};
