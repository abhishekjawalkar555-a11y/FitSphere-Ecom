const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try {
    //get token from request header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Access denied no token provided!",
      });
    }
    const token = authHeader.split(" ")[1];

    //verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    //allow only admin
    if (decoded.role !== "admin") {
      return res.status(403).json({
        success: true,
        message: "access denied! admin only",
      });
    }
    req.user = decoded;

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "invalid or expired token",
    });
  }
};

module.exports = authMiddleware;
