const express = require("express");
const router = express.Router();

const authController = require("./auth.controller");

//admin login
router.post("/admin/login",authController.adminLogin);

module.exports = router;