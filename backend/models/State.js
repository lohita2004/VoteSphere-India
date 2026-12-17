
const mongoose = require("mongoose");

const stateSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    type: {
      type: String,
      enum: ["State", "Union Territory"],
      default: "State"
    },
    capital: {
      type: String,
      required: true
    },
    region: {
      type: String,
      default: ""
    },
    totalConstituencies: {
      type: Number,
      default: 0
    },
    assemblyElectionYear: {
      type: Number
    },
    lokSabhaSeats: {
      type: Number,
      default: 0
    },
    imageUrl: {
      type: String,
      default: ""
    },
    description: {
      type: String,
      default: ""
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("State", stateSchema);
