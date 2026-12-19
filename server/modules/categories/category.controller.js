
const categoryService = require("./category.service");

// Create Category

const createCategory = async (req, res, next) => {
    try {
        const categoryData = {
            name: req.body.name,
            description: req.body.description || "",
        };

        if (req.file) {
            categoryData.image = `/uploads/${req.file.filename}`;
        } else if (typeof req.body.image === "string") {
            categoryData.image = req.body.image;
        }

        const category = await categoryService.createCategory(categoryData);

        res.status(201).json({
            success: true,
            message: "Category created successfully",
            data: category
        });
    } catch (error) {
        next(error);
    }
};


// Get All Categories (Admin)
const getAllCategories = async (req, res, next) => {
    try {
        const categories = await categoryService.getAllCategories();

        res.status(200).json({
            success: true,
            data: categories
        });
    } catch (error) {
        next(error);
    }
};

// Get Active Categories (Public)
const getActiveCategories = async (req, res, next) => {
    try {
        const categories = await categoryService.getActiveCategories();

        res.status(200).json({
            success: true,
            data: categories
        });
    } catch (error) {
        next(error);
    }
};

// Get Category By ID
const getCategoryById = async (req, res, next) => {
    try {
        const category = await categoryService.getCategoryById(req.params.id);

        if (!category) {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }

        res.status(200).json({
            success: true,
            data: category
        });
    } catch (error) {
        next(error);
    }
};

// Update Category
const updateCategory = async (req, res, next) => {
    try {
        const categoryData = {
            ...req.body
        };

        if (req.file) {
            categoryData.image = `/uploads/${req.file.filename}`;
        }

        const category = await categoryService.updateCategory(
            req.params.id,
            categoryData
        );

        if (!category) {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Category updated successfully",
            data: category
        });
    } catch (error) {
        next(error);
    }
};

// Delete Category
const deleteCategory = async (req, res, next) => {
    try {
        const category = await categoryService.deleteCategory(req.params.id);

        if (!category) {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Category deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createCategory,
    getAllCategories,
    getActiveCategories,
    getCategoryById,
    updateCategory,
    deleteCategory
};
