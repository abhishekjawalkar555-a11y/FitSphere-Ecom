
const Customer = require("../customers/customer.model");

// Register a new customer
const createCustomer = async (customerData) => {
  const customer = await Customer.create(customerData);
  return customer;
};

// Find customer by email
const findCustomerByEmail = async (email) => {
  return await Customer.findOne({ email }).select("+password");
};

// Find customer by ID
const findCustomerById = async (customerId) => {
  return await Customer.findById(customerId);
};

// Update customer profile
const updateCustomer = async (customerId, updateData) => {
  return await Customer.findByIdAndUpdate(customerId, updateData, {
    new: true,
    runValidators: true,
  });
};

module.exports = {
  createCustomer,
  findCustomerByEmail,
  findCustomerById,
  updateCustomer,
};
