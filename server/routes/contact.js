const express = require("express");
const Contact = require("../models/Contact");
const ContactCMS = require("../models/ContactCMS");
const { auth, adminOnly } = require("../middleware/auth");

const router = express.Router();

// @route   POST /api/contact
// @desc    Submit contact form (public) - Dynamic fields based on Contact CMS
// @access  Public
router.post("/", async (req, res) => {
  try {
    // Get the active Contact CMS configuration
    const contactCMS = await ContactCMS.findOne({ isActive: true });

    if (!contactCMS) {
      return res.status(400).json({
        message:
          "Contact form is not configured. Please contact administrator.",
      });
    }

    // Create new contact with dynamic fields
    const contact = new Contact({
      ipAddress: req.ip || req.connection.remoteAddress,
      userAgent: req.get("User-Agent"),
      contactCMSId: contactCMS._id,
    });

    // Set dynamic field values
    for (const [fieldName, value] of Object.entries(req.body)) {
      contact.setDynamicField(fieldName, value);
    }

    // Validate dynamic fields based on Contact CMS configuration
    const validationErrors = await contact.validateDynamicFields(contactCMS);

    if (validationErrors.length > 0) {
      return res.status(400).json({
        message: "Validation failed",
        errors: validationErrors,
      });
    }

    await contact.save();

    res.status(201).json({
      message:
        contactCMS.formConfig?.successMessage || "Message sent successfully",
      contact: {
        id: contact._id,
        name: contact.name,
        email: contact.email,
        subject: contact.subject,
        createdAt: contact.createdAt,
      },
    });
  } catch (error) {
    console.error("Submit contact error:", error);
    res.status(500).json({
      message: "Server error",
    });
  }
});

// @route   GET /api/contact
// @desc    Get all contact messages (admin) - with dynamic fields
// @access  Private (Admin only)
router.get("/", auth, adminOnly, async (req, res) => {
  try {
    const { status, limit = 20, page = 1 } = req.query;

    let query = {};
    if (status) {
      query.status = status;
    }

    const contacts = await Contact.find(query)
      .populate("contactCMSId", "title formConfig")
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit));

    const total = await Contact.countDocuments(query);

    // Transform contacts to include dynamic fields in a readable format
    const transformedContacts = contacts.map((contact) => {
      const contactObj = contact.toObject();

      // Convert dynamicFields Map to regular object
      const dynamicFieldsObj = {};
      if (contact.dynamicFields) {
        for (const [key, value] of contact.dynamicFields) {
          dynamicFieldsObj[key] = value;
        }
      }

      return {
        ...contactObj,
        dynamicFields: dynamicFieldsObj,
        // Keep virtual fields for backward compatibility
        name: contact.name,
        email: contact.email,
        subject: contact.subject,
        message: contact.message,
      };
    });

    res.json({
      contacts: transformedContacts,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
        total,
      },
    });
  } catch (error) {
    console.error("Get contacts error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   GET /api/contact/:id
// @desc    Get single contact message (admin) - with dynamic fields
// @access  Private (Admin only)
router.get("/:id", auth, adminOnly, async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id).populate(
      "contactCMSId",
      "title formConfig"
    );

    if (!contact) {
      return res.status(404).json({ message: "Contact message not found" });
    }

    // Transform contact to include dynamic fields in a readable format
    const contactObj = contact.toObject();

    // Convert dynamicFields Map to regular object
    const dynamicFieldsObj = {};
    if (contact.dynamicFields) {
      for (const [key, value] of contact.dynamicFields) {
        dynamicFieldsObj[key] = value;
      }
    }

    const transformedContact = {
      ...contactObj,
      dynamicFields: dynamicFieldsObj,
      // Keep virtual fields for backward compatibility
      name: contact.name,
      email: contact.email,
      subject: contact.subject,
      message: contact.message,
    };

    res.json({ contact: transformedContact });
  } catch (error) {
    console.error("Get contact error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   PUT /api/contact/:id/status
// @desc    Update contact message status
// @access  Private (Admin only)
router.put("/:id/status", auth, adminOnly, async (req, res) => {
  try {
    const { status } = req.body;

    if (!["new", "read", "replied", "archived"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!contact) {
      return res.status(404).json({ message: "Contact message not found" });
    }

    res.json({
      message: "Status updated successfully",
      contact,
    });
  } catch (error) {
    console.error("Update contact status error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   DELETE /api/contact/:id
// @desc    Delete contact message
// @access  Private (Admin only)
router.delete("/:id", auth, adminOnly, async (req, res) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);

    if (!contact) {
      return res.status(404).json({ message: "Contact message not found" });
    }

    res.json({ message: "Contact message deleted successfully" });
  } catch (error) {
    console.error("Delete contact error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   GET /api/contact/stats/summary
// @desc    Get contact statistics
// @access  Private (Admin only)
router.get("/stats/summary", auth, adminOnly, async (req, res) => {
  try {
    const stats = await Contact.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ]);

    const total = await Contact.countDocuments();
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todayCount = await Contact.countDocuments({
      createdAt: { $gte: today },
    });

    const thisWeek = new Date();
    thisWeek.setDate(thisWeek.getDate() - 7);

    const weekCount = await Contact.countDocuments({
      createdAt: { $gte: thisWeek },
    });

    const unreadCount = stats.find((stat) => stat._id === "new")?.count || 0;

    res.json({
      total,
      unread: unreadCount,
      today: todayCount,
      thisWeek: weekCount,
      byStatus: stats.reduce((acc, stat) => {
        acc[stat._id] = stat.count;
        return acc;
      }, {}),
    });
  } catch (error) {
    console.error("Get contact stats error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
