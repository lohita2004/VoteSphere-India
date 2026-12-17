
const express = require("express");
const router = express.Router();

const {
  getStates,
  getStateById,
  createState,
  updateState,
  deleteState
} = require("../controllers/stateController");

const { protectAdmin } = require("../middleware/authMiddleware");

// Public routes
router.get("/", getStates);
router.get("/:id", getStateById);

// Admin-only routes
router.post("/", protectAdmin, createState);
router.put("/:id", protectAdmin, updateState);
router.delete("/:id", protectAdmin, deleteState);

module.exports = router;
