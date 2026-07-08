const mongoose = require("mongoose");

const transcriptSchema = new mongoose.Schema(
  {
    studentName: {
      type: String,
      required: true,
    },

    matricNumber: {
      type: String,
      required: true,
      unique: true,
    },

    department: {
      type: String,
      required: true,
    },

    level: {
      type: String,
      required: true,
    },

    cgpa: {
      type: Number,
      required: true,
    },

    transcriptFile: {
      type: String,
      required: true,
    },

    transcriptHash: {
      type: String,
      required: true,
    },

    blockchainTransaction: {
      type: String,
      default: "",
    },

    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Transcript", transcriptSchema);