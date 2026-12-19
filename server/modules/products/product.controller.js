
const productService = require("./product.service");

// Create Product
const createProduct = async (req, res, next) => {
    try {
        const productData = {
            ...req.body,

            specifications: req.body.specifications
                ? JSON.parse(req.body.specifications)
                : [],

            images: req.files
                ? req.files.map((file) => `/uploads/${file.filename}`)
                : [],
        };

        const product = await productService.createProduct(productData);

        res.status(201).json({
            success: true,
            message: "product created successfully!",
            data: product
        });
    } catch (error) {
        next(error);
    }
};

// Get All Products
const getAllProducts = async (req, res, next) => {
    try {
        const { minPrice, maxPrice } = req.query;

        // Validate minimum price
        if (
            minPrice !== undefined &&
            (minPrice.trim() === "" ||
                !Number.isFinite(Number(minPrice)) ||
                Number(minPrice) < 0)
        ) {
            return res.status(400).json({
                success: false,
                message: "Minimum price must be a valid non-negative number"
            });
        }

        // Validate maximum price
        if (
            maxPrice !== undefined &&
            (maxPrice.trim() === "" ||
                !Number.isFinite(Number(maxPrice)) ||
                Number(maxPrice) < 0)
        ) {
            return res.status(400).json({
                success: false,
                message: "Maximum price must be a valid non-negative number"
            });
        }

        // Validate price range
        if (
            minPrice !== undefined &&
            maxPrice !== undefined &&
            Number(minPrice) > Number(maxPrice)
        ) {
            return res.status(400).json({
                success: false,
                message: "Minimum price cannot be greater than maximum price"
            });
        }

        const filters = {
            search: req.query.search,
            category: req.query.category,

            isActive:
                req.query.isActive === "true"
                    ? true
                    : req.query.isActive === "false"
                        ? false
                        : undefined,

            minPrice:
                minPrice !== undefined ? Number(minPrice) : undefined,

            maxPrice:
                maxPrice !== undefined ? Number(maxPrice) : undefined
        };

        const products = await productService.getAllProducts(filters);

        res.status(200).json({
            success: true,
            data: products
        });
    } catch (error) {
        next(error);
    }
};

// Get Product By ID
const getProductById = async (req, res, next) => {
    try {
        const product = await productService.getProductById(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.status(200).json({
            success: true,
            data: product
        });
    } catch (error) {
        next(error);
    }
};

// Update Product
const updateProduct = async (req, res, next) => {
    try {
        const productData = {
            ...req.body,
        };

        if (req.body.specifications) {
            productData.specifications = JSON.parse(req.body.specifications);
        }

        if (req.files && req.files.length > 0) {
            productData.images = req.files.map(
                (file) => `/uploads/${file.filename}`
            );
        }

        const product = await productService.updateProduct(
            req.params.id,
            productData
        );

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Product updated successfully",
            data: product
        });
    } catch (error) {
        next(error);
    }
};

// Delete Product
const deleteProduct = async (req, res, next) => {
    try {
        const product = await productService.deleteProduct(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Product deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct
};
