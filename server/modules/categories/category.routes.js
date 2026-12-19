
const express = require("express");
const router = express.Router();

const categoryController = require("./category.controller");
const authMiddleware = require("../../middlewares/auth.middleware");
const upload = require("../../middlewares/upload.middleware");

// Public Route
router.get("/active", categoryController.getActiveCategories);

// Admin-only Routes
router.post(
    "/",
    authMiddleware,
    upload.single("image"),
    categoryController.createCategory
);

router.get("/", authMiddleware, categoryController.getAllCategories);

router.get("/:id", authMiddleware, categoryController.getCategoryById);

router.put(
    "/:id",
    authMiddleware,
    upload.single("image"),
    categoryController.updateCategory
);

router.delete("/:id", authMiddleware, categoryController.deleteCategory);

module.exports = router;
