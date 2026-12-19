
const Product = require("./product.model");

// Create Product
const createProduct = async (productData) => {
    return await Product.create(productData);
};

// Get All Products with Search and Filters
const getAllProducts = async (filters = {}) => {
    const query = {};

    // Search by Product Name
    if (filters.search) {
        query.name = {
            $regex: filters.search,
            $options: "i"
        };
    }

    // Filter by Category
    if (filters.category) {
        query.category = filters.category;
    }

    // Filter by active status
    if (filters.isActive !== undefined) {
        query.isActive = filters.isActive;
    }

    // Filter by Price Range
    if (
        filters.minPrice !== undefined ||
        filters.maxPrice !== undefined
    ) {
        query.price = {};

        if (filters.minPrice !== undefined) {
            query.price.$gte = filters.minPrice;
        }

        if (filters.maxPrice !== undefined) {
            query.price.$lte = filters.maxPrice;
        }
    }

    return await Product.find(query)
        .populate("category", "name")
        .sort({ createdAt: -1 });
};

// Get Product By ID
const getProductById = async (id) => {
    return await Product.findById(id)
        .populate("category", "name");
};

// Update Product
const updateProduct = async (id, productData) => {
    return await Product.findByIdAndUpdate(
        id,
        {
            $set: productData
        },
        {
            new: true,
            runValidators: true
        }
    ).populate("category", "name");
};

// Delete Product
const deleteProduct = async (id) => {
    return await Product.findByIdAndDelete(id);
};

module.exports = {
    createProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct
};
