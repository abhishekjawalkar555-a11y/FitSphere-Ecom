
const contentService = require("./websiteContent.service");

// Convert FormData values into the correct data types
const prepareContentData = (body) => {
    const contentData = { ...body };

    // Parse content JSON
    if (typeof contentData.content === "string") {
        contentData.content = JSON.parse(contentData.content);
    }

    // Convert isActive into Boolean
    if (typeof contentData.isActive === "string") {
        contentData.isActive = contentData.isActive === "true";
    }

    return contentData;
};

// Create Website Content
const createContent = async (req, res, next) => {
    try {
        const contentData = prepareContentData(req.body || {});

        contentData.image = req.file
            ? "/uploads/" + req.file.filename
            : contentData.image || "";

        const content = await contentService.createContent(contentData);

        res.status(201).json({
            success: true,
            message: "Website content created successfully",
            data: content
        });
    } catch (error) {
        next(error);
    }
};

// Get All Website Content (Admin)
const getAllContent = async (req, res, next) => {
    try {
        const content = await contentService.getAllContent();

        res.status(200).json({
            success: true,
            data: content
        });
    } catch (error) {
        next(error);
    }
};

// Get Active Website Content (Public)
const getActiveContent = async (req, res, next) => {
    try {
        const content = await contentService.getActiveContent();

        res.status(200).json({
            success: true,
            data: content
        });
    } catch (error) {
        next(error);
    }
};

// Get Content By Section
const getContentBySection = async (req, res, next) => {
    try {
        const content = await contentService.getContentBySection(
            req.params.section
        );

        if (!content) {
            return res.status(404).json({
                success: false,
                message: "Website content not found"
            });
        }

        res.status(200).json({
            success: true,
            data: content
        });
    } catch (error) {
        next(error);
    }
};

// Update Website Content
const updateContent = async (req, res, next) => {
    try {
        const contentData = prepareContentData(req.body || {});

        if (req.file) {
            contentData.image = "/uploads/" + req.file.filename;
        }

        const content = await contentService.updateContent(
            req.params.id,
            contentData
        );

        if (!content) {
            return res.status(404).json({
                success: false,
                message: "Website content not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Website content updated successfully",
            data: content
        });
    } catch (error) {
        next(error);
    }
};

// Delete Website Content
const deleteContent = async (req, res, next) => {
    try {
        const content = await contentService.deleteContent(req.params.id);

        if (!content) {
            return res.status(404).json({
                success: false,
                message: "Website content not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Website content deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createContent,
    getAllContent,
    getActiveContent,
    getContentBySection,
    updateContent,
    deleteContent
};
