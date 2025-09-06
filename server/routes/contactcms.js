const express = require("express");
const ContactCMS = require("../models/ContactCMS");
const { auth, adminOnly } = require("../middleware/auth");
const { validateContactCMS } = require("../middleware/validation");

const router = express.Router();

// @route   GET /api/contactcms
// @desc    Get contact CMS data (public)
// @access  Public
router.get("/", async (req, res) => {
  try {
    let contactCMS = await ContactCMS.findOne({ isActive: true });

    // If no active contact CMS exists, create a default one
    if (!contactCMS) {
      contactCMS = new ContactCMS({
        contactInfo: {
          email: {
            value: "ranjug0319@gmail.com",
          },
          phone: {
            value: "+91 8105195411",
          },
          location: {
            value: "India",
          },
          portfolio: {
            value: "ranjuprofile.wordpress.com",
            socialLinks: [
              {
                platform: "GitHub",
                url: "https://github.com/ranju",
                icon: "github",
              },
              {
                platform: "LinkedIn",
                url: "https://linkedin.com/in/ranju",
                icon: "linkedin",
              },
              {
                platform: "Twitter",
                url: "https://twitter.com/ranju",
                icon: "twitter",
              },
            ],
          },
        },
      });
      await contactCMS.save();
    }

    res.json({ contactCMS });
  } catch (error) {
    console.error("Get contact CMS error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   GET /api/contactcms/admin
// @desc    Get all contact CMS data (admin)
// @access  Private (Admin only)
router.get("/admin", auth, adminOnly, async (req, res) => {
  try {
    const contactCMSList = await ContactCMS.find().sort({ createdAt: -1 });
    res.json({ contactCMS: contactCMSList });
  } catch (error) {
    console.error("Get contact CMS admin error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   GET /api/contactcms/:id
// @desc    Get single contact CMS data (admin)
// @access  Private (Admin only)
router.get("/:id", auth, adminOnly, async (req, res) => {
  try {
    const contactCMS = await ContactCMS.findById(req.params.id);

    if (!contactCMS) {
      return res.status(404).json({ message: "Contact CMS not found" });
    }

    res.json({ contactCMS });
  } catch (error) {
    console.error("Get contact CMS error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   POST /api/contactcms
// @desc    Create new contact CMS
// @access  Private (Admin only)
router.post("/", auth, adminOnly, validateContactCMS, async (req, res) => {
  try {
    const contactCMS = new ContactCMS(req.body);
    await contactCMS.save();

    res.status(201).json({
      message: "Contact CMS created successfully",
      contactCMS,
    });
  } catch (error) {
    console.error("Create contact CMS error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   PUT /api/contactcms/:id
// @desc    Update contact CMS
// @access  Private (Admin only)
router.put("/:id", auth, adminOnly, validateContactCMS, async (req, res) => {
  try {
    const contactCMS = await ContactCMS.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!contactCMS) {
      return res.status(404).json({ message: "Contact CMS not found" });
    }

    res.json({
      message: "Contact CMS updated successfully",
      contactCMS,
    });
  } catch (error) {
    console.error("Update contact CMS error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   PUT /api/contactcms/:id/activate
// @desc    Activate contact CMS (deactivate others)
// @access  Private (Admin only)
router.put("/:id/activate", auth, adminOnly, async (req, res) => {
  try {
    // Deactivate all contact CMS
    await ContactCMS.updateMany({}, { isActive: false });

    // Activate the selected one
    const contactCMS = await ContactCMS.findByIdAndUpdate(
      req.params.id,
      { isActive: true },
      { new: true }
    );

    if (!contactCMS) {
      return res.status(404).json({ message: "Contact CMS not found" });
    }

    res.json({
      message: "Contact CMS activated successfully",
      contactCMS,
    });
  } catch (error) {
    console.error("Activate contact CMS error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   DELETE /api/contactcms/:id
// @desc    Delete contact CMS
// @access  Private (Admin only)
router.delete("/:id", auth, adminOnly, async (req, res) => {
  try {
    const contactCMS = await ContactCMS.findByIdAndDelete(req.params.id);

    if (!contactCMS) {
      return res.status(404).json({ message: "Contact CMS not found" });
    }

    res.json({ message: "Contact CMS deleted successfully" });
  } catch (error) {
    console.error("Delete contact CMS error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
