const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema(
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
    category: {
      type: String,
      required: true,
      enum: ["frontend", "backend", "database", "tools", "design", "mobile"],
    },
    proficiency: {
      type: Number,
      min: 1,
      max: 100,
      default: 50,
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
skillSchema.index({ category: 1, isActive: 1 });
skillSchema.index({ order: 1 });

module.exports = mongoose.model("Skill", skillSchema);
