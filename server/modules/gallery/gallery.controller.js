
const galleryService = require("./gallery.service");

// Create Gallery Item
const createGalleryItem = async (req, res, next) => {
    try {
        const galleryData = {
            ...req.body,
            image: req.file
                ? `/uploads/${req.file.filename}`
                : req.body.image
        };

        const galleryItem = await galleryService.createGalleryItem(galleryData);

        res.status(201).json({
            success: true,
            message: "Gallery item created successfully",
            data: galleryItem
        });
    } catch (error) {
        next(error);
    }
};

// Get All Gallery Items (Admin)
const getAllGalleryItems = async (req, res, next) => {
    try {
        const galleryItems = await galleryService.getAllGalleryItems();

        res.status(200).json({
            success: true,
            data: galleryItems
        });
    } catch (error) {
        next(error);
    }
};

// Get Active Gallery Items (Public)
const getActiveGalleryItems = async (req, res, next) => {
    try {
        const galleryItems = await galleryService.getActiveGalleryItems();

        res.status(200).json({
            success: true,
            data: galleryItems
        });
    } catch (error) {
        next(error);
    }
};

// Get Gallery Item By ID
const getGalleryItemById = async (req, res, next) => {
    try {
        const galleryItem = await galleryService.getGalleryItemById(req.params.id);

        if (!galleryItem) {
            return res.status(404).json({
                success: false,
                message: "Gallery item not found"
            });
        }

        res.status(200).json({
            success: true,
            data: galleryItem
        });
    } catch (error) {
        next(error);
    }
};

// Update Gallery Item
const updateGalleryItem = async (req, res, next) => {
    try {
        const galleryData = {
            ...req.body
        };

        if (req.file) {
            galleryData.image = `/uploads/${req.file.filename}`;
        }

        const galleryItem = await galleryService.updateGalleryItem(
            req.params.id,
            galleryData
        );

        if (!galleryItem) {
            return res.status(404).json({
                success: false,
                message: "Gallery item not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Gallery item updated successfully",
            data: galleryItem
        });
    } catch (error) {
        next(error);
    }
};

// Delete Gallery Item
const deleteGalleryItem = async (req, res, next) => {
    try {
        const galleryItem = await galleryService.deleteGalleryItem(req.params.id);

        if (!galleryItem) {
            return res.status(404).json({
                success: false,
                message: "Gallery item not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Gallery item deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createGalleryItem,
    getAllGalleryItems,
    getActiveGalleryItems,
    getGalleryItemById,
    updateGalleryItem,
    deleteGalleryItem
};
