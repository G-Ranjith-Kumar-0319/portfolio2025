import React, { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import styled from "styled-components";
import { publicAPI } from "../services/api";

const SkillsSection = styled.section`
  padding: 5rem 0;
  position: relative;
  background: linear-gradient(
    135deg,
    rgba(139, 92, 246, 0.05),
    rgba(236, 72, 153, 0.05)
  );
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
`;

const SectionHeader = styled(motion.div)`
  text-align: center;
  margin-bottom: 4rem;
`;

const SectionTitle = styled.h2`
  font-size: 3rem;
  font-weight: 800;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;

  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const SectionSubtitle = styled.p`
  font-size: 1.2rem;
  color: #a1a1aa;
  max-width: 600px;
  margin: 0 auto;
`;

const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const SkillCategory = styled(motion.div)`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 2rem;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    border-color: #8b5cf6;
    box-shadow: 0 20px 40px rgba(139, 92, 246, 0.2);
  }
`;

const CategoryTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  color: #ffffff;
  display: flex;
  align-items: center;
  gap: 0.8rem;
`;

const CategoryIcon = styled.div`
  font-size: 1.8rem;
`;

const SkillsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const SkillItem = styled(motion.div)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;

  &:hover {
    background: rgba(139, 92, 246, 0.1);
    border-color: #8b5cf6;
    transform: translateX(5px);
  }
`;

const SkillInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const SkillIcon = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  font-weight: 700;
  color: #ffffff;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;

  &:hover {
    background: rgba(139, 92, 246, 0.2);
    border-color: #8b5cf6;
    box-shadow: 0 6px 20px rgba(139, 92, 246, 0.3);
    transform: scale(1.05);
  }
`;

const SkillName = styled.span`
  font-weight: 600;
  color: #ffffff;
`;

const SkillLevel = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const LevelBar = styled.div`
  width: 80px;
  height: 6px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
  overflow: hidden;
`;

const LevelFill = styled(motion.div)`
  height: 100%;
  background: linear-gradient(90deg, #8b5cf6, #ec4899);
  border-radius: 3px;
`;

const LevelText = styled.span`
  font-size: 0.8rem;
  color: #a1a1aa;
  font-weight: 500;
`;

const TechStack = styled.div`
  display: flex;
  flex-wrap: nowrap;
  gap: 1rem;
  margin-top: 3rem;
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
    background: rgba(139, 92, 246, 0.5);
    border-radius: 2px;
  }
`;

const TechCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 1.5rem;
  text-align: center;
  transition: all 0.3s ease;
  flex-shrink: 0;
  min-width: 200px;
  white-space: nowrap;

  &:hover {
    transform: translateY(-5px);
    border-color: #ec4899;
    box-shadow: 0 15px 30px rgba(236, 72, 153, 0.2);
  }
`;

const TechIcon = styled.div`
  font-size: 2.5rem;
  margin-bottom: 1rem;
`;

const TechName = styled.h4`
  font-size: 1.1rem;
  font-weight: 600;
  color: #ffffff;
  margin-bottom: 0.5rem;
`;

const TechDescription = styled.p`
  font-size: 0.9rem;
  color: #a1a1aa;
  line-height: 1.4;
`;

const FloatingShapes = styled.div`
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
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
  border-radius: 50%;
  opacity: 0.1;

  &.shape-1 {
    width: 120px;
    height: 120px;
    top: 20%;
    left: 5%;
  }

  &.shape-2 {
    width: 80px;
    height: 80px;
    bottom: 30%;
    right: 10%;
  }

  &.shape-3 {
    width: 60px;
    height: 60px;
    top: 60%;
    left: 15%;
  }
`;

// Default fallback data
const defaultSkillsData = {
  coding: {
    title: "Coding",
    icon: "💻",
    skills: [
      { name: "HTML", level: 95, icon: "🌐" },
      { name: "CSS", level: 90, icon: "🎨" },
      { name: "JavaScript", level: 88, icon: "⚡" },
      { name: "React.js", level: 92, icon: "⚛️" },
      { name: "Node.js", level: 85, icon: "🟢" },
      { name: "MongoDB", level: 80, icon: "🍃" },
      { name: "MySQL", level: 82, icon: "🗄️" },
      { name: "Redux", level: 85, icon: "🔄" },
    ],
  },
  design: {
    title: "Design",
    icon: "🎨",
    skills: [
      { name: "Photoshop", level: 90, icon: "🖼️" },
      { name: "Illustrator", level: 88, icon: "✏️" },
      { name: "Figma", level: 85, icon: "🎯" },
      { name: "After Effects", level: 75, icon: "🎬" },
      { name: "CorelDraw", level: 80, icon: "🎨" },
      { name: "Dreamweaver", level: 85, icon: "🌐" },
    ],
  },
  tools: {
    title: "Tools & Others",
    icon: "🛠️",
    skills: [
      { name: "Git/GitHub", level: 88, icon: "📚" },
      { name: "WordPress", level: 85, icon: "📝" },
      { name: "Shopify", level: 80, icon: "🛒" },
      { name: "Magento2", level: 75, icon: "🛍️" },
      { name: "Bootstrap", level: 90, icon: "🎯" },
      { name: "VS Code", level: 95, icon: "💻" },
    ],
  },
};

const defaultTechStack = [
  {
    name: "Frontend Development",
    icon: "⚛️",
    description: "React, HTML5, CSS3, JavaScript, Bootstrap",
  },
  {
    name: "Backend Development",
    icon: "🟢",
    description: "Node.js, Express.js, RESTful APIs",
  },
  {
    name: "Database Management",
    icon: "🗄️",
    description: "MongoDB, MySQL, Database Design",
  },
  {
    name: "UI/UX Design",
    icon: "🎨",
    description: "Figma, Photoshop, Illustrator, Wireframing",
  },
  {
    name: "Version Control",
    icon: "📚",
    description: "Git, GitHub, Code Collaboration",
  },
  {
    name: "E-commerce",
    icon: "🛒",
    description: "Shopify, Magento2, WooCommerce",
  },
];

function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.2 });
  const [skillsData, setSkillsData] = useState(defaultSkillsData);
  const [techStack, setTechStack] = useState(defaultTechStack);

  useEffect(() => {
    fetchSkillsData();
    fetchTechStackData();
  }, []);

  const fetchSkillsData = async () => {
    try {
      const response = await publicAPI.getSkills();
      const skills = response.data.skills || [];

      // Group skills by category
      const groupedSkills = skills.reduce((acc, skill) => {
        const category = skill.category || "tools";
        if (!acc[category]) {
          acc[category] = {
            title: category.charAt(0).toUpperCase() + category.slice(1),
            icon: getCategoryIcon(category),
            skills: [],
          };
        }
        acc[category].skills.push({
          name: skill.name,
          level: skill.proficiency,
          icon: skill.icon,
        });
        return acc;
      }, {});

      setSkillsData(groupedSkills);
    } catch (error) {
      console.error("Error fetching skills data:", error);
      setSkillsData(defaultSkillsData);
    }
  };

  const fetchTechStackData = async () => {
    try {
      const response = await publicAPI.getTechStack();
      const techStackData = response.data.techStack || [];
      setTechStack(techStackData);
    } catch (error) {
      console.error("Error fetching tech stack data:", error);
      setTechStack(defaultTechStack);
    }
  };

  const getCategoryIcon = (category) => {
    const icons = {
      frontend: "💻",
      backend: "🟢",
      database: "🗄️",
      tools: "🛠️",
      design: "🎨",
      mobile: "📱",
    };
    return icons[category] || "🛠️";
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  return (
    <SkillsSection id="skills" ref={ref}>
      <Container>
        <SectionHeader
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <SectionTitle variants={itemVariants}>
            Skills & Expertise
          </SectionTitle>
          <SectionSubtitle variants={itemVariants}>
            A comprehensive overview of my technical skills and design
            capabilities
          </SectionSubtitle>
        </SectionHeader>

        <SkillsGrid>
          {Object.entries(skillsData).map(([key, category], index) => (
            <SkillCategory
              key={key}
              variants={cardVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              transition={{ delay: index * 0.2 }}
              whileHover={{ scale: 1.02 }}
            >
              <CategoryTitle>
                <CategoryIcon>{category.icon}</CategoryIcon>
                {category.title}
              </CategoryTitle>

              <SkillsList>
                {category.skills.map((skill, skillIndex) => (
                  <SkillItem
                    key={skill.name}
                    variants={itemVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    transition={{ delay: index * 0.2 + skillIndex * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <SkillInfo>
                      <SkillIcon
                        style={{
                          background: `linear-gradient(135deg, #8b5cf6, #ec4899)`,
                        }}
                      >
                        {skill.icon}
                      </SkillIcon>
                      <SkillName>{skill.name}</SkillName>
                    </SkillInfo>

                    <SkillLevel>
                      <LevelBar>
                        <LevelFill
                          initial={{ width: 0 }}
                          animate={
                            isInView
                              ? { width: `${skill.level}%` }
                              : { width: 0 }
                          }
                          transition={{
                            delay: index * 0.2 + skillIndex * 0.1 + 0.5,
                            duration: 1,
                          }}
                        />
                      </LevelBar>
                      <LevelText>{skill.level}%</LevelText>
                    </SkillLevel>
                  </SkillItem>
                ))}
              </SkillsList>
            </SkillCategory>
          ))}
        </SkillsGrid>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <SectionTitle
            style={{ fontSize: "2rem", marginBottom: "2rem" }}
            variants={itemVariants}
          >
            Technology Stack
          </SectionTitle>

          <TechStack>
            {techStack.map((tech, index) => (
              <TechCard
                key={tech.name}
                variants={cardVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, rotateY: 5 }}
              >
                <TechIcon>{tech.icon}</TechIcon>
                <TechName>{tech.name}</TechName>
                <TechDescription>{tech.description}</TechDescription>
              </TechCard>
            ))}
          </TechStack>
        </motion.div>

        <FloatingShapes>
          <FloatingShape
            className="shape-1"
            animate={{
              y: [0, -30, 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <FloatingShape
            className="shape-2"
            animate={{
              y: [0, 20, 0],
              x: [0, -15, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <FloatingShape
            className="shape-3"
            animate={{
              scale: [1, 1.3, 1],
              rotate: [0, -90, -180],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </FloatingShapes>
      </Container>
    </SkillsSection>
  );
}

export default Skills;
