
const Party = require("../models/Party");

// GET all parties
const getParties = async (req, res) => {
  try {
    const parties = await Party.find().sort({ name: 1 });
    res.status(200).json(parties);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET party by ID
const getPartyById = async (req, res) => {
  try {
    const party = await Party.findById(req.params.id);

    if (!party) {
      return res.status(404).json({ message: "Party not found" });
    }

    res.status(200).json(party);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CREATE party
const createParty = async (req, res) => {
  try {
    const party = await Party.create(req.body);

    res.status(201).json({
      message: "Party added successfully",
      party
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// UPDATE party
const updateParty = async (req, res) => {
  try {
    const party = await Party.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!party) {
      return res.status(404).json({ message: "Party not found" });
    }

    res.status(200).json({
      message: "Party updated successfully",
      party
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE party
const deleteParty = async (req, res) => {
  try {
    const party = await Party.findByIdAndDelete(req.params.id);

    if (!party) {
      return res.status(404).json({ message: "Party not found" });
    }

    res.status(200).json({
      message: "Party deleted successfully"
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getParties,
  getPartyById,
  createParty,
  updateParty,
  deleteParty
};
