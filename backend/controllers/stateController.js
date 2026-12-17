
const State = require("../models/State");

// GET all states
const getStates = async (req, res) => {
  try {
    const states = await State.find().sort({ name: 1 });
    res.status(200).json(states);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET state by ID
const getStateById = async (req, res) => {
  try {
    const state = await State.findById(req.params.id);

    if (!state) {
      return res.status(404).json({ message: "State not found" });
    }

    res.status(200).json(state);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CREATE state
const createState = async (req, res) => {
  try {
    const state = await State.create(req.body);

    res.status(201).json({
      message: "State added successfully",
      state
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// UPDATE state
const updateState = async (req, res) => {
  try {
    const state = await State.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!state) {
      return res.status(404).json({ message: "State not found" });
    }

    res.status(200).json({
      message: "State updated successfully",
      state
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE state
const deleteState = async (req, res) => {
  try {
    const state = await State.findByIdAndDelete(req.params.id);

    if (!state) {
      return res.status(404).json({ message: "State not found" });
    }

    res.status(200).json({
      message: "State deleted successfully"
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getStates,
  getStateById,
  createState,
  updateState,
  deleteState
};
