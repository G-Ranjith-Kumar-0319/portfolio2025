import React, { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import styled from "styled-components";
import { publicAPI } from "../services/api";

const ExperienceSection = styled.section`
  padding: 5rem 0;
  position: relative;
  background: linear-gradient(
    135deg,
    rgba(236, 72, 153, 0.05),
    rgba(99, 102, 241, 0.05)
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
  background: linear-gradient(135deg, #ec4899, #6366f1);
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

const Timeline = styled.div`
  position: relative;
  max-width: 800px;
  margin: 0 auto;

  &::before {
    content: "";
    position: absolute;
    left: 50%;
    top: 0;
    bottom: 0;
    width: 2px;
    background: linear-gradient(180deg, #ec4899, #6366f1);
    transform: translateX(-50%);

    @media (max-width: 768px) {
      left: 20px;
    }
  }
`;

const TimelineItem = styled(motion.div)`
  position: relative;
  margin-bottom: 3rem;
  display: flex;
  align-items: center;

  &:nth-child(odd) {
    flex-direction: row;

    @media (max-width: 768px) {
      flex-direction: column;
      align-items: flex-start;
    }
  }

  &:nth-child(even) {
    flex-direction: row-reverse;

    @media (max-width: 768px) {
      flex-direction: column;
      align-items: flex-start;
    }
  }
`;

const TimelineContent = styled.div`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 2rem;
  width: 45%;
  position: relative;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    border-color: #ec4899;
    box-shadow: 0 25px 50px rgba(236, 72, 153, 0.2);
  }

  @media (max-width: 768px) {
    width: calc(100% - 60px);
    margin-left: 60px;
  }

  &::before {
    content: "";
    position: absolute;
    top: 50%;
    width: 0;
    height: 0;
    border: 15px solid transparent;

    @media (max-width: 768px) {
      left: -30px;
      top: 20px;
      border-right-color: rgba(255, 255, 255, 0.1);
      border-left: none;
    }
  }

  &:nth-child(odd) &::before {
    right: -30px;
    border-left-color: rgba(255, 255, 255, 0.1);
    border-right: none;
  }

  &:nth-child(even) &::before {
    left: -30px;
    border-right-color: rgba(255, 255, 255, 0.1);
    border-left: none;
  }
`;

const TimelineDot = styled.div`
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 20px;
  height: 20px;
  background: linear-gradient(135deg, #ec4899, #6366f1);
  border-radius: 50%;
  border: 4px solid #0a0a0a;
  z-index: 10;

  @media (max-width: 768px) {
    left: 20px;
    transform: translateY(-50%);
  }
`;

const CompanyName = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 0.5rem;
`;

const Position = styled.h4`
  font-size: 1.2rem;
  font-weight: 600;
  color: #ec4899;
  margin-bottom: 0.5rem;
`;

const Duration = styled.span`
  font-size: 0.9rem;
  color: #a1a1aa;
  font-weight: 500;
  margin-bottom: 1rem;
  display: block;
`;

const Description = styled.p`
  font-size: 1rem;
  line-height: 1.6;
  color: #a1a1aa;
  margin-bottom: 1rem;
`;

const Responsibilities = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const Responsibility = styled.li`
  font-size: 0.9rem;
  color: #a1a1aa;
  margin-bottom: 0.5rem;
  padding-left: 1.5rem;
  position: relative;

  &::before {
    content: "▶";
    position: absolute;
    left: 0;
    color: #ec4899;
    font-size: 0.8rem;
  }
`;

const TechStack = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1rem;
`;

const TechTag = styled.span`
  background: rgba(236, 72, 153, 0.2);
  color: #ec4899;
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
  overflow: hidden;
`;

const FloatingShape = styled(motion.div)`
  position: absolute;
  background: linear-gradient(135deg, #ec4899, #6366f1);
  border-radius: 50%;
  opacity: 0.1;

  &.shape-1 {
    width: 100px;
    height: 100px;
    top: 10%;
    right: 5%;
  }

  &.shape-2 {
    width: 80px;
    height: 80px;
    bottom: 20%;
    left: 10%;
  }

  &.shape-3 {
    width: 60px;
    height: 60px;
    top: 50%;
    right: 15%;
  }
`;

// Default fallback data
const defaultExperienceData = [
  {
    company: "Trika Technologies India PVT LTD",
    position: "Web Developer",
    duration: "October 2020 - Present",
    description:
      "Leading development of e-commerce applications using React, Node.js, and MongoDB. Working on Workarea projects and creating responsive web applications.",
    responsibilities: [
      "Using React, Node, NPM, Mongo DB, and VTex creating Ecommerce Website applications",
      "Worked on Workarea Projects",
      "Worked on Javascript based Projects",
      "Developed Responsive Web Applications using HAML, HTML, CSS, SCSS, JAVASCRIPT, REACT, REDUX, MONGODB, NODE JS, EXPRESS JS, and GIT",
    ],
    technologies: [
      "React",
      "Node.js",
      "MongoDB",
      "VTex",
      "Redux",
      "Express.js",
    ],
  },
  {
    company: "Adventum Solutions",
    position: "Web Developer",
    duration: "January 2020 - Present",
    description:
      "Creating websites and applications using modern web technologies. Focus on Angular and React development with Google optimization.",
    responsibilities: [
      "Create websites using HTML, CSS3, Javascript, Jquery, Bootstrap4",
      "Create Angular and React apps",
      "Website Google Optimization",
      "Creating Dashboard apps",
      "Created Landing pages for sales",
    ],
    technologies: [
      "HTML",
      "CSS3",
      "JavaScript",
      "jQuery",
      "Bootstrap",
      "Angular",
      "React",
    ],
  },
  {
    company: "Alchmi Growth Services",
    position: "UI Developer",
    duration: "October 2017 - 2019",
    description:
      "Specialized in UI development and graphic design. Created WordPress and Magento2 websites with focus on user experience.",
    responsibilities: [
      "Create websites using Photoshop and convert to HTML Websites",
      "Create Word Press websites",
      "Create the Magento2 website (Only UI Development)",
      "Works as a Graphic Designer also",
      "Created Landing pages for the sales",
    ],
    technologies: [
      "Photoshop",
      "WordPress",
      "Magento2",
      "HTML",
      "CSS",
      "JavaScript",
    ],
  },
  {
    company: "Prowide Solutions",
    position: "UI UX Designer",
    duration: "January 2016 - 2017",
    description:
      "Focused on UI/UX design and frontend development. Created banners, logos, and email templates with modern web technologies.",
    responsibilities: [
      "Creating websites using Photoshop",
      "Banners and Ads in web sites",
      "Creating Logos and Email Templates",
      "Converting Photoshop to HTML5",
      "Coding in JavaScript, Jquery, CSS, and Bootstrap 4",
    ],
    technologies: [
      "Photoshop",
      "HTML5",
      "JavaScript",
      "jQuery",
      "CSS",
      "Bootstrap",
    ],
  },
  {
    company: "Maghna InfoTech (Societegenaral)",
    position: "Graphic and Web Designer",
    duration: "August 2015 - 2016",
    description:
      "Worked on graphic design and web development projects. Created various marketing materials and web assets.",
    responsibilities: [
      "Creating websites using Photoshop",
      "Banners and Ads in web sites",
      "Creating Logos and Email Templates",
    ],
    technologies: ["Photoshop", "HTML", "CSS", "JavaScript"],
  },
  {
    company: "Hibu India PVT LTD",
    position: "Graphic and Web Designer",
    duration: "February 2014 - 2015",
    description:
      "Started professional career in web design and development. Created websites using Photoshop and SML platform.",
    responsibilities: [
      "Creating websites using Photoshop and the SML (Site Maker Link)",
    ],
    technologies: ["Photoshop", "SML", "HTML", "CSS"],
  },
  {
    company: "Websol Hosting",
    position: "Graphic and Web Designer",
    duration: "September 2012 - 2014",
    description:
      "Foundation years in web design and development. Learned core principles of web design and client interaction.",
    responsibilities: [
      "Take a Design Brief and create website concepts for clients on a project by project basis",
      "PSD to HTML5 Conversion",
      "Responsive web Designing",
      "Work alongside clients and help make their websites user friendly",
      "Create CSS and HTML Standards compliant websites from the Concept Design",
      "Design logos, brochures, standees, Posters, business cards, etc. to client's specifications",
    ],
    technologies: [
      "Photoshop",
      "HTML5",
      "CSS3",
      "JavaScript",
      "Responsive Design",
    ],
  },
];

function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.2 });
  const [experienceData, setExperienceData] = useState(defaultExperienceData);

  useEffect(() => {
    fetchExperienceData();
  }, []);

  const fetchExperienceData = async () => {
    try {
      const response = await publicAPI.getExperience();
      const experiences = response.data.experience || [];

      // Transform database data to match component structure
      const transformedExperiences = experiences.map((exp) => ({
        company: exp.company,
        position: exp.position,
        duration: formatDuration(exp.startDate, exp.endDate),
        description: exp.description,
        responsibilities: exp.achievements || [],
        technologies: exp.technologies || [],
      }));

      setExperienceData(transformedExperiences);
    } catch (error) {
      console.error("Error fetching experience data:", error);
      setExperienceData(defaultExperienceData);
    }
  };

  const formatDuration = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = endDate ? new Date(endDate) : new Date();
    const startStr = start.toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    });
    const endStr = endDate
      ? end.toLocaleDateString("en-US", { month: "long", year: "numeric" })
      : "Present";
    return `${startStr} - ${endStr}`;
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  return (
    <ExperienceSection id="experience" ref={ref}>
      <Container>
        <SectionHeader
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <SectionTitle variants={itemVariants}>Work Experience</SectionTitle>
          <SectionSubtitle variants={itemVariants}>
            9+ years of professional experience in web development and design
          </SectionSubtitle>
        </SectionHeader>

        <Timeline>
          {experienceData.map((experience, index) => (
            <TimelineItem
              key={index}
              variants={itemVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              transition={{ delay: index * 0.2 }}
            >
              <TimelineDot />
              <TimelineContent>
                <CompanyName>{experience.company}</CompanyName>
                <Position>{experience.position}</Position>
                <Duration>{experience.duration}</Duration>
                <Description>{experience.description}</Description>

                <Responsibilities>
                  {experience.responsibilities.map((responsibility, idx) => (
                    <Responsibility key={idx}>{responsibility}</Responsibility>
                  ))}
                </Responsibilities>

                <TechStack>
                  {experience.technologies.map((tech, idx) => (
                    <TechTag key={idx}>{tech}</TechTag>
                  ))}
                </TechStack>
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>

        <FloatingElements>
          <FloatingShape
            className="shape-1"
            animate={{
              y: [0, -25, 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <FloatingShape
            className="shape-2"
            animate={{
              y: [0, 20, 0],
              x: [0, -10, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <FloatingShape
            className="shape-3"
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, -90, -180],
            }}
            transition={{
              duration: 9,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </FloatingElements>
      </Container>
    </ExperienceSection>
  );
}

export default Experience;
