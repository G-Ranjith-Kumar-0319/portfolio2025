const mongoose = require("mongoose");

const techStackSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    icon: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    order: {
      type: Number,
      default: 0,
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
techStackSchema.index({ isActive: 1 });
techStackSchema.index({ order: 1 });

module.exports = mongoose.model("TechStack", techStackSchema);
