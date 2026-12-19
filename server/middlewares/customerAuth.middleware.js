
const jwt = require("jsonwebtoken");

const customerAuth = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    // Check authorization header
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Customer authentication required!",
      });
    }

    const token = authHeader.split(" ")[1];

    // Verify customer token
    const decoded = jwt.verify(
      token,
      process.env.CUSTOMER_JWT_SECRET
    );

    // Check customer role
    if (decoded.role !== "customer") {
      return res.status(403).json({
        success: false,
        message: "Access denied!",
      });
    }

    req.customer = {
      id: decoded.id,
    };

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token!",
    });
  }
};

module.exports = customerAuth;
