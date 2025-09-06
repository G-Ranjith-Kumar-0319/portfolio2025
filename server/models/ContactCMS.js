const mongoose = require("mongoose");

const contactCMSSchema = new mongoose.Schema(
  {
    // Section Headers
    title: {
      type: String,
      required: true,
      trim: true,
      default: "Get In Touch",
    },
    subtitle: {
      type: String,
      required: true,
      trim: true,
      default: "Ready to work together? Let's discuss your next project",
    },

    // Contact Information
    contactInfo: {
      email: {
        label: {
          type: String,
          default: "Email",
        },
        value: {
          type: String,
          required: true,
          trim: true,
        },
        icon: {
          type: String,
          default: "mail",
        },
      },
      phone: {
        label: {
          type: String,
          default: "Phone",
        },
        value: {
          type: String,
          required: true,
          trim: true,
        },
        icon: {
          type: String,
          default: "phone",
        },
      },
      location: {
        label: {
          type: String,
          default: "Location",
        },
        value: {
          type: String,
          required: true,
          trim: true,
        },
        icon: {
          type: String,
          default: "map-pin",
        },
      },
      portfolio: {
        label: {
          type: String,
          default: "Portfolio",
        },
        value: {
          type: String,
          required: true,
          trim: true,
        },
        icon: {
          type: String,
          default: "briefcase",
        },
        socialLinks: [
          {
            platform: {
              type: String,
              required: true,
            },
            url: {
              type: String,
              required: true,
            },
            icon: {
              type: String,
              required: true,
            },
          },
        ],
      },
    },

    // Form Configuration
    formConfig: {
      submitButtonText: {
        type: String,
        default: "Send Message",
      },
      successMessage: {
        type: String,
        default: "Thank you for your message! I'll get back to you soon.",
      },
      errorMessage: {
        type: String,
        default:
          "Sorry, there was an error sending your message. Please try again.",
      },
      // Dynamic form fields
      fields: [
        {
          id: {
            type: String,
            required: true,
          },
          name: {
            type: String,
            required: true,
          },
          label: {
            type: String,
            required: true,
          },
          type: {
            type: String,
            enum: [
              "text",
              "email",
              "tel",
              "url",
              "textarea",
              "select",
              "radio",
              "checkbox",
              "number",
              "date",
              "time",
              "file",
            ],
            required: true,
          },
          placeholder: {
            type: String,
            default: "",
          },
          required: {
            type: Boolean,
            default: false,
          },
          validation: {
            minLength: {
              type: Number,
              default: 0,
            },
            maxLength: {
              type: Number,
              default: 1000,
            },
            pattern: {
              type: String,
              default: "",
            },
            min: {
              type: Number,
            },
            max: {
              type: Number,
            },
            step: {
              type: Number,
            },
          },
          options: [
            {
              value: {
                type: String,
                required: true,
              },
              label: {
                type: String,
                required: true,
              },
            },
          ],
          helpText: {
            type: String,
            default: "",
          },
          order: {
            type: Number,
            default: 0,
          },
          isVisible: {
            type: Boolean,
            default: true,
          },
        },
      ],
    },

    // Styling and Theme
    theme: {
      primaryColor: {
        type: String,
        default: "#6366f1",
      },
      secondaryColor: {
        type: String,
        default: "#8b5cf6",
      },
      backgroundColor: {
        type: String,
        default: "rgba(26, 26, 26, 0.8)",
      },
    },

    // SEO and Meta
    seo: {
      metaTitle: {
        type: String,
        trim: true,
      },
      metaDescription: {
        type: String,
        trim: true,
      },
    },

    // Status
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
contactCMSSchema.index({ isActive: 1 });

module.exports = mongoose.model("ContactCMS", contactCMSSchema);
