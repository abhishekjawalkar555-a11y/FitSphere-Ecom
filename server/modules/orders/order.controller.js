
const mongoose = require("mongoose");

const customerService = require("../customers/customer.service");
const Product = require("../products/product.model");
const orderService = require("./order.service");

// Generate Order Number
const generateOrderNumber = () => {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const randomNumber = Math.floor(1000 + Math.random() * 9000);

  return `FIT-${date}-${randomNumber}`;
};

// Create Customer Order
const createOrder = async (req, res, next) => {
  try {
    const { productId, quantity, deliveryAddress, paymentMethod } = req.body;

    if (!productId || !quantity || !deliveryAddress || !paymentMethod) {
      return res.status(400).json({
        success: false,
        message: "All order fields are required!",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID!",
      });
    }

    if (!Number.isInteger(Number(quantity)) || Number(quantity) < 1) {
      return res.status(400).json({
        success: false,
        message: "Quantity must be a positive integer!",
      });
    }

    if (!["Demo Payment", "Cash on Delivery"].includes(paymentMethod)) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment method!",
      });
    }

    // Find logged-in customer
    const customer = await customerService.findCustomerById(req.customer.id);

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found!",
      });
    }

    // Find product and check availability
    const product = await Product.findById(productId);

    if (!product || !product.isActive) {
      return res.status(404).json({
        success: false,
        message: "Product is not available!",
      });
    }

    // Calculate total using database price
    const unitPrice = product.price;
    const totalAmount = Number((unitPrice * Number(quantity)).toFixed(2));

    const order = await orderService.createOrder({
      orderNumber: generateOrderNumber(),
      customer: customer._id,
      product: product._id,
      quantity: Number(quantity),
      unitPrice,
      totalAmount,
      customerName: customer.name,
      customerEmail: customer.email,
      customerPhone: customer.phone,
      deliveryAddress: deliveryAddress.trim(),
      paymentMethod,
      paymentStatus:
        paymentMethod === "Demo Payment" ? "Completed" : "Not Required",
      orderStatus: "Confirmed",
    });

    res.status(201).json({
      success: true,
      message: "Order placed successfully!",
      order,
    });
  } catch (error) {
    next(error);
  }
};

// Get Customer's Own Orders
const getMyOrders = async (req, res, next) => {
  try {
    const orders = await orderService.getCustomerOrders(req.customer.id);

    res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (error) {
    next(error);
  }
};

// Get Single Order for Customer
const getMyOrderById = async (req, res, next) => {
  try {
    const order = await orderService.getOrderById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found!",
      });
    }

    if (order.customer._id.toString() !== req.customer.id) {
      return res.status(403).json({
        success: false,
        message: "You cannot access this order!",
      });
    }

    res.status(200).json({
      success: true,
      order,
    });
  } catch (error) {
    next(error);
  }
};

// Admin: Get All Orders
const getAllOrders = async (req, res, next) => {
  try {
    const orders = await orderService.getAllOrders();

    res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (error) {
    next(error);
  }
};

// Admin: Get Single Order
const getOrderById = async (req, res, next) => {
  try {
    const order = await orderService.getOrderById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found!",
      });
    }

    res.status(200).json({
      success: true,
      order,
    });
  } catch (error) {
    next(error);
  }
};

// Admin: Update Order Status
const updateOrderStatus = async (req, res, next) => {
  try {
    const { paymentStatus, orderStatus } = req.body;

    const updateData = {};

    if (paymentStatus !== undefined) {
      const validPaymentStatuses = [
        "Pending",
        "Completed",
        "Not Required",
        "Failed",
        "Refunded",
      ];

      if (!validPaymentStatuses.includes(paymentStatus)) {
        return res.status(400).json({
          success: false,
          message: "Invalid payment status!",
        });
      }

      updateData.paymentStatus = paymentStatus;
    }

    if (orderStatus !== undefined) {
      const validOrderStatuses = [
        "Confirmed",
        "Processing",
        "Delivered",
        "Cancelled",
      ];

      if (!validOrderStatuses.includes(orderStatus)) {
        return res.status(400).json({
          success: false,
          message: "Invalid order status!",
        });
      }

      updateData.orderStatus = orderStatus;
    }

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Provide a payment status or order status!",
      });
    }

    const order = await orderService.updateOrder(
      req.params.id,
      updateData
    );

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found!",
      });
    }

    res.status(200).json({
      success: true,
      message: "Order status updated successfully!",
      order,
    });
  } catch (error) {
    next(error);
  }
};

// Admin: Delete Order
const deleteOrder = async (req, res, next) => {
  try {
    const order = await orderService.deleteOrder(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found!",
      });
    }

    res.status(200).json({
      success: true,
      message: "Order deleted successfully!",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createOrder,
  getMyOrders,
  getMyOrderById,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
  deleteOrder,
};
