require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const adminService = require("../modules/admins/admin.service");

const createFirstAdmin = async () => {
    try {
        //check required environment variables
        const { ADMIN_NAME , ADMIN_EMAIL , ADMIN_PASSWORD } = process.env;

        if(!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD){
            throw new Error("Admin details are missing in .env file!");
        }

        //connect to mongoDB
        await connectDB();

        //create admin account
        await adminService.createAdmin({
            name : ADMIN_NAME,
            email : ADMIN_EMAIL,
            password : ADMIN_PASSWORD
        });

        console.log("admin account created successfully!");
    }catch (error) {
        console.log("admin creation failed!" , error.message);
    } finally {
        await
        mongoose.connection.close();
    }
};

createFirstAdmin();