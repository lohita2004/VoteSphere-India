
const express = require("express");
const router = express.Router();

const {
  getCandidates,
  getCandidateById,
  createCandidate,
  updateCandidate,
  deleteCandidate
} = require("../controllers/candidateController");

const { protectAdmin } = require("../middleware/authMiddleware");

// Public routes
router.get("/", getCandidates);
router.get("/:id", getCandidateById);

// Admin protected routes
router.post("/", protectAdmin, createCandidate);
router.put("/:id", protectAdmin, updateCandidate);
router.delete("/:id", protectAdmin, deleteCandidate);

module.exports = router;
