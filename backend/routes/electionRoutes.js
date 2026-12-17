
const express = require("express");
const router = express.Router();

const {
  getElections,
  getElectionById,
  createElection,
  updateElection,
  deleteElection
} = require("../controllers/electionController");

// Get all elections
router.get("/", getElections);

// Get election by ID
router.get("/:id", getElectionById);

// Add election
router.post("/", createElection);

// Update election
router.put("/:id", updateElection);

// Delete election
router.delete("/:id", deleteElection);

module.exports = router;
