const { body, validationResult } = require("express-validator");

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: "Validation failed",
      errors: errors.array(),
    });
  }
  next();
};

// Project validation rules
const validateProject = [
  body("title").trim().notEmpty().withMessage("Title is required"),
  body("description").trim().notEmpty().withMessage("Description is required"),
  body("image").trim().notEmpty().withMessage("Image is required"),
  body("technologies").isArray().withMessage("Technologies must be an array"),
  body("category")
    .isIn([
      "medical",
      "ecommerce",
      "corporate",
      "wellness",
      "portfolio",
      "beauty",
      "media",
      "nonprofit",
    ])
    .withMessage("Invalid category"),
  body("liveUrl")
    .optional({ nullable: true, checkFalsy: true })
    .custom((value) => {
      if (!value || value.trim() === "" || value === "#") {
        return true; // Skip validation for empty values
      }
      // Use a simple URL regex for validation
      const urlRegex = /^https?:\/\/.+/;
      if (!urlRegex.test(value)) {
        throw new Error("Live URL must be valid");
      }
      return true;
    }),
  body("githubUrl")
    .optional({ nullable: true, checkFalsy: true })
    .custom((value) => {
      if (!value || value.trim() === "" || value === "#") {
        return true; // Skip validation for empty values
      }
      // Use a simple URL regex for validation
      const urlRegex = /^https?:\/\/.+/;
      if (!urlRegex.test(value)) {
        throw new Error("GitHub URL must be valid");
      }
      return true;
    }),
  handleValidationErrors,
];

// Skill validation rules
const validateSkill = [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("icon").trim().notEmpty().withMessage("Icon is required"),
  body("category")
    .isIn(["frontend", "backend", "database", "tools", "design", "mobile"])
    .withMessage("Invalid category"),
  body("proficiency")
    .isInt({ min: 1, max: 100 })
    .withMessage("Proficiency must be between 1 and 100"),
  handleValidationErrors,
];

// Experience validation rules
const validateExperience = [
  body("company").trim().notEmpty().withMessage("Company is required"),
  body("position").trim().notEmpty().withMessage("Position is required"),
  body("description").trim().notEmpty().withMessage("Description is required"),
  body("startDate").isISO8601().withMessage("Start date must be valid"),
  body("endDate")
    .optional({ nullable: true, checkFalsy: true })
    .isISO8601()
    .withMessage("End date must be valid"),
  body("location").trim().notEmpty().withMessage("Location is required"),
  body("type")
    .isIn(["full-time", "part-time", "contract", "freelance", "internship"])
    .withMessage("Invalid type"),
  handleValidationErrors,
];

// About validation rules
const validateAbout = [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("title").trim().notEmpty().withMessage("Title is required"),
  body("greeting").trim().notEmpty().withMessage("Greeting is required"),
  body("description").trim().notEmpty().withMessage("Description is required"),
  body("bio").trim().notEmpty().withMessage("Bio is required"),
  body("profileImage")
    .trim()
    .notEmpty()
    .withMessage("Profile image is required"),
  body("email").isEmail().withMessage("Valid email is required"),
  body("phone").trim().notEmpty().withMessage("Phone is required"),
  body("location").trim().notEmpty().withMessage("Location is required"),
  body("experience").trim().notEmpty().withMessage("Experience is required"),
  handleValidationErrors,
];

// Contact validation rules
const validateContact = [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("Valid email is required"),
  body("subject").trim().notEmpty().withMessage("Subject is required"),
  body("message").trim().notEmpty().withMessage("Message is required"),
  handleValidationErrors,
];

// Tech Stack validation rules
const validateTechStack = [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("icon").trim().notEmpty().withMessage("Icon is required"),
  body("description").trim().notEmpty().withMessage("Description is required"),
  handleValidationErrors,
];

// Hero validation rules
const validateHero = [
  body("greeting").trim().notEmpty().withMessage("Greeting is required"),
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("title").trim().notEmpty().withMessage("Title is required"),
  body("description").trim().notEmpty().withMessage("Description is required"),
  body("profileImage")
    .trim()
    .notEmpty()
    .withMessage("Profile image is required"),
  handleValidationErrors,
];

// User validation rules
const validateUser = [
  body("email").isEmail().withMessage("Valid email is required"),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),
  body("role").optional().isIn(["admin", "editor"]).withMessage("Invalid role"),
  handleValidationErrors,
];

// Contact CMS validation rules
const validateContactCMS = [
  body("title").trim().notEmpty().withMessage("Title is required"),
  body("subtitle").trim().notEmpty().withMessage("Subtitle is required"),
  body("contactInfo.email.value")
    .isEmail()
    .withMessage("Valid email is required"),
  body("contactInfo.phone.value")
    .trim()
    .notEmpty()
    .withMessage("Phone number is required"),
  body("contactInfo.location.value")
    .trim()
    .notEmpty()
    .withMessage("Location is required"),
  body("contactInfo.portfolio.value")
    .trim()
    .notEmpty()
    .withMessage("Portfolio URL is required"),
  handleValidationErrors,
];

// Password reset validation
const validatePasswordReset = [
  body("email").isEmail().withMessage("Valid email is required"),
  handleValidationErrors,
];

const validateNewPassword = [
  body("newPassword")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long")
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage(
      "Password must contain at least one uppercase letter, one lowercase letter, and one number"
    ),
  handleValidationErrors,
];

module.exports = {
  handleValidationErrors,
  validateProject,
  validateSkill,
  validateExperience,
  validateAbout,
  validateContact,
  validateUser,
  validateTechStack,
  validateHero,
  validateContactCMS,
  validatePasswordReset,
  validateNewPassword,
};
