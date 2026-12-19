const express = require("express");
const router = express.Router();

const productController = require("./product.controller");
const authMiddleware = require("../../middlewares/auth.middleware");
const upload = require("../../middlewares/upload.middleware");

// Public Routes
router.get("/", productController.getAllProducts);
router.get("/:id", productController.getProductById);

// Admin-only Routes
router.post(
  "/",
  authMiddleware,
  upload.array("images", 5),
  productController.createProduct,
);

router.put(
  "/:id",
  authMiddleware,
  upload.array("images", 5),
  productController.updateProduct,
);

router.delete("/:id", authMiddleware, productController.deleteProduct);

module.exports = router;
