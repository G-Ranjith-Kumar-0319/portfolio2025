import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import styled from "styled-components";
import { useProjects } from "../hooks/useProjects";

// This is an example of how to integrate the CMS with your existing Projects component
// You can replace the existing Projects.jsx with this version to use the CMS

const ProjectsSection = styled.section`
  padding: 8rem 0;
  position: relative;
  background: linear-gradient(
    135deg,
    rgba(99, 102, 241, 0.05),
    rgba(139, 92, 246, 0.05)
  );
  overflow: hidden;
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
  white-space: nowrap;
  flex-shrink: 0;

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

  &:hover {
    transform: translateY(-15px) scale(1.02);
    border-color: rgba(99, 102, 241, 0.5);
    box-shadow: 0 30px 60px rgba(99, 102, 241, 0.2);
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

const ProjectContent = styled.div`
  padding: 1.5rem;
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  height: 100%;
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
  white-space: nowrap;
  flex-shrink: 0;
  min-width: fit-content;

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

const LoadingSpinner = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  font-size: 1.5rem;
  color: #6366f1;
`;

const ErrorMessage = styled.div`
  text-align: center;
  padding: 2rem;
  color: #ef4444;
  font-size: 1.1rem;
`;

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

function ProjectsWithCMS() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.2 });
  const [activeCategory, setActiveCategory] = useState("all");

  // Use the CMS hook instead of hardcoded data
  const { projects, loading, error } = useProjects(activeCategory);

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

  if (loading) {
    return (
      <ProjectsSection id="projects" ref={ref}>
        <Container>
          <LoadingSpinner>Loading projects...</LoadingSpinner>
        </Container>
      </ProjectsSection>
    );
  }

  if (error) {
    return (
      <ProjectsSection id="projects" ref={ref}>
        <Container>
          <ErrorMessage>{error}. Using fallback data.</ErrorMessage>
        </Container>
      </ProjectsSection>
    );
  }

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

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <ProjectsGrid>
            {projects.map((project, index) => (
              <ProjectCard
                key={project._id || project.id}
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
                        variants={itemVariants}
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
        </motion.div>
      </Container>
    </ProjectsSection>
  );
}

export default ProjectsWithCMS;
