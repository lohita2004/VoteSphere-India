
const express = require("express");
const router = express.Router();

const {
  getConstituencies,
  getConstituencyById,
  createConstituency,
  updateConstituency,
  deleteConstituency
} = require("../controllers/constituencyController");

const { protectAdmin } = require("../middleware/authMiddleware");

// Public routes
router.get("/", getConstituencies);
router.get("/:id", getConstituencyById);

// Admin protected routes
router.post("/", protectAdmin, createConstituency);
router.put("/:id", protectAdmin, updateConstituency);
router.delete("/:id", protectAdmin, deleteConstituency);

module.exports = router;
