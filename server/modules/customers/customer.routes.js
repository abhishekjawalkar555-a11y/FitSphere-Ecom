
const express = require("express");
const router = express.Router();

const customerController = require("./customer.controller");
const customerAuth = require("../../middlewares/customerAuth.middleware");
const orderController = require("../orders/order.controller");

// Public routes
router.post("/register", customerController.registerCustomer);
router.post("/login", customerController.customerLogin);

// Protected customer routes
router.get("/profile", customerAuth, customerController.getCustomerProfile);
router.put("/profile", customerAuth, customerController.updateCustomerProfile);

// Customer Orders
router.get("/orders", customerAuth, orderController.getMyOrders);

module.exports = router;
