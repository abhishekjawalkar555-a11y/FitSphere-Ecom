
const Gallery = require("./gallery.model");

// Create Gallery Item
const createGalleryItem = async (galleryData) => {
    return await Gallery.create(galleryData);
};

// Get All Gallery Items (Admin)
const getAllGalleryItems = async () => {
    return await Gallery.find().sort({ createdAt: -1 });
};

// Get Active Gallery Items (Public)
const getActiveGalleryItems = async () => {
    return await Gallery.find({ isActive: true })
        .sort({ createdAt: -1 });
};

// Get Gallery Item By ID
const getGalleryItemById = async (id) => {
    return await Gallery.findById(id);
};

// Update Gallery Item
const updateGalleryItem = async (id, galleryData) => {
    return await Gallery.findByIdAndUpdate(
        id,
        galleryData,
        {
            new: true,
            runValidators: true
        }
    );
};

// Delete Gallery Item
const deleteGalleryItem = async (id) => {
    return await Gallery.findByIdAndDelete(id);
};

module.exports = {
    createGalleryItem,
    getAllGalleryItems,
    getActiveGalleryItems,
    getGalleryItemById,
    updateGalleryItem,
    deleteGalleryItem
};
