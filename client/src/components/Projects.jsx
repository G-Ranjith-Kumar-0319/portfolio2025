import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import styled from "styled-components";

const ProjectsSection = styled.section`
  padding: 8rem 0;
  position: relative;
  background: linear-gradient(
    135deg,
    rgba(99, 102, 241, 0.05),
    rgba(139, 92, 246, 0.05)
  );
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(
        circle at 20% 80%,
        rgba(99, 102, 241, 0.1) 0%,
        transparent 50%
      ),
      radial-gradient(
        circle at 80% 20%,
        rgba(139, 92, 246, 0.1) 0%,
        transparent 50%
      );
    pointer-events: none;
  }
`;

const Container = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
  position: relative;
  z-index: 2;
`;

const SectionHeader = styled(motion.div)`
  text-align: center;
  margin-bottom: 5rem;
`;

const SectionTitle = styled.h2`
  font-size: 4rem;
  font-weight: 900;
  margin-bottom: 1.5rem;
  background: linear-gradient(135deg, #6366f1, #8b5cf6, #ec4899);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-shadow: 0 0 30px rgba(99, 102, 241, 0.3);

  @media (max-width: 768px) {
    font-size: 3rem;
  }
`;

const SectionSubtitle = styled.p`
  font-size: 1.4rem;
  color: #94a3b8;
  max-width: 700px;
  margin: 0 auto;
  line-height: 1.6;
  font-weight: 300;
`;

const FilterTabs = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 4rem;
  flex-wrap: nowrap;
  overflow-x: auto;
  padding: 0.5rem 0;

  &::-webkit-scrollbar {
    height: 4px;
  }

  &::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.1);
    border-radius: 2px;
  }

  &::-webkit-scrollbar-thumb {
    background: rgba(99, 102, 241, 0.5);
    border-radius: 2px;
  }
`;

const FilterTab = styled(motion.button)`
  padding: 0.6rem 1.2rem;
  border: 2px solid rgba(255, 255, 255, 0.1);
  background: ${(props) =>
    props.$active
      ? "linear-gradient(135deg, #6366f1, #8b5cf6)"
      : "rgba(255, 255, 255, 0.05)"};
  color: ${(props) => (props.$active ? "#ffffff" : "#94a3b8")};
  border-radius: 25px;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  backdrop-filter: blur(20px);
  position: relative;
  overflow: hidden;
  white-space: nowrap;
  flex-shrink: 0;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(255, 255, 255, 0.2),
      transparent
    );
    transition: left 0.5s;
  }

  &:hover::before {
    left: 100%;
  }

  &:hover {
    border-color: #6366f1;
    color: #ffffff;
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(99, 102, 241, 0.3);
  }
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 3rem;
  margin-bottom: 4rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const ProjectCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(30px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 24px;
  overflow: hidden;
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  cursor: pointer;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(
      135deg,
      rgba(99, 102, 241, 0.1),
      rgba(139, 92, 246, 0.1),
      rgba(236, 72, 153, 0.1)
    );
    opacity: 0;
    transition: opacity 0.5s ease;
    z-index: 1;
  }

  &:hover {
    transform: translateY(-15px) scale(1.02);
    border-color: rgba(99, 102, 241, 0.5);
    box-shadow: 0 30px 60px rgba(99, 102, 241, 0.2),
      0 0 0 1px rgba(99, 102, 241, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.1);

    &::before {
      opacity: 1;
    }
  }
`;

const ProjectImage = styled.div`
  height: 250px;
  background: linear-gradient(135deg, #6366f1, #8b5cf6, #ec4899);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 4rem;
  color: #ffffff;
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(
      45deg,
      rgba(255, 255, 255, 0.2) 0%,
      transparent 50%,
      rgba(255, 255, 255, 0.2) 100%
    );
    transform: translateX(-100%);
    transition: transform 0.8s ease;
  }

  &::after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(
      circle at center,
      rgba(255, 255, 255, 0.1) 0%,
      transparent 70%
    );
    opacity: 0;
    transition: opacity 0.5s ease;
  }

  ${ProjectCard}:hover &::before {
    transform: translateX(100%);
  }

  ${ProjectCard}:hover &::after {
    opacity: 1;
  }
`;

const ProjectContent = styled.div`
  padding: 1.5rem;
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  height: 100%;
`;

const ProjectTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 800;
  color: #ffffff;
  margin-bottom: 1rem;
  line-height: 1.3;
`;

const ProjectDescription = styled.p`
  font-size: 1rem;
  color: #94a3b8;
  line-height: 1.7;
  margin-bottom: 1.5rem;
  font-weight: 300;
`;

const ProjectTech = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-bottom: 1.5rem;
`;

const TechTag = styled(motion.span)`
  background: linear-gradient(
    135deg,
    rgba(99, 102, 241, 0.2),
    rgba(139, 92, 246, 0.2)
  );
  color: #a5b4fc;
  padding: 0.3rem 0.8rem;
  border-radius: 15px;
  font-size: 0.75rem;
  font-weight: 600;
  border: 1px solid rgba(99, 102, 241, 0.3);
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;

  &:hover {
    background: linear-gradient(
      135deg,
      rgba(99, 102, 241, 0.3),
      rgba(139, 92, 246, 0.3)
    );
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(99, 102, 241, 0.2);
  }
`;

const ProjectLinks = styled.div`
  display: flex;
  gap: 0.8rem;
  flex-wrap: nowrap;
  align-items: center;
  justify-content: flex-start;
  width: 100%;
  margin-top: auto;
`;

const ProjectLink = styled(motion.a)`
  padding: 0.5rem 1rem;
  border-radius: 10px;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.85rem;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  align-items: center;
  gap: 0.4rem;
  position: relative;
  overflow: hidden;
  white-space: nowrap;
  flex-shrink: 0;
  min-width: fit-content;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(255, 255, 255, 0.2),
      transparent
    );
    transition: left 0.5s;
  }

  &:hover::before {
    left: 100%;
  }

  &.primary {
    background: linear-gradient(135deg, #6366f1, #8b5cf6);
    color: #ffffff;
    box-shadow: 0 4px 15px rgba(99, 102, 241, 0.3);

    &:hover {
      transform: translateY(-3px);
      box-shadow: 0 15px 30px rgba(99, 102, 241, 0.4);
    }
  }

  &.secondary {
    background: transparent;
    color: #6366f1;
    border: 2px solid #6366f1;

    &:hover {
      background: linear-gradient(135deg, #6366f1, #8b5cf6);
      color: #ffffff;
      transform: translateY(-3px);
      box-shadow: 0 15px 30px rgba(99, 102, 241, 0.3);
    }
  }
`;

const FloatingElements = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  overflow: hidden;
`;

const FloatingShape = styled(motion.div)`
  position: absolute;
  background: linear-gradient(135deg, #6366f1, #8b5cf6, #ec4899);
  border-radius: 50%;
  opacity: 0.15;
  filter: blur(2px);
  box-shadow: 0 0 20px rgba(99, 102, 241, 0.3);

  &.shape-1 {
    width: 180px;
    height: 180px;
    top: 15%;
    right: 8%;
  }

  &.shape-2 {
    width: 120px;
    height: 120px;
    bottom: 25%;
    left: 8%;
  }

  &.shape-3 {
    width: 90px;
    height: 90px;
    top: 45%;
    right: 12%;
  }

  &.shape-4 {
    width: 70px;
    height: 70px;
    top: 65%;
    left: 25%;
  }
`;

const BackgroundElements = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
`;

const FloatingBall = styled(motion.div)`
  position: absolute;
  border-radius: 50%;
  background: linear-gradient(135deg, #6366f1, #8b5cf6, #ec4899);
  opacity: 0.08;
  filter: blur(1px);
  box-shadow: 0 0 20px rgba(99, 102, 241, 0.2);
`;

const GlowingSpear = styled(motion.div)`
  position: absolute;
  width: 2px;
  height: 40px;
  background: linear-gradient(180deg, #6366f1, #8b5cf6, #ec4899);
  border-radius: 2px;
  opacity: 0.2;
  box-shadow: 0 0 10px rgba(99, 102, 241, 0.3);

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: -1px;
    width: 4px;
    height: 4px;
    background: #6366f1;
    border-radius: 50%;
    box-shadow: 0 0 8px rgba(99, 102, 241, 0.4);
  }

  &::after {
    content: "";
    position: absolute;
    bottom: 0;
    left: -1px;
    width: 4px;
    height: 4px;
    background: #ec4899;
    border-radius: 50%;
    box-shadow: 0 0 8px rgba(236, 72, 153, 0.4);
  }
`;

const ProjectBadge = styled(motion.div)`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: linear-gradient(135deg, #10b981, #059669);
  color: #ffffff;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 700;
  z-index: 3;
  box-shadow: 0 4px 15px rgba(16, 185, 129, 0.3);
`;

const ProjectStats = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  margin-bottom: 1rem;
`;

const StatItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.3rem;
`;

const StatValue = styled.span`
  font-size: 1.2rem;
  font-weight: 800;
  color: #6366f1;
`;

const StatLabel = styled.span`
  font-size: 0.8rem;
  color: #94a3b8;
  font-weight: 500;
`;

const projectsData = [
  {
    id: 1,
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
  },
  {
    id: 2,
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
  },
  {
    id: 3,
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
  },
  {
    id: 4,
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
  },
  {
    id: 5,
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
  },
  {
    id: 6,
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
  },
  {
    id: 7,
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
  },
  {
    id: 8,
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
  },
  {
    id: 9,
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
  },
  {
    id: 10,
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
  },
  {
    id: 11,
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
  },
  {
    id: 12,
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
  },
];

const categories = [
  { id: "all", name: "All Projects" },
  { id: "medical", name: "Medical" },
  { id: "ecommerce", name: "E-commerce" },
  { id: "corporate", name: "Corporate" },
  { id: "wellness", name: "Wellness" },
  { id: "portfolio", name: "Portfolio" },
  { id: "beauty", name: "Beauty" },
  { id: "media", name: "Media" },
  { id: "nonprofit", name: "Non-profit" },
];

function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.2 });
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProjects = projectsData.filter(
    (project) => activeCategory === "all" || project.category === activeCategory
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.4, 0, 0.2, 1],
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 60, scale: 0.8, rotateX: -15 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      rotateX: 0,
      transition: {
        duration: 1,
        ease: [0.4, 0, 0.2, 1],
      },
    },
  };

  const techVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <ProjectsSection id="projects" ref={ref}>
      <Container>
        <SectionHeader
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <SectionTitle variants={itemVariants}>Featured Projects</SectionTitle>
          <SectionSubtitle variants={itemVariants}>
            A showcase of my recent work and creative projects
          </SectionSubtitle>
        </SectionHeader>

        <FilterTabs>
          {categories.map((category) => (
            <FilterTab
              key={category.id}
              $active={activeCategory === category.id}
              onClick={() => setActiveCategory(category.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category.name}
            </FilterTab>
          ))}
        </FilterTabs>

        <ProjectsGrid
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              variants={cardVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              transition={{ delay: index * 0.1 }}
              whileHover={{
                scale: 1.02,
                rotateY: 2,
                transition: { duration: 0.3 },
              }}
              whileTap={{ scale: 0.98 }}
            >
              {project.featured && (
                <ProjectBadge
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  ⭐ Featured
                </ProjectBadge>
              )}

              <ProjectImage>
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.3 + index * 0.1, duration: 0.6 }}
                >
                  {project.image}
                </motion.div>
              </ProjectImage>

              <ProjectContent>
                <ProjectTitle>{project.title}</ProjectTitle>
                <ProjectDescription>{project.description}</ProjectDescription>

                <ProjectTech>
                  {project.technologies.map((tech, idx) => (
                    <TechTag
                      key={idx}
                      variants={techVariants}
                      initial="hidden"
                      animate={isInView ? "visible" : "hidden"}
                      transition={{ delay: 0.4 + index * 0.1 + idx * 0.05 }}
                      whileHover={{
                        scale: 1.1,
                        y: -2,
                        transition: { duration: 0.2 },
                      }}
                    >
                      {tech}
                    </TechTag>
                  ))}
                </ProjectTech>

                <ProjectStats>
                  <StatItem>
                    <StatValue>{project.views}</StatValue>
                    <StatLabel>Views</StatLabel>
                  </StatItem>
                  <StatItem>
                    <StatValue>★ {project.rating}</StatValue>
                    <StatLabel>Rating</StatLabel>
                  </StatItem>
                  <StatItem>
                    <StatValue>{project.status}</StatValue>
                    <StatLabel>Status</StatLabel>
                  </StatItem>
                </ProjectStats>

                <ProjectLinks>
                  <ProjectLink
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="primary"
                    whileHover={{
                      scale: 1.05,
                      y: -2,
                      transition: { duration: 0.2 },
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span>🌐</span>
                    Live Demo
                  </ProjectLink>
                  <ProjectLink
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="secondary"
                    whileHover={{
                      scale: 1.05,
                      y: -2,
                      transition: { duration: 0.2 },
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span>📚</span>
                    Code
                  </ProjectLink>
                </ProjectLinks>
              </ProjectContent>
            </ProjectCard>
          ))}
        </ProjectsGrid>

        <FloatingElements>
          <FloatingShape
            className="shape-1"
            animate={{
              y: [0, -50, 0, -30, 0],
              x: [0, 20, 0, -15, 0],
              rotate: [0, 180, 360, 540, 720],
              scale: [1, 1.2, 0.8, 1.1, 1],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <FloatingShape
            className="shape-2"
            animate={{
              y: [0, 40, 0, 25, 0],
              x: [0, -30, 0, 20, 0],
              rotate: [0, -120, -240, -360, -480],
              scale: [1, 0.9, 1.3, 0.8, 1],
            }}
            transition={{
              duration: 16,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <FloatingShape
            className="shape-3"
            animate={{
              scale: [1, 1.4, 0.7, 1.2, 1],
              rotate: [0, 90, 180, 270, 360],
              y: [0, -25, 0, 15, 0],
              x: [0, 10, 0, -20, 0],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <FloatingShape
            className="shape-4"
            animate={{
              scale: [1, 1.5, 0.6, 1.3, 1],
              rotate: [0, -200, -400, -600, -800],
              x: [0, 15, 0, -25, 0],
              y: [0, 20, 0, -10, 0],
            }}
            transition={{
              duration: 22,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </FloatingElements>

        {/* Background Elements */}
        <BackgroundElements>
          {/* Floating Balls */}
          <FloatingBall
            style={{
              width: "100px",
              height: "100px",
              top: "8%",
              left: "3%",
            }}
            animate={{
              y: [0, -25, 0, -15, 0],
              x: [0, 12, 0, -8, 0],
              scale: [1, 1.1, 0.9, 1.05, 1],
              rotate: [0, 150, 300, 450, 600],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <FloatingBall
            style={{
              width: "70px",
              height: "70px",
              top: "25%",
              right: "8%",
            }}
            animate={{
              y: [0, 20, 0, 12, 0],
              x: [0, -15, 0, 8, 0],
              scale: [1, 0.8, 1.2, 0.9, 1],
              rotate: [0, -90, -180, -270, -360],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <FloatingBall
            style={{
              width: "50px",
              height: "50px",
              bottom: "35%",
              left: "5%",
            }}
            animate={{
              y: [0, -18, 0, 10, 0],
              x: [0, 10, 0, -6, 0],
              scale: [1, 1.3, 0.7, 1.1, 1],
              rotate: [0, 75, 150, 225, 300],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <FloatingBall
            style={{
              width: "85px",
              height: "85px",
              bottom: "20%",
              right: "3%",
            }}
            animate={{
              y: [0, 25, 0, -12, 0],
              x: [0, -12, 0, 15, 0],
              scale: [1, 1.4, 0.6, 1.2, 1],
              rotate: [0, -180, -360, -540, -720],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <FloatingBall
            style={{
              width: "60px",
              height: "60px",
              top: "55%",
              left: "12%",
            }}
            animate={{
              y: [0, -20, 0, 15, 0],
              x: [0, 15, 0, -10, 0],
              scale: [1, 1.05, 0.95, 1.1, 1],
              rotate: [0, 120, 240, 360, 480],
            }}
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <FloatingBall
            style={{
              width: "90px",
              height: "90px",
              top: "70%",
              right: "12%",
            }}
            animate={{
              y: [0, 22, 0, -18, 0],
              x: [0, -18, 0, 12, 0],
              scale: [1, 1.2, 0.8, 1.15, 1],
              rotate: [0, -150, -300, -450, -600],
            }}
            transition={{
              duration: 16,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Glowing Spears */}
          <GlowingSpear
            style={{
              top: "12%",
              left: "18%",
              transform: "rotate(30deg)",
            }}
            animate={{
              y: [0, -30, 0, -18, 0],
              x: [0, 15, 0, -10, 0],
              rotate: [30, 210, 390, 570, 750],
              opacity: [0.2, 0.3, 0.1, 0.25, 0.2],
            }}
            transition={{
              duration: 11,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <GlowingSpear
            style={{
              top: "40%",
              right: "22%",
              transform: "rotate(-45deg)",
            }}
            animate={{
              y: [0, 25, 0, 15, 0],
              x: [0, -20, 0, 12, 0],
              rotate: [-45, 135, 315, 495, 675],
              opacity: [0.2, 0.4, 0.1, 0.3, 0.2],
            }}
            transition={{
              duration: 13,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <GlowingSpear
            style={{
              bottom: "30%",
              left: "25%",
              transform: "rotate(75deg)",
            }}
            animate={{
              y: [0, -28, 0, -16, 0],
              x: [0, 12, 0, -15, 0],
              rotate: [75, 255, 435, 615, 795],
              opacity: [0.2, 0.25, 0.1, 0.35, 0.2],
            }}
            transition={{
              duration: 9,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <GlowingSpear
            style={{
              bottom: "45%",
              right: "12%",
              transform: "rotate(-60deg)",
            }}
            animate={{
              y: [0, 20, 0, 12, 0],
              x: [0, -15, 0, 18, 0],
              rotate: [-60, 120, 300, 480, 660],
              opacity: [0.2, 0.35, 0.1, 0.3, 0.2],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <GlowingSpear
            style={{
              top: "65%",
              left: "3%",
              transform: "rotate(20deg)",
            }}
            animate={{
              y: [0, -25, 0, -15, 0],
              x: [0, 20, 0, -12, 0],
              rotate: [20, 200, 380, 560, 740],
              opacity: [0.2, 0.3, 0.1, 0.4, 0.2],
            }}
            transition={{
              duration: 17,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <GlowingSpear
            style={{
              top: "50%",
              right: "3%",
              transform: "rotate(-75deg)",
            }}
            animate={{
              y: [0, 18, 0, 10, 0],
              x: [0, -25, 0, 15, 0],
              rotate: [-75, 105, 285, 465, 645],
              opacity: [0.2, 0.4, 0.1, 0.3, 0.2],
            }}
            transition={{
              duration: 19,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <GlowingSpear
            style={{
              bottom: "15%",
              left: "35%",
              transform: "rotate(45deg)",
            }}
            animate={{
              y: [0, -22, 0, -13, 0],
              x: [0, 18, 0, -12, 0],
              rotate: [45, 225, 405, 585, 765],
              opacity: [0.2, 0.3, 0.1, 0.35, 0.2],
            }}
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </BackgroundElements>
      </Container>
    </ProjectsSection>
  );
}

export default Projects;
