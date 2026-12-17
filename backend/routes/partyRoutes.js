
const express = require("express");
const router = express.Router();

const {
  getParties,
  getPartyById,
  createParty,
  updateParty,
  deleteParty
} = require("../controllers/partyController");

const { protectAdmin } = require("../middleware/authMiddleware");

// Public routes
router.get("/", getParties);
router.get("/:id", getPartyById);

// Admin-only routes
router.post("/", protectAdmin, createParty);
router.put("/:id", protectAdmin, updateParty);
router.delete("/:id", protectAdmin, deleteParty);

module.exports = router;
