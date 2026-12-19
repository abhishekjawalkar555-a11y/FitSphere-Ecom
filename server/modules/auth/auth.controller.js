const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const adminService = require("../admins/admin.service");

//admin login
const adminLogin = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    //check required fields
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "email and password are required!",
      });
    }

    //find admin
    const admin = await adminService.findAdminByEmail(email);

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "invalid email or password!",
      });
    }

    //verify password
    const isMatch = await bcrypt.compare(password, admin.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "invalid email or password",
      });
    }

    //generate jwt token
    const token = jwt.sign(
      {
        id: admin._id,
        email: admin.email,
        role: "admin",
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      },
    );
    res.status(200).json({
      success: true,
      message: "Admin login successful!",
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
      },
    });
  } catch (error) {
    next(error);
  }
};
module.exports = {
  adminLogin,
};
