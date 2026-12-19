
const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Import Database Connection
const connectDB = require("./config/db");

// Import Routes
const authRoutes = require("./modules/auth/auth.routes");
const adminRoutes = require("./modules/admins/admin.routes");
const productRoutes = require("./modules/products/product.routes");
const categoryRoutes = require("./modules/categories/category.routes");
const enquiryRoutes = require("./modules/enquiries/enquiry.routes");
const galleryRoutes = require("./modules/gallery/gallery.routes");
const websiteContentRoutes = require("./modules/websiteContent/websiteContent.routes");
const customerRoutes = require("./modules/customers/customer.routes");
const orderRoutes = require("./modules/orders/order.routes");

// Import Error Handling Middleware
const notFound = require("./middlewares/notFound.middleware");
const errorHandler = require("./middlewares/error.middleware");

// Initialize Express App
const app = express();

// Connect to MongoDB
connectDB();

// Configure Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve Uploaded Images
app.use("/uploads", express.static("uploads"));

// Register API Routes
app.use("/api/auth", authRoutes);
app.use("/api/admins", adminRoutes);
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/enquiries", enquiryRoutes);
app.use("/api/gallery", galleryRoutes);
app.use("/api/website-content", websiteContentRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/orders", orderRoutes);

// Default API Route
app.get("/", (req, res) => {
    res.send("FitSphere API is running...");
});

// 404 Middleware
app.use(notFound);

// Error Handling Middleware
app.use(errorHandler);

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
