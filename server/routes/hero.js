const express = require("express");
const Hero = require("../models/Hero");
const { auth, adminOnly } = require("../middleware/auth");
const { validateHero } = require("../middleware/validation");

const router = express.Router();

// @route   GET /api/hero
// @desc    Get hero data (public)
// @access  Public
router.get("/", async (req, res) => {
  try {
    const hero = await Hero.findOne({ isActive: true });

    if (!hero) {
      return res.status(404).json({ message: "Hero data not found" });
    }

    res.json({ hero });
  } catch (error) {
    console.error("Get hero error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   POST /api/hero
// @desc    Create hero data
// @access  Private (Admin only)
router.post("/", auth, adminOnly, validateHero, async (req, res) => {
  try {
    // Deactivate any existing hero data
    await Hero.updateMany({}, { isActive: false });

    const hero = new Hero(req.body);
    await hero.save();

    res.status(201).json({
      message: "Hero data created successfully",
      hero,
    });
  } catch (error) {
    console.error("Create hero error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   PUT /api/hero/update-current
// @desc    Update current active hero data
// @access  Private (Admin only)
router.put(
  "/update-current",
  auth,
  adminOnly,
  validateHero,
  async (req, res) => {
    try {
      let hero = await Hero.findOne({ isActive: true });

      if (!hero) {
        // Create new hero if none exists
        hero = new Hero(req.body);
        await hero.save();
      } else {
        // Update existing hero using findByIdAndUpdate
        hero = await Hero.findByIdAndUpdate(hero._id, req.body, {
          new: true,
          runValidators: true,
        });
      }

      res.json({
        message: "Hero data updated successfully",
        hero,
      });
    } catch (error) {
      console.error("Update current hero error:", error);
      res.status(500).json({ message: "Server error" });
    }
  }
);

// @route   PUT /api/hero/:id
// @desc    Update hero data
// @access  Private (Admin only)
router.put("/:id", auth, adminOnly, validateHero, async (req, res) => {
  try {
    const hero = await Hero.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!hero) {
      return res.status(404).json({ message: "Hero data not found" });
    }

    res.json({
      message: "Hero data updated successfully",
      hero,
    });
  } catch (error) {
    console.error("Update hero error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   DELETE /api/hero/:id
// @desc    Delete hero data (soft delete)
// @access  Private (Admin only)
router.delete("/:id", auth, adminOnly, async (req, res) => {
  try {
    const hero = await Hero.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!hero) {
      return res.status(404).json({ message: "Hero data not found" });
    }

    res.json({ message: "Hero data deleted successfully" });
  } catch (error) {
    console.error("Delete hero error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
