const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const About = require("../models/About");
const { auth, adminOnly } = require("../middleware/auth");
const { validateAbout } = require("../middleware/validation");

const router = express.Router();

// Configure multer for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(__dirname, "../uploads/about");
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, `about-${uniqueSuffix}${path.extname(file.originalname)}`);
  },
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(
      path.extname(file.originalname).toLowerCase()
    );
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error("Only image files are allowed!"));
    }
  },
});

// @route   GET /api/about
// @desc    Get about information (public)
// @access  Public
router.get("/", async (req, res) => {
  try {
    const about = await About.findOne({ isActive: true });

    if (!about) {
      return res.status(404).json({ message: "About information not found" });
    }

    res.json({ about });
  } catch (error) {
    console.error("Get about error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   POST /api/about
// @desc    Create about information
// @access  Private (Admin only)
router.post("/", auth, adminOnly, validateAbout, async (req, res) => {
  try {
    // Deactivate any existing about record
    await About.updateMany({}, { isActive: false });

    const about = new About({ ...req.body, isActive: true });
    await about.save();

    res.status(201).json({
      message: "About information created successfully",
      about,
    });
  } catch (error) {
    console.error("Create about error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   PUT /api/about/update-current
// @desc    Update current active about information
// @access  Private (Admin only)
router.put("/update-current", auth, adminOnly, async (req, res) => {
  try {
    console.log(
      "Update current about request body:",
      JSON.stringify(req.body, null, 2)
    );

    // Remove _id from request body to avoid conflicts
    const { _id, ...updateData } = req.body;
    console.log(
      "Update data after removing _id:",
      JSON.stringify(updateData, null, 2)
    );

    let about = await About.findOne({ isActive: true });

    if (!about) {
      // Create new if none exists
      console.log("Creating new about record");
      about = new About({ ...updateData, isActive: true });
    } else {
      // Update existing - make sure to deactivate any other records first
      console.log("Updating existing about record");
      await About.updateMany({ _id: { $ne: about._id } }, { isActive: false });
      Object.assign(about, updateData);
      about.isActive = true;
    }

    console.log("About object before save:", about);
    await about.save();
    console.log("About saved successfully");

    res.json({
      message: "About information updated successfully",
      about,
    });
  } catch (error) {
    console.error("Update current about error:", error);
    console.error("Error details:", error.message);
    console.error("Error stack:", error.stack);
    if (error.errors) {
      console.error("Validation errors:", error.errors);
    }
    if (error.name === "ValidationError") {
      console.error("Mongoose validation errors:", error.errors);
    }
    res.status(500).json({
      message: "Server error",
      error: error.message,
      details: error.errors || null,
    });
  }
});

// @route   PUT /api/about/:id
// @desc    Update about information
// @access  Private (Admin only)
router.put("/:id", auth, adminOnly, validateAbout, async (req, res) => {
  try {
    const about = await About.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!about) {
      return res.status(404).json({ message: "About information not found" });
    }

    res.json({
      message: "About information updated successfully",
      about,
    });
  } catch (error) {
    console.error("Update about error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   POST /api/about/upload-image
// @desc    Upload about profile image
// @access  Private (Admin only)
router.post(
  "/upload-image",
  auth,
  adminOnly,
  upload.single("image"),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No image file provided" });
      }

      const imagePath = `/uploads/about/${req.file.filename}`;

      res.json({
        message: "Image uploaded successfully",
        imagePath: imagePath,
      });
    } catch (error) {
      console.error("Upload image error:", error);
      res.status(500).json({ message: "Server error" });
    }
  }
);

module.exports = router;
