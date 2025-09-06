const mongoose = require("mongoose");

const heroSchema = new mongoose.Schema(
  {
    greeting: {
      type: String,
      required: true,
      trim: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    primaryButtonText: {
      type: String,
      default: "View My Work",
    },
    secondaryButtonText: {
      type: String,
      default: "Get In Touch",
    },
    profileImage: {
      type: String,
      required: true,
    },
    backgroundImage: {
      type: String,
      default: "",
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Index for better query performance
heroSchema.index({ isActive: 1 });

module.exports = mongoose.model("Hero", heroSchema);
