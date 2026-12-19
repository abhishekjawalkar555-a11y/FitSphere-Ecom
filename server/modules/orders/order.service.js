
const Order = require("./order.model");

// Create Order
const createOrder = async (orderData) => {
  return await Order.create(orderData);
};

// Get All Orders
const getAllOrders = async () => {
  return await Order.find()
    .populate("customer", "name email phone")
    .populate("product", "name price images")
    .sort({ createdAt: -1 });
};

// Get Order By ID
const getOrderById = async (id) => {
  return await Order.findById(id)
    .populate("customer", "name email phone")
    .populate("product", "name price images");
};

// Get Customer Orders
const getCustomerOrders = async (customerId) => {
  return await Order.find({ customer: customerId })
    .populate("product", "name price images")
    .sort({ createdAt: -1 });
};

// Update Order
const updateOrder = async (id, updateData) => {
  return await Order.findByIdAndUpdate(
    id,
    {
      $set: updateData,
    },
    {
      new: true,
      runValidators: true,
    }
  );
};

// Delete Order
const deleteOrder = async (id) => {
  return await Order.findByIdAndDelete(id);
};

module.exports = {
  createOrder,
  getAllOrders,
  getOrderById,
  getCustomerOrders,
  updateOrder,
  deleteOrder,
};
