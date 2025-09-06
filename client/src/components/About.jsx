import React, { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import styled from "styled-components";
import { publicAPI } from "../services/api";

const AboutSection = styled.section`
  padding: 5rem 0;
  position: relative;
  background: linear-gradient(
    135deg,
    rgba(99, 102, 241, 0.05),
    rgba(139, 92, 246, 0.05)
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
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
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

const AboutContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const TextContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const AboutText = styled(motion.p)`
  font-size: 1.1rem;
  line-height: 1.8;
  color: #a1a1aa;
  margin-bottom: 1rem;
`;

const HighlightText = styled.span`
  color: #6366f1;
  font-weight: 600;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
  margin-top: 2rem;

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const StatCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 1.5rem;
  text-align: center;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    border-color: #6366f1;
  }
`;

const StatNumber = styled.div`
  font-size: 2.5rem;
  font-weight: 800;
  color: #6366f1;
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.div`
  font-size: 0.9rem;
  color: #a1a1aa;
  font-weight: 500;
`;

const VisualContent = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 400px;
`;

const ProfileCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 24px;
  padding: 2rem;
  width: 100%;
  max-width: 400px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
`;

const ProfileImage = styled.div`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  margin: 0 auto 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  color: #ffffff;
  font-weight: 800;
`;

const ProfileName = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  text-align: center;
  margin-bottom: 0.5rem;
  color: #ffffff;
`;

const ProfileTitle = styled.p`
  text-align: center;
  color: #6366f1;
  font-weight: 500;
  margin-bottom: 1.5rem;
`;

const ProfileDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
`;

const DetailItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  color: #a1a1aa;
  font-size: 0.9rem;
`;

const DetailIcon = styled.span`
  color: #6366f1;
  font-size: 1.1rem;
`;

const Languages = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1rem;
  justify-content: center;
`;

const LanguageTag = styled.span`
  background: rgba(99, 102, 241, 0.2);
  color: #6366f1;
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
`;

const FloatingElements = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
`;

const FloatingShape = styled(motion.div)`
  position: absolute;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  border-radius: 50%;
  opacity: 0.1;

  &.shape-1 {
    width: 100px;
    height: 100px;
    top: 10%;
    right: 10%;
  }

  &.shape-2 {
    width: 60px;
    height: 60px;
    bottom: 20%;
    left: 5%;
  }

  &.shape-3 {
    width: 80px;
    height: 80px;
    top: 50%;
    right: 5%;
  }
`;

function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.2 });
  const [aboutData, setAboutData] = useState(null);

  useEffect(() => {
    fetchAboutData();
  }, []);

  const fetchAboutData = async () => {
    try {
      const response = await publicAPI.getAbout();
      setAboutData(response.data.about);
    } catch (error) {
      console.error("Error fetching about data:", error);
    }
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
    hidden: { opacity: 0, scale: 0.8, rotateY: -15 },
    visible: {
      opacity: 1,
      scale: 1,
      rotateY: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  return (
    <AboutSection id="about" ref={ref}>
      <Container>
        <SectionHeader
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <SectionTitle variants={itemVariants}>About Me</SectionTitle>
          <SectionSubtitle variants={itemVariants}>
            {aboutData?.description ||
              "Passionate developer with a love for creating exceptional digital experiences"}
          </SectionSubtitle>
        </SectionHeader>

        <AboutContent>
          <TextContent>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
            >
              <AboutText variants={itemVariants}>
                {aboutData?.bio ||
                  "I'm a passionate developer with a love for creating exceptional digital experiences. My journey began with graphic design and has evolved into full-stack web development."}
              </AboutText>

              <StatsGrid>
                <StatCard
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <StatNumber>
                    {aboutData?.stats?.yearsExperience || 0}+
                  </StatNumber>
                  <StatLabel>Years Experience</StatLabel>
                </StatCard>

                <StatCard
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <StatNumber>
                    {aboutData?.stats?.projectsCompleted || 0}+
                  </StatNumber>
                  <StatLabel>Projects Completed</StatLabel>
                </StatCard>

                <StatCard
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <StatNumber>
                    {aboutData?.stats?.technologies || 0}+
                  </StatNumber>
                  <StatLabel>Technologies</StatLabel>
                </StatCard>

                <StatCard
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <StatNumber>
                    {aboutData?.stats?.clientSatisfaction || "100%"}
                  </StatNumber>
                  <StatLabel>Client Satisfaction</StatLabel>
                </StatCard>
              </StatsGrid>
            </motion.div>
          </TextContent>

          <VisualContent>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              style={{ position: "relative", width: "100%", height: "100%" }}
            >
              <ProfileCard
                variants={cardVariants}
                whileHover={{ scale: 1.02, rotateY: 5 }}
                transition={{ duration: 0.3 }}
              >
                <ProfileImage>
                  {aboutData?.profileImage ? (
                    <img
                      src={aboutData.profileImage}
                      alt={aboutData.name}
                      style={{
                        width: "100%",
                        height: "100%",
                        borderRadius: "50%",
                        objectFit: "cover",
                      }}
                    />
                  ) : (
                    aboutData?.name
                      ?.split(" ")
                      .map((n) => n[0])
                      .join("") || "RK"
                  )}
                </ProfileImage>
                <ProfileName>
                  {aboutData?.name || "Ranjith Kumar G"}
                </ProfileName>
                <ProfileTitle>
                  {aboutData?.title || "UI Design & Developer"}
                </ProfileTitle>

                <ProfileDetails>
                  <DetailItem>
                    <DetailIcon>📧</DetailIcon>
                    <span>{aboutData?.email || "ranjug0319@gmail.com"}</span>
                  </DetailItem>
                  <DetailItem>
                    <DetailIcon>📱</DetailIcon>
                    <span>{aboutData?.phone || "+91 8105195411"}</span>
                  </DetailItem>
                  <DetailItem>
                    <DetailIcon>🌍</DetailIcon>
                    <span>{aboutData?.location || "India"}</span>
                  </DetailItem>
                  <DetailItem>
                    <DetailIcon>💼</DetailIcon>
                    <span>
                      {aboutData?.experience || "9+ Years Experience"}
                    </span>
                  </DetailItem>
                </ProfileDetails>

                <Languages>
                  {aboutData?.languages?.map((language, index) => (
                    <LanguageTag key={index}>{language}</LanguageTag>
                  )) || (
                    <>
                      <LanguageTag>English</LanguageTag>
                      <LanguageTag>Kannada</LanguageTag>
                      <LanguageTag>Telugu</LanguageTag>
                    </>
                  )}
                </Languages>
              </ProfileCard>

              <FloatingElements>
                <FloatingShape
                  className="shape-1"
                  animate={{
                    y: [0, -20, 0],
                    rotate: [0, 180, 360],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <FloatingShape
                  className="shape-2"
                  animate={{
                    y: [0, 15, 0],
                    x: [0, 10, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <FloatingShape
                  className="shape-3"
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, -180, -360],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </FloatingElements>
            </motion.div>
          </VisualContent>
        </AboutContent>
      </Container>
    </AboutSection>
  );
}

export default About;
