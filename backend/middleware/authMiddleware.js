const jwt = require("jsonwebtoken");
const { getJwtSecret } = require("../config/jwt");

const protect = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Please login first"
      });
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        message: "Authentication token missing"
      });
    }

    const decoded = jwt.verify(token, getJwtSecret());
    if (!decoded || !decoded.userId) {
      return res.status(401).json({
        message: "Invalid or expired token"
      });
    }

    req.userId = decoded.userId;

    next();
  } catch (error) {
    console.warn("AUTH_TOKEN_VERIFY_ERROR:", error.message || error);
    res.status(401).json({
      message: "Invalid or expired token"
    });
  }
};

module.exports = protect;