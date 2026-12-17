
const mongoose = require("mongoose");

const constituencySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    state: {
      type: String,
      required: true,
      trim: true
    },

    district: {
      type: String,
      trim: true
    },

    constituencyType: {
      type: String,
      enum: ["Lok Sabha", "Assembly"],
      required: true
    },

    reservedFor: {
      type: String,
      enum: ["General", "SC", "ST"],
      default: "General"
    },

    totalVoters: {
      type: Number,
      default: 0
    },

    electionYear: {
      type: Number
    },

    description: {
      type: String,
      trim: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  "Constituency",
  constituencySchema
);
