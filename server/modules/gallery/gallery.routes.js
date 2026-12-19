const express = require("express");
const router = express.Router();

const galleryController = require("./gallery.controller");
const authMiddleware = require("../../middlewares/auth.middleware");
const upload = require("../../middlewares/upload.middleware");

// Public Route
router.get("/active", galleryController.getActiveGalleryItems);

// Admin-only Routes
router.post(
    "/",
    authMiddleware,
    upload.single("image"),
    galleryController.createGalleryItem
);

router.get("/", authMiddleware, galleryController.getAllGalleryItems);

router.get("/:id", authMiddleware, galleryController.getGalleryItemById);

router.put(
    "/:id",
    authMiddleware,
    upload.single("image"),
    galleryController.updateGalleryItem
);

router.delete("/:id", authMiddleware, galleryController.deleteGalleryItem);

module.exports = router;