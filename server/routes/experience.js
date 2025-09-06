const express = require("express");
const Experience = require("../models/Experience");
const { auth, adminOnly } = require("../middleware/auth");
const { validateExperience } = require("../middleware/validation");

const router = express.Router();

// @route   GET /api/experience
// @desc    Get all experience (public)
// @access  Public
router.get("/", async (req, res) => {
  try {
    const experience = await Experience.find({ isActive: true }).sort({
      order: 1,
      startDate: -1,
    });

    res.json({ experience });
  } catch (error) {
    console.error("Get experience error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   POST /api/experience
// @desc    Create new experience
// @access  Private (Admin only)
router.post("/", auth, adminOnly, validateExperience, async (req, res) => {
  try {
    const experience = new Experience(req.body);
    await experience.save();

    res.status(201).json({
      message: "Experience created successfully",
      experience,
    });
  } catch (error) {
    console.error("Create experience error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   PUT /api/experience/:id
// @desc    Update experience
// @access  Private (Admin only)
router.put("/:id", auth, adminOnly, validateExperience, async (req, res) => {
  try {
    const experience = await Experience.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!experience) {
      return res.status(404).json({ message: "Experience not found" });
    }

    res.json({
      message: "Experience updated successfully",
      experience,
    });
  } catch (error) {
    console.error("Update experience error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   DELETE /api/experience/:id
// @desc    Delete experience (soft delete)
// @access  Private (Admin only)
router.delete("/:id", auth, adminOnly, async (req, res) => {
  try {
    const experience = await Experience.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!experience) {
      return res.status(404).json({ message: "Experience not found" });
    }

    res.json({ message: "Experience deleted successfully" });
  } catch (error) {
    console.error("Delete experience error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   PUT /api/experience/reorder
// @desc    Reorder experience
// @access  Private (Admin only)
router.put("/reorder", auth, adminOnly, async (req, res) => {
  try {
    const { experience } = req.body;

    if (!Array.isArray(experience)) {
      return res.status(400).json({ message: "Experience array is required" });
    }

    const updatePromises = experience.map(({ id, order }) =>
      Experience.findByIdAndUpdate(id, { order }, { new: true })
    );

    await Promise.all(updatePromises);

    res.json({ message: "Experience reordered successfully" });
  } catch (error) {
    console.error("Reorder experience error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
