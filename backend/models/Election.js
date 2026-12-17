
const mongoose = require("mongoose");

const electionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    electionType: {
      type: String,
      enum: ["Lok Sabha", "State Assembly", "By-Election"],
      required: true
    },
    state: {
      type: String,
      required: true
    },
    year: {
      type: Number,
      required: true
    },
    electionDate: {
      type: Date
    },
    totalSeats: {
      type: Number,
      default: 0
    },
    winningParty: {
      type: String,
      default: ""
    },
    status: {
      type: String,
      enum: ["Upcoming", "Ongoing", "Completed"],
      default: "Upcoming"
    },
    officialSource: {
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

module.exports = mongoose.model("Election", electionSchema);
