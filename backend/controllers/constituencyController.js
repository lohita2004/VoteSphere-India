
const Constituency = require("../models/Constituency");

// Get all constituencies
const getConstituencies = async (req, res) => {
  try {
    const constituencies = await Constituency.find().sort({ name: 1 });

    res.status(200).json({
      success: true,
      count: constituencies.length,
      data: constituencies
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get single constituency
const getConstituencyById = async (req, res) => {
  try {
    const constituency = await Constituency.findById(req.params.id);

    if (!constituency) {
      return res.status(404).json({
        success: false,
        message: "Constituency not found"
      });
    }

    res.status(200).json({
      success: true,
      data: constituency
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Create constituency
const createConstituency = async (req, res) => {
  try {
    const constituency = await Constituency.create(req.body);

    res.status(201).json({
      success: true,
      message: "Constituency created successfully",
      data: constituency
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Update constituency
const updateConstituency = async (req, res) => {
  try {
    const constituency = await Constituency.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!constituency) {
      return res.status(404).json({
        success: false,
        message: "Constituency not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Constituency updated successfully",
      data: constituency
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Delete constituency
const deleteConstituency = async (req, res) => {
  try {
    const constituency = await Constituency.findByIdAndDelete(req.params.id);

    if (!constituency) {
      return res.status(404).json({
        success: false,
        message: "Constituency not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Constituency deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getConstituencies,
  getConstituencyById,
  createConstituency,
  updateConstituency,
  deleteConstituency
};
