const mongoose = require("mongoose");
const About = require("./models/About");
require("dotenv").config();

const aboutData = {
  name: "G Ranjith Kumar",
  title: "Full Stack Developer",
  greeting: "Hello! I'm",
  description:
    "I am a passionate Full Stack Developer with 9+ years of experience in creating beautiful, functional, and user-centered digital experiences. I specialize in modern web technologies and love bringing ideas to life through code and creativity.",
  profileImage: "https://via.placeholder.com/400x400/6366f1/ffffff?text=GRK",
  resumeUrl: "https://example.com/resume.pdf",
  location: "India",
  email: "ranjug0319@gmail.com",
  phone: "+91 8105195411",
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
  skills: [
    "React.js",
    "Node.js",
    "JavaScript",
    "TypeScript",
    "MongoDB",
    "Express.js",
    "HTML5",
    "CSS3",
    "SASS",
    "Git",
    "AWS",
    "Docker",
  ],
  bio: "I am a passionate Full Stack Developer with 9+ years of experience in creating beautiful, functional, and user-centered digital experiences. I specialize in modern web technologies and love bringing ideas to life through code and creativity.",
  experience:
    "9+ years of experience in full-stack development, working with modern technologies like React, Node.js, and MongoDB.",
  isActive: true,
};

async function seedAbout() {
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

    // Clear existing about data
    await About.deleteMany({});
    console.log("🗑️ Cleared existing about data");

    // Create new about entry
    const about = new About(aboutData);
    await about.save();
    console.log("✅ About data seeded successfully");

    console.log("📊 About data created:", {
      name: about.name,
      title: about.title,
      isActive: about.isActive,
    });
  } catch (error) {
    console.error("❌ Error seeding about data:", error);
  } finally {
    await mongoose.disconnect();
    console.log("🔌 Disconnected from MongoDB");
  }
}

// Run the seed function
seedAbout();
