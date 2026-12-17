
const express = require("express");
const router = express.Router();

const {
  registerAdmin,
  loginAdmin
} = require("../controllers/adminController");

// Temporary registration route for initial admin setup
router.post("/register", registerAdmin);

// Admin login route
router.post("/login", loginAdmin);

module.exports = router;
