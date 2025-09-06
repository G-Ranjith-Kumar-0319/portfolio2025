import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import {
  FiFolder,
  FiAward,
  FiBriefcase,
  FiUser,
  FiMessageSquare,
  FiEye,
  FiStar,
  FiTrendingUp,
  FiUsers,
  FiMail,
} from "react-icons/fi";
import {
  contactAPI,
  projectsAPI,
  skillsAPI,
  experienceAPI,
} from "../services/api";
import toast from "react-hot-toast";

const DashboardContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const PageHeader = styled.div`
  margin-bottom: 2rem;
`;

const PageTitle = styled.h1`
  font-size: 2.5rem;
  font-weight: 800;
  color: #ffffff;
  margin-bottom: 0.5rem;
`;

const PageSubtitle = styled.p`
  color: #a1a1aa;
  font-size: 1.1rem;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const StatCard = styled(motion.div)`
  background: rgba(26, 26, 26, 0.8);
  backdrop-filter: blur(20px);
  border: 1px solid #333333;
  border-radius: 1rem;
  padding: 1.5rem;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    border-color: #6366f1;
    box-shadow: 0 10px 30px rgba(99, 102, 241, 0.2);
  }
`;

const StatHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
`;

const StatIcon = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 0.75rem;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  font-size: 1.5rem;
`;

const StatValue = styled.div`
  font-size: 2rem;
  font-weight: 800;
  color: #ffffff;
  margin-bottom: 0.25rem;
`;

const StatLabel = styled.div`
  color: #a1a1aa;
  font-size: 0.9rem;
  font-weight: 500;
`;

const StatChange = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.8rem;
  font-weight: 600;
  color: ${(props) => (props.$positive ? "#10b981" : "#ef4444")};
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const RecentSection = styled.div`
  background: rgba(26, 26, 26, 0.8);
  backdrop-filter: blur(20px);
  border: 1px solid #333333;
  border-radius: 1rem;
  padding: 1.5rem;
`;

const SectionTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const RecentItem = styled(motion.div)`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 0.75rem;
  margin-bottom: 0.75rem;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    transform: translateX(5px);
  }

  &:last-child {
    margin-bottom: 0;
  }
`;

const RecentIcon = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 0.5rem;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  font-size: 1.25rem;
`;

const RecentContent = styled.div`
  flex: 1;
`;

const RecentTitle = styled.div`
  font-weight: 600;
  color: #ffffff;
  margin-bottom: 0.25rem;
`;

const RecentSubtitle = styled.div`
  font-size: 0.8rem;
  color: #a1a1aa;
`;

const RecentTime = styled.div`
  font-size: 0.8rem;
  color: #6b7280;
`;

const QuickActions = styled.div`
  background: rgba(26, 26, 26, 0.8);
  backdrop-filter: blur(20px);
  border: 1px solid #333333;
  border-radius: 1rem;
  padding: 1.5rem;
`;

const ActionButton = styled(motion.button)`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid #333333;
  border-radius: 0.75rem;
  color: #ffffff;
  text-align: left;
  cursor: pointer;
  transition: all 0.2s ease;
  margin-bottom: 0.75rem;

  &:hover {
    background: rgba(99, 102, 241, 0.1);
    border-color: #6366f1;
    transform: translateY(-2px);
  }

  &:last-child {
    margin-bottom: 0;
  }
`;

const ActionIcon = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 0.5rem;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  font-size: 1.25rem;
`;

const ActionContent = styled.div`
  flex: 1;
`;

const ActionTitle = styled.div`
  font-weight: 600;
  margin-bottom: 0.25rem;
`;

const ActionDescription = styled.div`
  font-size: 0.8rem;
  color: #a1a1aa;
`;

const LoadingSpinner = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;

  .spinner {
    width: 40px;
    height: 40px;
    border: 3px solid #333333;
    border-top: 3px solid #6366f1;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }

  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }
`;

const Dashboard = () => {
  const [stats, setStats] = useState({
    projects: 0,
    skills: 0,
    experience: 0,
    contacts: 0,
    newContacts: 0,
    featuredProjects: 0,
  });
  const [recentContacts, setRecentContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      const [
        projectsRes,
        skillsRes,
        experienceRes,
        contactsRes,
        contactStatsRes,
      ] = await Promise.all([
        projectsAPI.getAll({ limit: 1000 }),
        skillsAPI.getAll(),
        experienceAPI.getAll(),
        contactAPI.getAll({ limit: 5 }),
        contactAPI.getStats(),
      ]);

      setStats({
        projects: projectsRes.data.projects.length,
        skills: skillsRes.data.skills.length,
        experience: experienceRes.data.experience.length,
        contacts: contactStatsRes.data.total,
        newContacts: contactStatsRes.data.today,
        featuredProjects: projectsRes.data.projects.filter((p) => p.featured)
          .length,
      });

      setRecentContacts(contactsRes.data.contacts);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
      toast.error("Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  };

  const quickActions = [
    {
      icon: FiFolder,
      title: "Manage Projects",
      description: "Add, edit, or delete projects",
      path: "/projects",
      status: "available",
    },
    {
      icon: FiAward,
      title: "Manage Skills",
      description: "Update your skills and technologies",
      path: "/skills",
      status: "available",
    },
    {
      icon: FiBriefcase,
      title: "Manage Experience",
      description: "Edit work experience details",
      path: "/experience",
      status: "available",
    },
    {
      icon: FiUser,
      title: "Update About",
      description: "Modify personal information",
      path: "/about",
      status: "available",
    },
    {
      icon: FiMessageSquare,
      title: "View Messages",
      description: "Check contact form submissions",
      path: "/contact",
      status: "available",
    },
  ];

  if (loading) {
    return (
      <DashboardContainer>
        <LoadingSpinner>
          <div className="spinner" />
        </LoadingSpinner>
      </DashboardContainer>
    );
  }

  return (
    <DashboardContainer>
      <PageHeader>
        <PageTitle>Dashboard</PageTitle>
        <PageSubtitle>
          Welcome back! Here's what's happening with your portfolio.
        </PageSubtitle>
      </PageHeader>

      <StatsGrid>
        <StatCard
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <StatHeader>
            <StatIcon>
              <FiFolder />
            </StatIcon>
            <StatChange $positive>
              <FiTrendingUp />
              +12%
            </StatChange>
          </StatHeader>
          <StatValue>{stats.projects}</StatValue>
          <StatLabel>Total Projects</StatLabel>
        </StatCard>

        <StatCard
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <StatHeader>
            <StatIcon>
              <FiStar />
            </StatIcon>
            <StatChange $positive>
              <FiTrendingUp />
              +5%
            </StatChange>
          </StatHeader>
          <StatValue>{stats.featuredProjects}</StatValue>
          <StatLabel>Featured Projects</StatLabel>
        </StatCard>

        <StatCard
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <StatHeader>
            <StatIcon>
              <FiMessageSquare />
            </StatIcon>
            <StatChange $positive>
              <FiTrendingUp />
              +8%
            </StatChange>
          </StatHeader>
          <StatValue>{stats.contacts}</StatValue>
          <StatLabel>Total Messages</StatLabel>
        </StatCard>

        <StatCard
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <StatHeader>
            <StatIcon>
              <FiMail />
            </StatIcon>
            <StatChange $positive>
              <FiTrendingUp />
              +3
            </StatChange>
          </StatHeader>
          <StatValue>{stats.newContacts}</StatValue>
          <StatLabel>New Today</StatLabel>
        </StatCard>
      </StatsGrid>

      <ContentGrid>
        <RecentSection>
          <SectionTitle>
            <FiMessageSquare />
            Recent Messages
          </SectionTitle>
          {recentContacts.length > 0 ? (
            recentContacts.map((contact, index) => (
              <RecentItem
                key={contact._id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <RecentIcon>
                  <FiMail />
                </RecentIcon>
                <RecentContent>
                  <RecentTitle>{contact.subject}</RecentTitle>
                  <RecentSubtitle>
                    From: {contact.name} ({contact.email})
                  </RecentSubtitle>
                </RecentContent>
                <RecentTime>
                  {new Date(contact.createdAt).toLocaleDateString()}
                </RecentTime>
              </RecentItem>
            ))
          ) : (
            <div
              style={{ color: "#a1a1aa", textAlign: "center", padding: "2rem" }}
            >
              No recent messages
            </div>
          )}
        </RecentSection>

        <QuickActions>
          <SectionTitle>Quick Actions</SectionTitle>
          {quickActions.map((action, index) => (
            <ActionButton
              key={action.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => (window.location.href = action.path)}
            >
              <ActionIcon>
                <action.icon />
              </ActionIcon>
              <ActionContent>
                <ActionTitle>{action.title}</ActionTitle>
                <ActionDescription>{action.description}</ActionDescription>
              </ActionContent>
            </ActionButton>
          ))}
        </QuickActions>
      </ContentGrid>
    </DashboardContainer>
  );
};

export default Dashboard;
