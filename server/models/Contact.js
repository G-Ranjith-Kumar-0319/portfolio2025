const mongoose = require("mongoose");

// Base schema with common fields
const contactSchema = new mongoose.Schema(
  {
    // Dynamic fields will be stored in this object
    dynamicFields: {
      type: Map,
      of: mongoose.Schema.Types.Mixed,
      default: new Map(),
    },
    // Standard fields that are always present
    status: {
      type: String,
      enum: ["new", "read", "replied", "archived"],
      default: "new",
    },
    ipAddress: {
      type: String,
    },
    userAgent: {
      type: String,
    },
    // Reference to the Contact CMS configuration used
    contactCMSId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ContactCMS",
    },
  },
  {
    timestamps: true,
  }
);

// Index for better query performance
contactSchema.index({ status: 1, createdAt: -1 });
contactSchema.index({ "dynamicFields.email": 1 });
contactSchema.index({ contactCMSId: 1 });

// Virtual for backward compatibility with existing code
contactSchema.virtual("name").get(function () {
  const name = this.dynamicFields.get("name");
  if (name) return name;

  const firstName = this.dynamicFields.get("firstname");
  const lastName = this.dynamicFields.get("lastname");

  if (firstName && lastName) {
    return `${firstName} ${lastName}`.trim();
  }

  return firstName || lastName || "";
});

contactSchema.virtual("email").get(function () {
  return this.dynamicFields.get("email") || "";
});

contactSchema.virtual("subject").get(function () {
  return this.dynamicFields.get("subject") || "";
});

contactSchema.virtual("message").get(function () {
  return this.dynamicFields.get("message") || "";
});

// Ensure virtual fields are serialized
contactSchema.set("toJSON", { virtuals: true });
contactSchema.set("toObject", { virtuals: true });

// Method to set dynamic field values
contactSchema.methods.setDynamicField = function (fieldName, value) {
  this.dynamicFields.set(fieldName, value);
};

// Method to get dynamic field values
contactSchema.methods.getDynamicField = function (fieldName) {
  return this.dynamicFields.get(fieldName);
};

// Method to validate dynamic fields based on Contact CMS configuration
contactSchema.methods.validateDynamicFields = async function (contactCMS) {
  const errors = [];

  if (!contactCMS || !contactCMS.formConfig || !contactCMS.formConfig.fields) {
    return errors;
  }

  for (const field of contactCMS.formConfig.fields) {
    if (field.isVisible) {
      const value = this.getDynamicField(field.name);

      // Check required fields
      if (field.required && (!value || value.toString().trim() === "")) {
        errors.push({
          field: field.name,
          message: `${field.label} is required`,
        });
      }

      // Check field type validation
      if (value && field.validation) {
        const validation = field.validation;

        // String length validation
        if (
          validation.minLength &&
          value.toString().length < validation.minLength
        ) {
          errors.push({
            field: field.name,
            message: `${field.label} must be at least ${validation.minLength} characters`,
          });
        }

        if (
          validation.maxLength &&
          value.toString().length > validation.maxLength
        ) {
          errors.push({
            field: field.name,
            message: `${field.label} must be no more than ${validation.maxLength} characters`,
          });
        }

        // Email validation
        if (field.type === "email" && value) {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(value)) {
            errors.push({
              field: field.name,
              message: `${field.label} must be a valid email address`,
            });
          }
        }

        // Number validation
        if (field.type === "number" && value) {
          const numValue = parseFloat(value);
          if (isNaN(numValue)) {
            errors.push({
              field: field.name,
              message: `${field.label} must be a valid number`,
            });
          } else {
            if (validation.min !== undefined && numValue < validation.min) {
              errors.push({
                field: field.name,
                message: `${field.label} must be at least ${validation.min}`,
              });
            }
            if (validation.max !== undefined && numValue > validation.max) {
              errors.push({
                field: field.name,
                message: `${field.label} must be no more than ${validation.max}`,
              });
            }
          }
        }

        // Pattern validation
        if (validation.pattern && value) {
          const regex = new RegExp(validation.pattern);
          if (!regex.test(value)) {
            errors.push({
              field: field.name,
              message: `${field.label} format is invalid`,
            });
          }
        }
      }
    }
  }

  return errors;
};

module.exports = mongoose.model("Contact", contactSchema);
