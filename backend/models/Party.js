
const mongoose = require("mongoose");

const partySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    abbreviation: {
      type: String,
      required: true
    },
    symbol: {
      type: String,
      default: ""
    },
    logoUrl: {
      type: String,
      default: ""
    },
    description: {
      type: String,
      default: ""
    },
    foundedYear: {
      type: Number
    },
    headquarters: {
      type: String,
      default: ""
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Party", partySchema);
