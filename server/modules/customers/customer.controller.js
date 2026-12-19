const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const customerService = require("./customer.service");

//Register a new customer
const registerCustomer = async (req, res, next) => {
  try {
    const { name, email, password, phone, address } = req.body;

    if (!name || !email || !password || !phone || !address) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters long",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existingCustomer =
      await customerService.findCustomerByEmail(normalizedEmail);
    if (existingCustomer) {
      return res.status(400).json({
        success: false,
        message: "Customer with this email already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const customer = await customerService.createCustomer({
      name,
      email: normalizedEmail,
      password: hashedPassword,
      phone,
      address,
    });

    res.status(201).json({
      success: true,
      message: "Customer registered successfully",
      customer: {
        id: customer._id,
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
        address: customer.address,
      },
    });
  } catch (error) {
    next(error);
  }
};

//Customer login
const customerLogin = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const customer = await customerService.findCustomerByEmail(
      email.trim().toLowerCase(),
    );
    if (!customer) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const isMatch = await bcrypt.compare(password, customer.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const token = jwt.sign(
      {
        id: customer._id,
        email: customer.email,
        role: "customer",
      },
      process.env.CUSTOMER_JWT_SECRET,
      { expiresIn: "1d" },
    );
    res.status(200).json({
      success: true,
      message: "Customer logged in successfully",
      token,
      customer: {
        id: customer._id,
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
        address: customer.address,
      },
    });
  } catch (error) {
    next(error);
  }
};

//get customer profile
const getCustomerProfile = async (req, res, next) => {
  try {
    const customer = await customerService.findCustomerById(req.customer.id);
    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found",
      });
    }
    res.status(200).json({
      success: true,
      customer,
    });
  } catch (error) {
    next(error);
  }
};

//update customer profile
const updateCustomerProfile = async (req, res, next) => {
  try {
    const { name, email, phone, address, password } = req.body;

    const updateData = {};
    if (name !== undefined) updateData.name = name;
    if (phone !== undefined) updateData.phone = phone;
    if (address !== undefined) updateData.address = address;
    if (password) {
      if (password.length < 6) {
        return res.status(400).json({
          success: false,
          message: "Password must be at least 6 characters long",
        });
      }

      updateData.password = await bcrypt.hash(password, 10);
    }

    const customer = await customerService.updateCustomer(
      req.customer.id,
      updateData,
    );
    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Customer profile updated successfully",
      customer,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  registerCustomer,
  customerLogin,
  getCustomerProfile,
  updateCustomerProfile,
};
