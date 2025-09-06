const mongoose = require("mongoose");
require("dotenv").config();

// Import Project model
const Project = require("./models/Project");

const defaultProjects = [
  {
    title: "Ophtalma Medical Website",
    description:
      "A comprehensive medical website for Ophtalma clinic featuring modern design, responsive layout, and user-friendly interface with advanced appointment booking system.",
    image: "🏥",
    technologies: ["React", "Node.js", "MongoDB", "CSS3", "JavaScript"],
    liveUrl: "https://www.ophtalma.com/",
    githubUrl: "#",
    category: "medical",
    status: "Live",
    views: "2.5K",
    rating: "4.9",
    featured: true,
    order: 1,
    isActive: true,
  },
  {
    title: "Adventum Solutions Platform",
    description:
      "Corporate website for Adventum Solutions with advanced features, dashboard integration, and modern UI/UX design with real-time analytics.",
    image: "💼",
    technologies: ["React", "Express.js", "MySQL", "Bootstrap", "jQuery"],
    liveUrl: "https://www.adventum.ch/",
    githubUrl: "#",
    category: "corporate",
    status: "Live",
    views: "1.8K",
    rating: "4.8",
    featured: true,
    order: 2,
    isActive: true,
  },
  {
    title: "Advamag Magazine",
    description:
      "Digital magazine platform with content management system, responsive design, and interactive features with subscription management.",
    image: "📰",
    technologies: ["WordPress", "PHP", "MySQL", "CSS3", "JavaScript"],
    liveUrl: "http://advamag.com/",
    githubUrl: "#",
    category: "media",
    status: "Live",
    views: "3.2K",
    rating: "4.7",
    featured: false,
    order: 3,
    isActive: true,
  },
  {
    title: "Marbella Royal Clinic",
    description:
      "Luxury medical clinic website with elegant design, appointment booking system, and multilingual support with patient portal integration.",
    image: "👑",
    technologies: ["React", "Node.js", "MongoDB", "SCSS", "Redux"],
    liveUrl: "https://www.marbellaroyalclinic.com/",
    githubUrl: "#",
    category: "medical",
    status: "Live",
    views: "4.1K",
    rating: "4.9",
    featured: true,
    order: 4,
    isActive: true,
  },
  {
    title: "Hylunia Skincare E-commerce",
    description:
      "E-commerce platform for skincare products with shopping cart, payment integration, and product management with inventory tracking.",
    image: "🧴",
    technologies: ["Shopify", "Liquid", "JavaScript", "CSS3", "HTML5"],
    liveUrl: "https://hylunia.com",
    githubUrl: "#",
    category: "ecommerce",
    status: "Live",
    views: "5.7K",
    rating: "4.8",
    featured: true,
    order: 5,
    isActive: true,
  },
  {
    title: "Shivyog Spiritual Platform",
    description:
      "Spiritual and wellness platform with meditation features, user accounts, and content management system with community features.",
    image: "🧘",
    technologies: ["React", "Node.js", "MongoDB", "Express.js", "Bootstrap"],
    liveUrl: "https://shivyog.com/",
    githubUrl: "#",
    category: "wellness",
    status: "Live",
    views: "6.3K",
    rating: "4.9",
    featured: true,
    order: 6,
    isActive: true,
  },
  {
    title: "Cure is Possible Foundation",
    description:
      "Non-profit organization website with donation system, event management, and community features with volunteer portal.",
    image: "❤️",
    technologies: ["WordPress", "PHP", "MySQL", "CSS3", "JavaScript"],
    liveUrl: "https://cureispossible.org/",
    githubUrl: "#",
    category: "nonprofit",
    status: "Live",
    views: "2.1K",
    rating: "4.8",
    featured: false,
    order: 7,
    isActive: true,
  },
  {
    title: "Hymed Skincare",
    description:
      "Professional skincare brand website with product showcase, online consultation, and appointment booking with AI skin analysis.",
    image: "💆",
    technologies: ["React", "Node.js", "MongoDB", "Redux", "Material-UI"],
    liveUrl: "https://hymedskincare.com/",
    githubUrl: "#",
    category: "ecommerce",
    status: "Live",
    views: "3.9K",
    rating: "4.7",
    featured: true,
    order: 8,
    isActive: true,
  },
  {
    title: "Ishan Shivanand Portfolio",
    description:
      "Personal portfolio website for spiritual teacher with video integration, blog system, and event calendar with live streaming.",
    image: "🎭",
    technologies: ["WordPress", "PHP", "MySQL", "CSS3", "JavaScript"],
    liveUrl: "https://ishanshivanand.com/",
    githubUrl: "#",
    category: "portfolio",
    status: "Live",
    views: "1.5K",
    rating: "4.6",
    featured: false,
    order: 9,
    isActive: true,
  },
  {
    title: "Alchmi Growth Services",
    description:
      "Business growth consultancy website with service showcase, client testimonials, and contact forms with CRM integration.",
    image: "📈",
    technologies: ["HTML5", "CSS3", "JavaScript", "jQuery", "Bootstrap"],
    liveUrl: "http://alchmi.com/",
    githubUrl: "#",
    category: "corporate",
    status: "Live",
    views: "1.2K",
    rating: "4.5",
    featured: false,
    order: 10,
    isActive: true,
  },
  {
    title: "Perfeccura Beauty",
    description:
      "Beauty and wellness website with service booking, gallery showcase, and client management system with virtual consultations.",
    image: "💄",
    technologies: ["WordPress", "PHP", "MySQL", "CSS3", "JavaScript"],
    liveUrl: "http://www.perfeccura.com/",
    githubUrl: "#",
    category: "beauty",
    status: "Live",
    views: "2.8K",
    rating: "4.7",
    featured: false,
    order: 11,
    isActive: true,
  },
  {
    title: "Medpick Healthcare",
    description:
      "Healthcare platform with doctor directory, appointment booking, and patient management system with telemedicine features.",
    image: "🏥",
    technologies: ["React", "Node.js", "MongoDB", "Express.js", "Bootstrap"],
    liveUrl: "https://www.medpick.in/",
    githubUrl: "#",
    category: "medical",
    status: "Live",
    views: "4.5K",
    rating: "4.8",
    featured: true,
    order: 12,
    isActive: true,
  },
];

async function seedProjects() {
  try {
    await mongoose.connect(
      process.env.MONGODB_URI || "mongodb://localhost:27017/portfolio_cms"
    );
    console.log("✅ Connected to MongoDB");

    // Clear existing projects
    await Project.deleteMany({});
    console.log("✅ Cleared existing projects");

    // Insert default projects
    await Project.insertMany(defaultProjects);
    console.log("✅ Seeded projects data");

    console.log("🎉 Projects seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding projects:", error);
    process.exit(1);
  }
}

seedProjects();
