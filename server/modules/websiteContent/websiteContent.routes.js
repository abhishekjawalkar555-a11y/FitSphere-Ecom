
const express = require("express");
const router = express.Router();

const contentController = require("./websiteContent.controller");
const authMiddleware = require("../../middlewares/auth.middleware");
const upload = require("../../middlewares/upload.middleware");

// Public Routes
router.get("/active", contentController.getActiveContent);
router.get("/section/:section", contentController.getContentBySection);

// Admin-only Routes
router.post(
    "/",
    authMiddleware,
    upload.single("image"),
    contentController.createContent
);

router.get("/", authMiddleware, contentController.getAllContent);

router.put(
    "/:id",
    authMiddleware,
    upload.single("image"),
    contentController.updateContent
);

router.delete("/:id", authMiddleware, contentController.deleteContent);

module.exports = router;
