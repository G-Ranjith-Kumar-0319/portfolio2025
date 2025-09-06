#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

console.log("🚀 Setting up Portfolio Website with CMS...\n");

// Colors for console output
const colors = {
  reset: "\x1b[0m",
  bright: "\x1b[1m",
  red: "\x1b[31m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  blue: "\x1b[34m",
  magenta: "\x1b[35m",
  cyan: "\x1b[36m",
};

function log(message, color = "reset") {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function runCommand(command, cwd = process.cwd()) {
  try {
    execSync(command, {
      cwd,
      stdio: "inherit",
      shell: true,
    });
    return true;
  } catch (error) {
    log(`❌ Error running command: ${command}`, "red");
    log(`Error: ${error.message}`, "red");
    return false;
  }
}

function createEnvFile(filePath, content) {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, content);
    log(`✅ Created ${filePath}`, "green");
  } else {
    log(`⚠️  ${filePath} already exists, skipping...`, "yellow");
  }
}

// Step 1: Install server dependencies
log("📦 Installing server dependencies...", "blue");
if (runCommand("npm install", path.join(__dirname, "server"))) {
  log("✅ Server dependencies installed", "green");
} else {
  log("❌ Failed to install server dependencies", "red");
  process.exit(1);
}

// Step 2: Install client dependencies
log("\n📦 Installing client dependencies...", "blue");
if (runCommand("npm install", path.join(__dirname, "client"))) {
  log("✅ Client dependencies installed", "green");
} else {
  log("❌ Failed to install client dependencies", "red");
  process.exit(1);
}

// Step 3: Install admin dependencies
log("\n📦 Installing admin dependencies...", "blue");
if (runCommand("npm install", path.join(__dirname, "admin"))) {
  log("✅ Admin dependencies installed", "green");
} else {
  log("❌ Failed to install admin dependencies", "red");
  process.exit(1);
}

// Step 4: Create environment files
log("\n🔧 Creating environment files...", "blue");

// Server .env
const serverEnvContent = `# Database
MONGODB_URI=mongodb://localhost:27017/portfolio_cms

# JWT Secret
JWT_SECRET=your-super-secret-jwt-key-here-${Math.random()
  .toString(36)
  .substring(2, 15)}

# Server
PORT=5000
NODE_ENV=development

# Cloudinary (for image uploads) - Sign up at https://cloudinary.com
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Admin Credentials (change these!)
ADMIN_EMAIL=admin@portfolio.com
ADMIN_PASSWORD=admin123

# CORS
CLIENT_URL=http://localhost:3000
`;

createEnvFile(path.join(__dirname, "server", ".env"), serverEnvContent);

// Admin .env
const adminEnvContent = `VITE_API_URL=http://localhost:5000/api
`;

createEnvFile(path.join(__dirname, "admin", ".env"), adminEnvContent);

// Client .env
const clientEnvContent = `VITE_API_URL=http://localhost:5000/api
`;

createEnvFile(path.join(__dirname, "client", ".env"), clientEnvContent);

// Step 5: Create package.json scripts
log("\n📝 Creating package.json scripts...", "blue");

const rootPackageJson = {
  name: "portfolio-website-cms",
  version: "1.0.0",
  description: "Portfolio website with CMS and admin dashboard",
  scripts: {
    dev: 'concurrently "npm run dev:server" "npm run dev:client" "npm run dev:admin"',
    "dev:server": "cd server && npm run dev",
    "dev:client": "cd client && npm run dev",
    "dev:admin": "cd admin && npm run dev",
    build: "npm run build:client && npm run build:admin",
    "build:client": "cd client && npm run build",
    "build:admin": "cd admin && npm run build",
    start: "cd server && npm start",
    "install:all":
      "npm install && cd server && npm install && cd ../client && npm install && cd ../admin && npm install",
  },
  devDependencies: {
    concurrently: "^8.2.2",
  },
  keywords: ["portfolio", "cms", "react", "express", "mongodb"],
  author: "Ranjith Kumar G",
  license: "MIT",
};

fs.writeFileSync(
  path.join(__dirname, "package.json"),
  JSON.stringify(rootPackageJson, null, 2)
);

// Install concurrently for running multiple dev servers
runCommand("npm install concurrently --save-dev");

// Step 6: Create database seed script
log("\n🌱 Creating database seed script...", "blue");

const seedScript = `const mongoose = require("mongoose");
require("dotenv").config();

// Import models
const TechStack = require("./models/TechStack");
const Hero = require("./models/Hero");
const About = require("./models/About");
const Skill = require("./models/Skill");
const Experience = require("./models/Experience");

const defaultTechStack = [
  {
    name: "Frontend Development",
    icon: "⚛️",
    description: "React, HTML5, CSS3, JavaScript, Bootstrap",
    order: 1,
  },
  {
    name: "Backend Development", 
    icon: "🟢",
    description: "Node.js, Express.js, RESTful APIs",
    order: 2,
  },
  {
    name: "Database Management",
    icon: "🗄️",
    description: "MongoDB, MySQL, Database Design",
    order: 3,
  },
  {
    name: "UI/UX Design",
    icon: "🎨",
    description: "Figma, Photoshop, Illustrator, Wireframing",
    order: 4,
  },
  {
    name: "Version Control",
    icon: "📚",
    description: "Git, GitHub, Code Collaboration",
    order: 5,
  },
  {
    name: "E-commerce",
    icon: "🛒",
    description: "Shopify, Magento2, WooCommerce",
    order: 6,
  },
];

const defaultHero = {
  greeting: "👋 Hello, I'm",
  name: "G RANJITH KUMAR",
  title: "UI Design & Developer",
  description: "Passionate about creating beautiful, functional, and user-centered digital experiences. With 9+ years of experience in web development and design, I bring ideas to life through code and creativity.",
  primaryButtonText: "View My Work",
  secondaryButtonText: "Get In Touch",
  profileImage: "https://via.placeholder.com/400x400/6366f1/ffffff?text=GRK",
  backgroundImage: "",
};

const defaultAbout = {
  name: "G Ranjith Kumar",
  title: "UI Design & Developer",
  greeting: "Hello! I'm Ranjith",
  description: "Passionate developer with a love for creating exceptional digital experiences",
  bio: "I'm a passionate developer with a love for creating exceptional digital experiences. My journey began with graphic design and has evolved into full-stack web development.",
  profileImage: "https://via.placeholder.com/400x400/6366f1/ffffff?text=GRK",
  email: "ranjith@grk.in",
  phone: "+91 9876543210",
  location: "India",
  experience: "9+ Years",
  languages: ["English", "Hindi", "Tamil", "Telugu"],
  stats: {
    yearsExperience: 9,
    projectsCompleted: 50,
    technologies: 25,
    clientSatisfaction: "100%",
  },
  socialLinks: {
    github: "https://github.com/ranjithkumar",
    linkedin: "https://linkedin.com/in/ranjithkumar",
    twitter: "https://twitter.com/ranjithkumar",
    portfolio: "https://grk.in",
  },
};

const defaultSkills = [
  { name: "HTML", icon: "🌐", category: "frontend", proficiency: 95, order: 1 },
  { name: "CSS", icon: "🎨", category: "frontend", proficiency: 90, order: 2 },
  { name: "JavaScript", icon: "⚡", category: "frontend", proficiency: 88, order: 3 },
  { name: "React.js", icon: "⚛️", category: "frontend", proficiency: 92, order: 4 },
  { name: "Node.js", icon: "🟢", category: "backend", proficiency: 85, order: 5 },
  { name: "MongoDB", icon: "🍃", category: "database", proficiency: 80, order: 6 },
  { name: "MySQL", icon: "🗄️", category: "database", proficiency: 82, order: 7 },
  { name: "Redux", icon: "🔄", category: "frontend", proficiency: 85, order: 8 },
  { name: "Photoshop", icon: "🖼️", category: "design", proficiency: 90, order: 9 },
  { name: "Illustrator", icon: "✏️", category: "design", proficiency: 88, order: 10 },
  { name: "Figma", icon: "🎯", category: "design", proficiency: 85, order: 11 },
  { name: "Git/GitHub", icon: "📚", category: "tools", proficiency: 88, order: 12 },
  { name: "WordPress", icon: "📝", category: "tools", proficiency: 85, order: 13 },
  { name: "Shopify", icon: "🛒", category: "tools", proficiency: 80, order: 14 },
  { name: "Bootstrap", icon: "🎯", category: "frontend", proficiency: 90, order: 15 },
  { name: "VS Code", icon: "💻", category: "tools", proficiency: 95, order: 16 },
];

const defaultExperience = [
  {
    company: "Trika Technologies India PVT LTD",
    position: "Web Developer",
    description: "Leading development of e-commerce applications using React, Node.js, and MongoDB. Working on Workarea projects and creating responsive web applications.",
    startDate: "2020-10-01T00:00:00.000Z",
    endDate: null,
    location: "India",
    type: "full-time",
    responsibilities: [
      "Using React, Node, NPM, Mongo DB, and VTex creating Ecommerce Website applications",
      "Worked on Workarea Projects",
      "Worked on Javascript based Projects",
      "Developed Responsive Web Applications using HAML, HTML, CSS, SCSS, JAVASCRIPT, REACT, REDUX, MONGODB, NODE JS, EXPRESS JS, and GIT",
    ],
    technologies: ["React", "Node.js", "MongoDB", "VTex", "Redux", "Express.js"],
    order: 1,
  },
  {
    company: "Adventum Solutions",
    position: "Web Developer",
    description: "Creating websites and applications using modern web technologies. Focus on Angular and React development with Google optimization.",
    startDate: "2020-01-01T00:00:00.000Z",
    endDate: null,
    location: "India",
    type: "full-time",
    responsibilities: [
      "Create websites using HTML, CSS3, Javascript, Jquery, Bootstrap4",
      "Create Angular and React apps",
      "Website Google Optimization",
      "Creating Dashboard apps",
      "Created Landing pages for sales",
    ],
    technologies: ["HTML", "CSS3", "JavaScript", "jQuery", "Bootstrap", "Angular", "React"],
    order: 2,
  },
  {
    company: "Alchmi Growth Services",
    position: "UI Developer",
    description: "Developed user interfaces and frontend components for various web applications.",
    startDate: "2019-01-01T00:00:00.000Z",
    endDate: "2019-12-31T00:00:00.000Z",
    location: "India",
    type: "full-time",
    responsibilities: [
      "Developed responsive web interfaces",
      "Created interactive UI components",
      "Collaborated with design team",
      "Optimized website performance",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "jQuery", "Bootstrap"],
    order: 3,
  },
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/portfolio_cms");
    console.log("✅ Connected to MongoDB");

    // Clear existing data
    await TechStack.deleteMany({});
    await Hero.deleteMany({});
    await About.deleteMany({});
    await Skill.deleteMany({});
    await Experience.deleteMany({});
    console.log("✅ Cleared existing data");

    // Insert default data
    await TechStack.insertMany(defaultTechStack);
    console.log("✅ Seeded tech stack data");

    await Hero.create(defaultHero);
    console.log("✅ Seeded hero data");

    await About.create(defaultAbout);
    console.log("✅ Seeded about data");

    await Skill.insertMany(defaultSkills);
    console.log("✅ Seeded skills data");

    await Experience.insertMany(defaultExperience);
    console.log("✅ Seeded experience data");

    console.log("🎉 Database seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
}

seedDatabase();
`;

fs.writeFileSync(path.join(__dirname, "server", "seed.js"), seedScript);

// Run the seed script
log("🌱 Seeding database with default data...", "blue");
if (runCommand("node seed.js", path.join(__dirname, "server"))) {
  log("✅ Database seeded successfully", "green");
} else {
  log(
    "⚠️  Database seeding failed, but you can run it manually later",
    "yellow"
  );
  log("   Run: cd server && node seed.js", "yellow");
}

log("\n🎉 Setup completed successfully!", "green");
log("\n📋 Next steps:", "cyan");
log("1. Make sure MongoDB is running on your system", "yellow");
log("2. Update the .env files with your actual values", "yellow");
log("3. Run: npm run dev (to start all services)", "yellow");
log("4. Open http://localhost:3000 for the portfolio website", "yellow");
log("5. Open http://localhost:3001 for the admin dashboard", "yellow");
log("6. Default admin credentials: admin@portfolio.com / admin123", "yellow");

log("\n🔐 Default Admin Credentials:", "magenta");
log("Email: admin@portfolio.com", "yellow");
log("Password: admin123", "yellow");
log("⚠️  Please change these in production!", "red");

log("\n📚 Documentation:", "cyan");
log("Check README.md for detailed setup and usage instructions", "yellow");

log("\n🚀 Happy coding!", "green");
