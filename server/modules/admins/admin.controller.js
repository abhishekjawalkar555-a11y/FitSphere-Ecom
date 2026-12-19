
const adminService = require("./admin.service");

// Get Admin Profile
const getAdminProfile = async (req, res, next) => {
    try {
        const admin = await adminService.findAdminByEmail(req.user.email);

        if (!admin) {
            return res.status(404).json({
                success: false,
                message: "Admin not found!"
            });
        }

        res.status(200).json({
            success: true,
            data: {
                id: admin._id,
                name: admin.name,
                email: admin.email
            }
        });
    } catch (error) {
        next(error);
    }
};

// Get Dashboard Statistics
const getDashboardStats = async (req, res, next) => {
    try {
        const stats = await adminService.getDashboardStats();

        res.status(200).json({
            success: true,
            data: stats
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAdminProfile,
    getDashboardStats
};
