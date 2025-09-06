import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import styled from "styled-components";
import { motion } from "framer-motion";
import {
  FiHome,
  FiUser,
  FiFolder,
  FiAward,
  FiCode,
  FiBriefcase,
  FiMessageSquare,
  FiSettings,
  FiMenu,
  FiX,
  FiLogOut,
  FiTool,
} from "react-icons/fi";
import { useAuth } from "../context/AuthContext";

const SidebarContainer = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  height: 100vh;
  width: ${(props) => (props.$isOpen ? "280px" : "80px")};
  background: #1a1a1a;
  border-right: 1px solid #333333;
  z-index: 1000;
  transition: width 0.3s ease;
  overflow: hidden;

  @media (max-width: 768px) {
    transform: ${(props) =>
      props.$isOpen ? "translateX(0)" : "translateX(-100%)"};
    width: 280px;
  }
`;

const SidebarHeader = styled.div`
  padding: 1.5rem;
  border-bottom: 1px solid #333333;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Logo = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  white-space: nowrap;
  opacity: ${(props) => (props.$isOpen ? 1 : 0)};
  transition: opacity 0.3s ease;
`;

const ToggleButton = styled.button`
  background: none;
  border: none;
  color: #a1a1aa;
  font-size: 1.5rem;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 0.5rem;
  transition: all 0.2s ease;

  &:hover {
    color: #6366f1;
    background: rgba(99, 102, 241, 0.1);
  }
`;

const Nav = styled.nav`
  padding: 1rem 0;
  flex: 1;
`;

const NavItem = styled(NavLink)`
  display: flex;
  align-items: center;
  padding: 1rem 1.5rem;
  color: #a1a1aa;
  text-decoration: none;
  transition: all 0.2s ease;
  position: relative;

  &:hover {
    color: #ffffff;
    background: rgba(99, 102, 241, 0.1);
  }

  &.active {
    color: #6366f1;
    background: rgba(99, 102, 241, 0.1);

    &::before {
      content: "";
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      width: 3px;
      background: #6366f1;
    }
  }
`;

const NavIcon = styled.div`
  font-size: 1.25rem;
  margin-right: ${(props) => (props.$isLogout ? "0" : "1rem")};
  min-width: 20px;
`;

const NavText = styled.span`
  font-weight: 500;
  white-space: nowrap;
  opacity: ${(props) => (props.$isOpen ? 1 : 0)};
  transition: opacity 0.3s ease;
`;

const SidebarFooter = styled.div`
  padding: 1.5rem;
  border-top: 1px solid #333333;
  display: flex;
  justify-content: center;
`;

const LogoutButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: ${(props) => (props.$isOpen ? "flex-start" : "center")};
  width: 100%;
  padding: 1rem 1.5rem;
  background: none;
  border: none;
  color: #ef4444;
  cursor: pointer;
  border-radius: 0.5rem;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(239, 68, 68, 0.1);
  }
`;

const LogoutText = styled.span`
  margin-left: ${(props) => (props.$isOpen ? "1rem" : "0")};
  font-weight: 500;
  white-space: nowrap;
  opacity: ${(props) => (props.$isOpen ? 1 : 0)};
  transition: all 0.3s ease;
`;

const Overlay = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 999;

  @media (min-width: 769px) {
    display: none;
  }
`;

const navItems = [
  { path: "/dashboard", icon: FiHome, label: "Dashboard" },
  { path: "/hero", icon: FiUser, label: "Hero" },
  { path: "/projects", icon: FiFolder, label: "Projects" },
  { path: "/skills", icon: FiAward, label: "Skills" },
  { path: "/techstack", icon: FiCode, label: "Tech Stack" },
  { path: "/experience", icon: FiBriefcase, label: "Experience" },
  { path: "/about", icon: FiUser, label: "About" },
  { path: "/contact", icon: FiMessageSquare, label: "Contact" },
  { path: "/contactcms", icon: FiSettings, label: "Contact CMS" },
  { path: "/settings", icon: FiTool, label: "Settings" },
];

const Sidebar = ({ isOpen, onToggle }) => {
  const { logout } = useAuth();
  const location = useLocation();

  const handleLogout = () => {
    logout();
  };

  return (
    <>
      <SidebarContainer
        $isOpen={isOpen}
        initial={false}
        animate={{ width: isOpen ? 280 : 80 }}
        transition={{ duration: 0.3 }}
      >
        <SidebarHeader>
          <Logo $isOpen={isOpen}>Portfolio CMS</Logo>
          <ToggleButton onClick={onToggle}>
            {isOpen ? <FiX /> : <FiMenu />}
          </ToggleButton>
        </SidebarHeader>

        <Nav>
          {navItems.map((item) => (
            <NavItem key={item.path} to={item.path}>
              <NavIcon>
                <item.icon />
              </NavIcon>
              <NavText $isOpen={isOpen}>{item.label}</NavText>
            </NavItem>
          ))}
        </Nav>

        <SidebarFooter>
          <LogoutButton $isOpen={isOpen} onClick={handleLogout}>
            <NavIcon $isLogout={!isOpen}>
              <FiLogOut />
            </NavIcon>
          </LogoutButton>
        </SidebarFooter>
      </SidebarContainer>

      {isOpen && (
        <Overlay
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onToggle}
        />
      )}
    </>
  );
};

export default Sidebar;
