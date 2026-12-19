
const express = require("express");
const router = express.Router();

const orderController = require("./order.controller");
const customerAuth = require("../../middlewares/customerAuth.middleware");
const authMiddleware = require("../../middlewares/auth.middleware");

// Customer Routes
router.post("/", customerAuth, orderController.createOrder);

router.get("/my-orders", customerAuth, orderController.getMyOrders);

router.get("/my-orders/:id", customerAuth, orderController.getMyOrderById);

// Admin Routes
router.get("/", authMiddleware, orderController.getAllOrders);

router.get("/:id", authMiddleware, orderController.getOrderById);

router.patch(
  "/:id/status",
  authMiddleware,
  orderController.updateOrderStatus
);

router.delete("/:id", authMiddleware, orderController.deleteOrder);

module.exports = router;
