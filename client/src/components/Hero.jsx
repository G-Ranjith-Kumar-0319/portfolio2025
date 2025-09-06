import React, { useEffect, useRef, useState } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import styled from "styled-components";
import { publicAPI } from "../services/api";

const HeroSection = styled.section`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  padding: 0 2rem;
`;

const HeroContent = styled.div`
  max-width: 1200px;
  width: 100%;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  z-index: 10;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 2rem;
  }
`;

const TextContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const Greeting = styled(motion.div)`
  font-size: 1.2rem;
  color: #6366f1;
  font-weight: 500;
  margin-bottom: 0.5rem;
`;

const Name = styled(motion.h1)`
  font-size: 3.2rem;
  font-weight: 800;
  line-height: 1.1;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #ffffff, #a1a1aa);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  white-space: nowrap;

  @media (max-width: 768px) {
    font-size: 2.5rem;
  }

  @media (max-width: 480px) {
    font-size: 2rem;
  }
`;

const Title = styled(motion.h2)`
  font-size: 2rem;
  font-weight: 600;
  color: #6366f1;
  margin-bottom: 1rem;

  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`;

const Description = styled(motion.p)`
  font-size: 1.2rem;
  line-height: 1.6;
  color: #a1a1aa;
  margin-bottom: 2rem;
  max-width: 500px;

  @media (max-width: 768px) {
    font-size: 1.1rem;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    justify-content: center;
  }
`;

const Button = styled(motion.a)`
  padding: 1rem 2rem;
  border-radius: 50px;
  text-decoration: none;
  font-weight: 600;
  font-size: 1rem;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;

  &.primary {
    background: linear-gradient(135deg, #6366f1, #8b5cf6);
    color: #ffffff;
    border: none;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 30px rgba(99, 102, 241, 0.3);
    }
  }

  &.secondary {
    background: transparent;
    color: #ffffff;
    border: 2px solid #6366f1;

    &:hover {
      background: #6366f1;
      transform: translateY(-2px);
    }
  }
`;

const VisualContent = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 600px;
  perspective: 1000px;

  @media (max-width: 768px) {
    height: 400px;
  }
`;

const MainVisual = styled(motion.div)`
  position: relative;
  width: 400px;
  height: 400px;
  transform-style: preserve-3d;
  margin: 0 auto;

  @media (max-width: 768px) {
    width: 300px;
    height: 300px;
  }
`;

const ParticleContainer = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  overflow: hidden;
`;

const Particle = styled(motion.div)`
  position: absolute;
  width: 4px;
  height: 4px;
  background: #6366f1;
  border-radius: 50%;
  opacity: 0.6;

  &.particle-1 {
    top: 15%;
    left: 15%;
  }

  &.particle-2 {
    top: 25%;
    right: 20%;
  }

  &.particle-3 {
    bottom: 30%;
    left: 25%;
  }

  &.particle-4 {
    bottom: 40%;
    right: 15%;
  }

  &.particle-5 {
    top: 55%;
    left: 10%;
  }

  &.particle-6 {
    top: 65%;
    right: 10%;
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

const SkillIcon = styled(motion.div)`
  position: absolute;
  width: 60px;
  height: 60px;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.8rem;
  box-shadow: 0 0 20px rgba(99, 102, 241, 0.4), 0 0 40px rgba(139, 92, 246, 0.3),
    0 8px 32px rgba(0, 0, 0, 0.3);
  cursor: pointer;
  transform-origin: center;

  &::before {
    content: "";
    position: absolute;
    top: -2px;
    left: -2px;
    right: -2px;
    bottom: -2px;
    background: linear-gradient(45deg, #6366f1, #8b5cf6, #ec4899, #6366f1);
    border-radius: 50%;
    z-index: -1;
    opacity: 0.6;
    filter: blur(4px);
  }

  &.skill-1 {
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    background: linear-gradient(
      135deg,
      rgba(99, 102, 241, 0.3),
      rgba(139, 92, 246, 0.3)
    );
  }

  &.skill-2 {
    top: 25%;
    right: 0;
    transform: translateY(-50%);
    background: linear-gradient(
      135deg,
      rgba(139, 92, 246, 0.3),
      rgba(236, 72, 153, 0.3)
    );
  }

  &.skill-3 {
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    background: linear-gradient(
      135deg,
      rgba(236, 72, 153, 0.3),
      rgba(99, 102, 241, 0.3)
    );
  }

  &.skill-4 {
    top: 25%;
    left: 0;
    transform: translateY(-50%);
    background: linear-gradient(
      135deg,
      rgba(99, 102, 241, 0.3),
      rgba(139, 92, 246, 0.3)
    );
  }

  &.skill-5 {
    top: 12.5%;
    right: 12.5%;
    transform: translate(50%, -50%);
    background: linear-gradient(
      135deg,
      rgba(34, 197, 94, 0.3),
      rgba(59, 130, 246, 0.3)
    );
  }

  &.skill-6 {
    bottom: 12.5%;
    right: 12.5%;
    transform: translate(50%, 50%);
    background: linear-gradient(
      135deg,
      rgba(59, 130, 246, 0.3),
      rgba(168, 85, 247, 0.3)
    );
  }

  &.skill-7 {
    bottom: 12.5%;
    left: 12.5%;
    transform: translate(-50%, 50%);
    background: linear-gradient(
      135deg,
      rgba(168, 85, 247, 0.3),
      rgba(236, 72, 153, 0.3)
    );
  }

  &.skill-8 {
    top: 12.5%;
    left: 12.5%;
    transform: translate(-50%, -50%);
    background: linear-gradient(
      135deg,
      rgba(236, 72, 153, 0.3),
      rgba(34, 197, 94, 0.3)
    );
  }

  @media (max-width: 768px) {
    width: 45px;
    height: 45px;
    font-size: 1.4rem;
  }
`;

const SkillLabel = styled(motion.div)`
  position: absolute;
  bottom: -25px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 0.7rem;
  color: #6366f1;
  font-weight: 600;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
`;

const CentralDeveloperIcon = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 180px;
  height: 180px;
  background: linear-gradient(
    135deg,
    rgba(99, 102, 241, 0.3),
    rgba(139, 92, 246, 0.3)
  );
  backdrop-filter: blur(20px);
  border: 4px solid rgba(255, 255, 255, 0.4);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 5.5rem;
  box-shadow: 0 0 60px rgba(99, 102, 241, 0.6),
    0 0 120px rgba(139, 92, 246, 0.5), 0 0 180px rgba(236, 72, 153, 0.4),
    inset 0 0 40px rgba(255, 255, 255, 0.2);
  cursor: pointer;
  z-index: 10;
  transition: all 0.3s ease;

  &:hover {
    transform: translate(-50%, -50%) scale(1.05);
    box-shadow: 0 0 80px rgba(99, 102, 241, 0.8),
      0 0 160px rgba(139, 92, 246, 0.7), 0 0 240px rgba(236, 72, 153, 0.6),
      inset 0 0 60px rgba(255, 255, 255, 0.3);
  }

  &::before {
    content: "";
    position: absolute;
    top: -6px;
    left: -6px;
    right: -6px;
    bottom: -6px;
    background: linear-gradient(45deg, #6366f1, #8b5cf6, #ec4899, #6366f1);
    border-radius: 50%;
    z-index: -1;
    opacity: 0.9;
    filter: blur(12px);
  }

  @media (max-width: 768px) {
    width: 140px;
    height: 140px;
    font-size: 4.5rem;
  }
`;

const DeveloperLabel = styled(motion.div)`
  position: absolute;
  bottom: -30px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 0.8rem;
  color: #6366f1;
  font-weight: 700;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  text-shadow: 0 0 10px rgba(99, 102, 241, 0.5);
`;

const ScrollIndicator = styled(motion.div)`
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  color: #a1a1aa;
  cursor: pointer;

  @media (max-width: 768px) {
    bottom: 1rem;
  }
`;

const ScrollText = styled.span`
  font-size: 0.9rem;
  font-weight: 500;
`;

const ScrollArrow = styled(motion.div)`
  font-size: 1.5rem;
`;

function Hero() {
  const controls = useAnimation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [heroData, setHeroData] = useState(null);

  // Debug: Log heroData changes
  useEffect(() => {
    console.log("Hero data updated:", heroData);
  }, [heroData]);

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  useEffect(() => {
    fetchHeroData();
  }, []);

  const fetchHeroData = async () => {
    try {
      console.log("Fetching hero data...");
      const response = await publicAPI.getHero();
      console.log("Hero data response:", response.data);
      setHeroData(response.data.hero);
    } catch (error) {
      console.error("Error fetching hero data:", error);
    }
  };

  const scrollToAbout = () => {
    const aboutSection = document.querySelector("#about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToProjects = () => {
    const projectsSection = document.querySelector("#projects");
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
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

  return (
    <HeroSection id="home" ref={ref}>
      <HeroContent>
        <TextContent>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={controls}
          >
            <Greeting variants={itemVariants}>
              {heroData?.greeting || "👋 Hello, I'm"}
            </Greeting>

            <Name variants={itemVariants}>
              {heroData?.name || "G RANJITH KUMAR"}
            </Name>

            <Title variants={itemVariants}>
              {heroData?.title || "UI Design & Developer"}
            </Title>

            <Description variants={itemVariants}>
              {heroData?.description ||
                "Passionate about creating beautiful, functional, and user-centered digital experiences. With 9+ years of experience in web development and design, I bring ideas to life through code and creativity."}
            </Description>

            <ButtonGroup variants={itemVariants}>
              <Button
                href="#projects"
                className="primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToAbout();
                }}
              >
                {heroData?.primaryButtonText || "View My Work"}
                <span>→</span>
              </Button>

              <Button
                href="#contact"
                className="secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => {
                  e.preventDefault();
                  const contactSection = document.querySelector("#contact");
                  if (contactSection) {
                    contactSection.scrollIntoView({ behavior: "smooth" });
                  }
                }}
              >
                {heroData?.secondaryButtonText || "Get In Touch"}
              </Button>
            </ButtonGroup>
          </motion.div>
        </TextContent>

        <VisualContent>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={controls}
            style={{ position: "relative", width: "100%", height: "100%" }}
          >
            <MainVisual
              animate={{
                rotateY: [0, 5, 0, -5, 0],
                rotateX: [0, 2, 0, -2, 0],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            ></MainVisual>

            {/* Floating Particles */}
            <ParticleContainer>
              <Particle
                className="particle-1"
                animate={{
                  y: [0, -20, 0],
                  opacity: [0.6, 1, 0.6],
                  scale: [1, 1.5, 1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <Particle
                className="particle-2"
                animate={{
                  y: [0, 15, 0],
                  opacity: [0.6, 1, 0.6],
                  scale: [1, 1.3, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5,
                }}
              />
              <Particle
                className="particle-3"
                animate={{
                  y: [0, -25, 0],
                  opacity: [0.6, 1, 0.6],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
              />
              <Particle
                className="particle-4"
                animate={{
                  y: [0, 20, 0],
                  opacity: [0.6, 1, 0.6],
                  scale: [1, 1.4, 1],
                }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1.5,
                }}
              />
              <Particle
                className="particle-5"
                animate={{
                  y: [0, -15, 0],
                  opacity: [0.6, 1, 0.6],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 2,
                }}
              />
              <Particle
                className="particle-6"
                animate={{
                  y: [0, 18, 0],
                  opacity: [0.6, 1, 0.6],
                  scale: [1, 1.3, 1],
                }}
                transition={{
                  duration: 3.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 2.5,
                }}
              />
            </ParticleContainer>

            {/* Central Developer Icon - Static */}
            <CentralDeveloperIcon onClick={scrollToProjects}>
              <span>👨‍💻</span>
            </CentralDeveloperIcon>

            {/* Skill Icons in Circle - Floating and Rotating */}
            <SkillIcon
              className="skill-1"
              animate={{
                y: [0, -15, 0],
                rotate: [0, 360],
                scale: [1, 1.15, 1],
                boxShadow: [
                  "0 0 20px rgba(99, 102, 241, 0.4), 0 0 40px rgba(139, 92, 246, 0.3)",
                  "0 0 35px rgba(99, 102, 241, 0.7), 0 0 70px rgba(139, 92, 246, 0.6)",
                  "0 0 20px rgba(99, 102, 241, 0.4), 0 0 40px rgba(139, 92, 246, 0.3)",
                ],
              }}
              transition={{
                y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                rotate: { duration: 15, repeat: Infinity, ease: "linear" },
                scale: { duration: 2.5, repeat: Infinity, ease: "easeInOut" },
                boxShadow: {
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }}
              whileHover={{ scale: 1.4, z: 50, y: -20 }}
            >
              <span>⚛️</span>
              <SkillLabel
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                React
              </SkillLabel>
            </SkillIcon>

            <SkillIcon
              className="skill-2"
              animate={{
                y: [0, -12, 0],
                rotate: [0, 360],
                scale: [1, 1.12, 1],
                boxShadow: [
                  "0 0 20px rgba(139, 92, 246, 0.4), 0 0 40px rgba(236, 72, 153, 0.3)",
                  "0 0 35px rgba(139, 92, 246, 0.7), 0 0 70px rgba(236, 72, 153, 0.6)",
                  "0 0 20px rgba(139, 92, 246, 0.4), 0 0 40px rgba(236, 72, 153, 0.3)",
                ],
              }}
              transition={{
                y: {
                  duration: 3.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.4,
                },
                rotate: {
                  duration: 15,
                  repeat: Infinity,
                  ease: "linear",
                  delay: 1.875,
                },
                scale: {
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.4,
                },
                boxShadow: {
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.4,
                },
              }}
              whileHover={{ scale: 1.4, z: 50, y: -18 }}
            >
              <span>🟢</span>
              <SkillLabel
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}
              >
                Node.js
              </SkillLabel>
            </SkillIcon>

            <SkillIcon
              className="skill-3"
              animate={{
                y: [0, -18, 0],
                rotate: [0, 360],
                scale: [1, 1.18, 1],
                boxShadow: [
                  "0 0 20px rgba(236, 72, 153, 0.4), 0 0 40px rgba(99, 102, 241, 0.3)",
                  "0 0 35px rgba(236, 72, 153, 0.7), 0 0 70px rgba(99, 102, 241, 0.6)",
                  "0 0 20px rgba(236, 72, 153, 0.4), 0 0 40px rgba(99, 102, 241, 0.3)",
                ],
              }}
              transition={{
                y: {
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.8,
                },
                rotate: {
                  duration: 15,
                  repeat: Infinity,
                  ease: "linear",
                  delay: 3.75,
                },
                scale: {
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.8,
                },
                boxShadow: {
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.8,
                },
              }}
              whileHover={{ scale: 1.4, z: 50, y: -22 }}
            >
              <span>🍃</span>
              <SkillLabel
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.8 }}
              >
                MongoDB
              </SkillLabel>
            </SkillIcon>

            <SkillIcon
              className="skill-4"
              animate={{
                y: [0, -10, 0],
                rotate: [0, 360],
                scale: [1, 1.1, 1],
                boxShadow: [
                  "0 0 20px rgba(99, 102, 241, 0.4), 0 0 40px rgba(139, 92, 246, 0.3)",
                  "0 0 35px rgba(99, 102, 241, 0.7), 0 0 70px rgba(139, 92, 246, 0.6)",
                  "0 0 20px rgba(99, 102, 241, 0.4), 0 0 40px rgba(139, 92, 246, 0.3)",
                ],
              }}
              transition={{
                y: {
                  duration: 2.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1.2,
                },
                rotate: {
                  duration: 15,
                  repeat: Infinity,
                  ease: "linear",
                  delay: 5.625,
                },
                scale: {
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1.2,
                },
                boxShadow: {
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1.2,
                },
              }}
              whileHover={{ scale: 1.4, z: 50, y: -15 }}
            >
              <span>🎨</span>
              <SkillLabel
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1.2 }}
              >
                Design
              </SkillLabel>
            </SkillIcon>

            <SkillIcon
              className="skill-5"
              animate={{
                y: [0, -14, 0],
                rotate: [0, 360],
                scale: [1, 1.14, 1],
                boxShadow: [
                  "0 0 20px rgba(34, 197, 94, 0.4), 0 0 40px rgba(59, 130, 246, 0.3)",
                  "0 0 35px rgba(34, 197, 94, 0.7), 0 0 70px rgba(59, 130, 246, 0.6)",
                  "0 0 20px rgba(34, 197, 94, 0.4), 0 0 40px rgba(59, 130, 246, 0.3)",
                ],
              }}
              transition={{
                y: {
                  duration: 3.3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1.6,
                },
                rotate: {
                  duration: 15,
                  repeat: Infinity,
                  ease: "linear",
                  delay: 7.5,
                },
                scale: {
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1.6,
                },
                boxShadow: {
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1.6,
                },
              }}
              whileHover={{ scale: 1.4, z: 50, y: -19 }}
            >
              <span>⚡</span>
              <SkillLabel
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1.6 }}
              >
                Express
              </SkillLabel>
            </SkillIcon>

            <SkillIcon
              className="skill-6"
              animate={{
                y: [0, -16, 0],
                rotate: [0, 360],
                scale: [1, 1.16, 1],
                boxShadow: [
                  "0 0 20px rgba(59, 130, 246, 0.4), 0 0 40px rgba(168, 85, 247, 0.3)",
                  "0 0 35px rgba(59, 130, 246, 0.7), 0 0 70px rgba(168, 85, 247, 0.6)",
                  "0 0 20px rgba(59, 130, 246, 0.4), 0 0 40px rgba(168, 85, 247, 0.3)",
                ],
              }}
              transition={{
                y: {
                  duration: 3.1,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 2,
                },
                rotate: {
                  duration: 15,
                  repeat: Infinity,
                  ease: "linear",
                  delay: 9.375,
                },
                scale: {
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 2,
                },
                boxShadow: {
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 2,
                },
              }}
              whileHover={{ scale: 1.4, z: 50, y: -21 }}
            >
              <span>💎</span>
              <SkillLabel
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 2 }}
              >
                TypeScript
              </SkillLabel>
            </SkillIcon>

            <SkillIcon
              className="skill-7"
              animate={{
                y: [0, -13, 0],
                rotate: [0, 360],
                scale: [1, 1.13, 1],
                boxShadow: [
                  "0 0 20px rgba(168, 85, 247, 0.4), 0 0 40px rgba(236, 72, 153, 0.3)",
                  "0 0 35px rgba(168, 85, 247, 0.7), 0 0 70px rgba(236, 72, 153, 0.6)",
                  "0 0 20px rgba(168, 85, 247, 0.4), 0 0 40px rgba(236, 72, 153, 0.3)",
                ],
              }}
              transition={{
                y: {
                  duration: 2.9,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 2.4,
                },
                rotate: {
                  duration: 15,
                  repeat: Infinity,
                  ease: "linear",
                  delay: 11.25,
                },
                scale: {
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 2.4,
                },
                boxShadow: {
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 2.4,
                },
              }}
              whileHover={{ scale: 1.4, z: 50, y: -18 }}
            >
              <span>🔥</span>
              <SkillLabel
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 2.4 }}
              >
                Firebase
              </SkillLabel>
            </SkillIcon>

            <SkillIcon
              className="skill-8"
              animate={{
                y: [0, -17, 0],
                rotate: [0, 360],
                scale: [1, 1.17, 1],
                boxShadow: [
                  "0 0 20px rgba(236, 72, 153, 0.4), 0 0 40px rgba(34, 197, 94, 0.3)",
                  "0 0 35px rgba(236, 72, 153, 0.7), 0 0 70px rgba(34, 197, 94, 0.6)",
                  "0 0 20px rgba(236, 72, 153, 0.4), 0 0 40px rgba(34, 197, 94, 0.3)",
                ],
              }}
              transition={{
                y: {
                  duration: 3.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 2.8,
                },
                rotate: {
                  duration: 15,
                  repeat: Infinity,
                  ease: "linear",
                  delay: 13.125,
                },
                scale: {
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 2.8,
                },
                boxShadow: {
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 2.8,
                },
              }}
              whileHover={{ scale: 1.4, z: 50, y: -23 }}
            >
              <span>🚀</span>
              <SkillLabel
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 2.8 }}
              >
                Vite
              </SkillLabel>
            </SkillIcon>
          </motion.div>
        </VisualContent>
      </HeroContent>

      {/* Background Elements */}
      <BackgroundElements>
        {/* Floating Balls */}
        <FloatingBall
          style={{
            width: "120px",
            height: "120px",
            top: "10%",
            left: "5%",
          }}
          animate={{
            y: [0, -30, 0, -20, 0],
            x: [0, 15, 0, -10, 0],
            scale: [1, 1.2, 0.8, 1.1, 1],
            rotate: [0, 180, 360, 540, 720],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <FloatingBall
          style={{
            width: "80px",
            height: "80px",
            top: "20%",
            right: "10%",
          }}
          animate={{
            y: [0, 25, 0, 15, 0],
            x: [0, -20, 0, 10, 0],
            scale: [1, 0.9, 1.3, 0.8, 1],
            rotate: [0, -120, -240, -360, -480],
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
            bottom: "30%",
            left: "8%",
          }}
          animate={{
            y: [0, -20, 0, 10, 0],
            x: [0, 12, 0, -8, 0],
            scale: [1, 1.4, 0.7, 1.2, 1],
            rotate: [0, 90, 180, 270, 360],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <FloatingBall
          style={{
            width: "100px",
            height: "100px",
            bottom: "15%",
            right: "5%",
          }}
          animate={{
            y: [0, 30, 0, -15, 0],
            x: [0, -15, 0, 20, 0],
            scale: [1, 1.5, 0.6, 1.3, 1],
            rotate: [0, -200, -400, -600, -800],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <FloatingBall
          style={{
            width: "70px",
            height: "70px",
            top: "60%",
            left: "15%",
          }}
          animate={{
            y: [0, -25, 0, 20, 0],
            x: [0, 18, 0, -12, 0],
            scale: [1, 1.1, 0.9, 1.2, 1],
            rotate: [0, 150, 300, 450, 600],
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
            top: "15%",
            left: "20%",
            transform: "rotate(45deg)",
          }}
          animate={{
            y: [0, -40, 0, -25, 0],
            x: [0, 20, 0, -15, 0],
            rotate: [45, 225, 405, 585, 765],
            opacity: [0.2, 0.4, 0.1, 0.3, 0.2],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <GlowingSpear
          style={{
            top: "35%",
            right: "25%",
            transform: "rotate(-30deg)",
          }}
          animate={{
            y: [0, 30, 0, 20, 0],
            x: [0, -25, 0, 15, 0],
            rotate: [-30, 150, 330, 510, 690],
            opacity: [0.2, 0.5, 0.1, 0.4, 0.2],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <GlowingSpear
          style={{
            bottom: "25%",
            left: "30%",
            transform: "rotate(60deg)",
          }}
          animate={{
            y: [0, -35, 0, -20, 0],
            x: [0, 15, 0, -20, 0],
            rotate: [60, 240, 420, 600, 780],
            opacity: [0.2, 0.3, 0.1, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <GlowingSpear
          style={{
            bottom: "40%",
            right: "15%",
            transform: "rotate(-45deg)",
          }}
          animate={{
            y: [0, 25, 0, 15, 0],
            x: [0, -18, 0, 22, 0],
            rotate: [-45, 135, 315, 495, 675],
            opacity: [0.2, 0.4, 0.1, 0.3, 0.2],
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <GlowingSpear
          style={{
            top: "70%",
            left: "5%",
            transform: "rotate(15deg)",
          }}
          animate={{
            y: [0, -30, 0, -18, 0],
            x: [0, 25, 0, -12, 0],
            rotate: [15, 195, 375, 555, 735],
            opacity: [0.2, 0.3, 0.1, 0.4, 0.2],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <GlowingSpear
          style={{
            top: "45%",
            right: "5%",
            transform: "rotate(-60deg)",
          }}
          animate={{
            y: [0, 20, 0, 12, 0],
            x: [0, -30, 0, 18, 0],
            rotate: [-60, 120, 300, 480, 660],
            opacity: [0.2, 0.4, 0.1, 0.3, 0.2],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </BackgroundElements>

      <ScrollIndicator
        onClick={scrollToAbout}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <ScrollText>Scroll Down</ScrollText>
        <ScrollArrow
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          ↓
        </ScrollArrow>
      </ScrollIndicator>
    </HeroSection>
  );
}

export default Hero;
