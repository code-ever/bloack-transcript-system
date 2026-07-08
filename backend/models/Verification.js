const mongoose = require("mongoose");

const verificationSchema = new mongoose.Schema(
  {
    transcript: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Transcript",
    },

    verifierName: {
      type: String,
      required: true,
    },

    verifierEmail: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: ["Verified", "Invalid"],
      default: "Verified",
    },

    blockchainHash: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Verification", verificationSchema);