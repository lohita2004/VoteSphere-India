
const mongoose = require("mongoose");

const candidateSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    party: {
      type: String,
      required: true
    },
    state: {
      type: String,
      required: true
    },
    constituency: {
      type: String,
      required: true
    },
    position: {
      type: String,
      default: "Candidate"
    },
    age: {
      type: Number
    },
    education: {
      type: String
    },
    biography: {
      type: String
    },
    photoUrl: {
      type: String,
      default: ""
    },
    electionYear: {
      type: Number
    },
    votes: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Candidate", candidateSchema);
