const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    technologies: [
      {
        type: String,
        trim: true,
      },
    ],
    liveUrl: {
      type: String,
      trim: true,
    },
    githubUrl: {
      type: String,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      enum: [
        "medical",
        "ecommerce",
        "corporate",
        "wellness",
        "portfolio",
        "beauty",
        "media",
        "nonprofit",
      ],
    },
    status: {
      type: String,
      enum: ["Live", "Development", "Planning"],
      default: "Live",
    },
    views: {
      type: String,
      default: "0",
    },
    rating: {
      type: String,
      default: "0.0",
    },
    featured: {
      type: Boolean,
      default: false,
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
projectSchema.index({ category: 1, featured: 1, isActive: 1 });
projectSchema.index({ order: 1 });

module.exports = mongoose.model("Project", projectSchema);
