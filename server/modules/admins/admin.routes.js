
const express = require("express");
const router = express.Router();

const adminController = require("./admin.controller");
const authMiddleware = require("../../middlewares/auth.middleware");

// Get Logged-in Admin Profile
router.get(
    "/profile",
    authMiddleware,
    adminController.getAdminProfile
);

// Get Dashboard Statistics
router.get(
    "/dashboard-stats",
    authMiddleware,
    adminController.getDashboardStats
);

module.exports = router;
