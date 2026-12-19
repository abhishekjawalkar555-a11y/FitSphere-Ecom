
const Admin = require("./admin.model");
const Product = require("../products/product.model");
const Category = require("../categories/category.model");
const Enquiry = require("../enquiries/enquiry.model");
const Gallery = require("../gallery/gallery.model");
const bcrypt = require("bcryptjs");

// Create Admin
const createAdmin = async (adminData) => {
    const existingAdmin = await Admin.findOne({
        email: adminData.email
    });

    if (existingAdmin) {
        throw new Error("Admin already exists with this email");
    }

    const hashedPassword = await bcrypt.hash(adminData.password, 10);

    const admin = await Admin.create({
        ...adminData,
        password: hashedPassword
    });

    return admin;
};

// Find Admin by Email
const findAdminByEmail = async (email) => {
    return await Admin.findOne({ email }).select("+password");
};

// Find Admin by ID
const findAdminById = async (id) => {
    return await Admin.findById(id);
};

// Get Dashboard Statistics
const getDashboardStats = async () => {
    const totalProducts = await Product.countDocuments();
    const totalCategories = await Category.countDocuments();
    const totalEnquiries = await Enquiry.countDocuments();
    const newEnquiries = await Enquiry.countDocuments({
        status: "New"
    });
    const totalGalleryImages = await Gallery.countDocuments();

    return {
        totalProducts,
        totalCategories,
        totalEnquiries,
        newEnquiries,
        totalGalleryImages
    };
};

module.exports = {
    createAdmin,
    findAdminByEmail,
    findAdminById,
    getDashboardStats
};
