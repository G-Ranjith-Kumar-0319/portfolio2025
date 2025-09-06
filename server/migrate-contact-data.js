const mongoose = require("mongoose");
const Contact = require("./models/Contact");
require("dotenv").config();

async function migrateContactData() {
  try {
    // Connect to MongoDB
    await mongoose.connect(
      process.env.MONGODB_URI || "mongodb://localhost:27017/portfolio",
      {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      }
    );

    console.log("✅ Connected to MongoDB");

    // Find all existing contacts that don't have dynamicFields
    const contacts = await Contact.find({
      $or: [
        { dynamicFields: { $exists: false } },
        { dynamicFields: { $size: 0 } },
      ],
    });

    console.log(`📊 Found ${contacts.length} contacts to migrate`);

    for (const contact of contacts) {
      // Initialize dynamicFields if it doesn't exist
      if (!contact.dynamicFields) {
        contact.dynamicFields = new Map();
      }

      // Migrate existing fields to dynamicFields
      if (contact.name) {
        contact.setDynamicField("name", contact.name);
      }
      if (contact.email) {
        contact.setDynamicField("email", contact.email);
      }
      if (contact.subject) {
        contact.setDynamicField("subject", contact.subject);
      }
      if (contact.message) {
        contact.setDynamicField("message", contact.message);
      }

      await contact.save();
      console.log(`✅ Migrated contact ${contact._id}`);
    }

    console.log("🎉 Migration completed successfully");
  } catch (error) {
    console.error("❌ Error during migration:", error);
  } finally {
    await mongoose.disconnect();
    console.log("🔌 Disconnected from MongoDB");
  }
}

// Run migration if this file is executed directly
if (require.main === module) {
  migrateContactData();
}

module.exports = migrateContactData;
