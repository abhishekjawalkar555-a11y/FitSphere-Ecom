
const express = require("express");
const router = express.Router();

const enquiryController = require("./enquiry.controller");
const authMiddleware = require("../../middlewares/auth.middleware");

// Public Route
router.post("/", enquiryController.createEnquiry);

// Admin-only Routes
router.get("/", authMiddleware, enquiryController.getAllEnquiries);
router.get("/:id", authMiddleware, enquiryController.getEnquiryById);
router.put("/:id/status", authMiddleware, enquiryController.updateEnquiryStatus);
router.delete("/:id", authMiddleware, enquiryController.deleteEnquiry);

module.exports = router;
