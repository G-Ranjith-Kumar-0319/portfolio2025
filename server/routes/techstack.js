const express = require("express");
const TechStack = require("../models/TechStack");
const { auth, adminOnly } = require("../middleware/auth");
const { validateTechStack } = require("../middleware/validation");

const router = express.Router();

// @route   GET /api/techstack
// @desc    Get all tech stack items (public)
// @access  Public
router.get("/", async (req, res) => {
  try {
    const techStack = await TechStack.find({ isActive: true }).sort({
      order: 1,
      createdAt: -1,
    });

    res.json({ techStack });
  } catch (error) {
    console.error("Get tech stack error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   POST /api/techstack
// @desc    Create new tech stack item
// @access  Private (Admin only)
router.post("/", auth, adminOnly, validateTechStack, async (req, res) => {
  try {
    const techStack = new TechStack(req.body);
    await techStack.save();

    res.status(201).json({
      message: "Tech stack item created successfully",
      techStack,
    });
  } catch (error) {
    console.error("Create tech stack error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   PUT /api/techstack/:id
// @desc    Update tech stack item
// @access  Private (Admin only)
router.put("/:id", auth, adminOnly, validateTechStack, async (req, res) => {
  try {
    const techStack = await TechStack.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!techStack) {
      return res.status(404).json({ message: "Tech stack item not found" });
    }

    res.json({
      message: "Tech stack item updated successfully",
      techStack,
    });
  } catch (error) {
    console.error("Update tech stack error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   DELETE /api/techstack/:id
// @desc    Delete tech stack item (soft delete)
// @access  Private (Admin only)
router.delete("/:id", auth, adminOnly, async (req, res) => {
  try {
    const techStack = await TechStack.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!techStack) {
      return res.status(404).json({ message: "Tech stack item not found" });
    }

    res.json({ message: "Tech stack item deleted successfully" });
  } catch (error) {
    console.error("Delete tech stack error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   PUT /api/techstack/reorder
// @desc    Reorder tech stack items
// @access  Private (Admin only)
router.put("/reorder", auth, adminOnly, async (req, res) => {
  try {
    const { techStack } = req.body;

    if (!Array.isArray(techStack)) {
      return res.status(400).json({ message: "Tech stack array is required" });
    }

    const updatePromises = techStack.map(({ id, order }) =>
      TechStack.findByIdAndUpdate(id, { order }, { new: true })
    );

    await Promise.all(updatePromises);

    res.json({ message: "Tech stack reordered successfully" });
  } catch (error) {
    console.error("Reorder tech stack error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
