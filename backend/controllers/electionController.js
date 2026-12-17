
const Election = require("../models/Election");

// GET all elections
const getElections = async (req, res) => {
  try {
    const elections = await Election.find().sort({ year: -1 });
    res.status(200).json(elections);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET election by ID
const getElectionById = async (req, res) => {
  try {
    const election = await Election.findById(req.params.id);

    if (!election) {
      return res.status(404).json({ message: "Election not found" });
    }

    res.status(200).json(election);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CREATE election
const createElection = async (req, res) => {
  try {
    const election = await Election.create(req.body);

    res.status(201).json({
      message: "Election added successfully",
      election
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// UPDATE election
const updateElection = async (req, res) => {
  try {
    const election = await Election.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!election) {
      return res.status(404).json({ message: "Election not found" });
    }

    res.status(200).json({
      message: "Election updated successfully",
      election
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE election
const deleteElection = async (req, res) => {
  try {
    const election = await Election.findByIdAndDelete(req.params.id);

    if (!election) {
      return res.status(404).json({ message: "Election not found" });
    }

    res.status(200).json({
      message: "Election deleted successfully"
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getElections,
  getElectionById,
  createElection,
  updateElection,
  deleteElection
};
