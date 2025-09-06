const express = require("express");
const Skill = require("../models/Skill");
const { auth, adminOnly } = require("../middleware/auth");
const { validateSkill } = require("../middleware/validation");

const router = express.Router();

// @route   GET /api/skills
// @desc    Get all skills (public)
// @access  Public
router.get("/", async (req, res) => {
  try {
    const { category } = req.query;

    let query = { isActive: true };

    if (category) {
      query.category = category;
    }

    const skills = await Skill.find(query).sort({ order: 1, createdAt: -1 });

    res.json({ skills });
  } catch (error) {
    console.error("Get skills error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   GET /api/skills/categories
// @desc    Get skill categories (public)
// @access  Public
router.get("/categories", async (req, res) => {
  try {
    const categories = await Skill.distinct("category", { isActive: true });
    res.json({ categories });
  } catch (error) {
    console.error("Get skill categories error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   POST /api/skills
// @desc    Create new skill
// @access  Private (Admin only)
router.post("/", auth, adminOnly, validateSkill, async (req, res) => {
  try {
    const skill = new Skill(req.body);
    await skill.save();

    res.status(201).json({
      message: "Skill created successfully",
      skill,
    });
  } catch (error) {
    console.error("Create skill error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   PUT /api/skills/:id
// @desc    Update skill
// @access  Private (Admin only)
router.put("/:id", auth, adminOnly, validateSkill, async (req, res) => {
  try {
    const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!skill) {
      return res.status(404).json({ message: "Skill not found" });
    }

    res.json({
      message: "Skill updated successfully",
      skill,
    });
  } catch (error) {
    console.error("Update skill error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   DELETE /api/skills/:id
// @desc    Delete skill (soft delete)
// @access  Private (Admin only)
router.delete("/:id", auth, adminOnly, async (req, res) => {
  try {
    const skill = await Skill.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!skill) {
      return res.status(404).json({ message: "Skill not found" });
    }

    res.json({ message: "Skill deleted successfully" });
  } catch (error) {
    console.error("Delete skill error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   PUT /api/skills/reorder
// @desc    Reorder skills
// @access  Private (Admin only)
router.put("/reorder", auth, adminOnly, async (req, res) => {
  try {
    const { skills } = req.body;

    if (!Array.isArray(skills)) {
      return res.status(400).json({ message: "Skills array is required" });
    }

    const updatePromises = skills.map(({ id, order }) =>
      Skill.findByIdAndUpdate(id, { order }, { new: true })
    );

    await Promise.all(updatePromises);

    res.json({ message: "Skills reordered successfully" });
  } catch (error) {
    console.error("Reorder skills error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
