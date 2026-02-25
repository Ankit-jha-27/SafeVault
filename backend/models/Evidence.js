// models/Evidence.js

const mongoose = require("mongoose");

const evidenceSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    fileName: {
      type: String,
      required: true,
      trim: true,
    },

    fileHash: {
      type: String,
      required: true,
      unique: true,
    },

    blockchainTxHash: {
      type: String,
      required: true,   // Required because we save only after blockchain success
      unique: true,
    },
  },
  {
    timestamps: true, // adds createdAt & updatedAt
  }
);

module.exports = mongoose.model("Evidence", evidenceSchema);