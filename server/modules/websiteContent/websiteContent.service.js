const WebsiteContent = require("./websiteContent.model");

// Create Website Content
const createContent = async (contentData) => {
    return await WebsiteContent.create(contentData);
};

// Get All Website Content (Admin)
const getAllContent = async () => {
    return await WebsiteContent.find().sort({ createdAt: -1 });
};

// Get Active Website Content (Public)
const getActiveContent = async () => {
    return await WebsiteContent.find({ isActive: true });
};

// Get Content By Section
const getContentBySection = async (section) => {
    return await WebsiteContent.findOne({ section });
};

// Update Website Content
const updateContent = async (id, contentData) => {
    return await WebsiteContent.findByIdAndUpdate(
        id,
        contentData,
        {
            new: true,
            runValidators: true
        }
    );
};

// Delete Website Content
const deleteContent = async (id) => {
    return await WebsiteContent.findByIdAndDelete(id);
};

module.exports = {
    createContent,
    getAllContent,
    getActiveContent,
    getContentBySection,
    updateContent,
    deleteContent
};