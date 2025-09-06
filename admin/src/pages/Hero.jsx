import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import { FiUser, FiSave, FiEdit, FiEye } from "react-icons/fi";
import { heroAPI } from "../services/api";
import toast from "react-hot-toast";

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

const Header = styled.div`
  margin-bottom: 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: 800;
  color: #ffffff;
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const Description = styled.p`
  color: #a1a1aa;
  font-size: 1.1rem;
`;

const FormContainer = styled(motion.div)`
  background: rgba(26, 26, 26, 0.8);
  backdrop-filter: blur(20px);
  border: 1px solid #333333;
  border-radius: 1rem;
  padding: 2rem;
  margin-bottom: 2rem;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
`;

const Label = styled.label`
  color: #ffffff;
  font-weight: 600;
  font-size: 0.9rem;
`;

const Input = styled.input`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid #333333;
  border-radius: 0.5rem;
  padding: 0.75rem;
  color: #ffffff;
  font-size: 1rem;
  transition: all 0.2s ease;

  &:focus {
    outline: none;
    border-color: #6366f1;
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
  }

  &::placeholder {
    color: #6b7280;
  }
`;

const TextArea = styled.textarea`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid #333333;
  border-radius: 0.5rem;
  padding: 0.75rem;
  color: #ffffff;
  font-size: 1rem;
  transition: all 0.2s ease;
  min-height: 100px;
  resize: vertical;

  &:focus {
    outline: none;
    border-color: #6366f1;
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
  }

  &::placeholder {
    color: #6b7280;
  }
`;

const Button = styled.button`
  background: ${(props) =>
    props.variant === "primary" ? "#6366f1" : "transparent"};
  border: 1px solid
    ${(props) => (props.variant === "primary" ? "#6366f1" : "#333333")};
  color: #ffffff;
  padding: 0.75rem 1.5rem;
  border-radius: 0.5rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &:hover {
    background: ${(props) =>
      props.variant === "primary" ? "#5b5bd6" : "rgba(255, 255, 255, 0.05)"};
    transform: translateY(-2px);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
`;

const SaveButton = styled(Button)`
  background: #10b981;
  border-color: #10b981;
  width: 100%;

  &:hover {
    background: #059669;
  }
`;

const PreviewToggleButton = styled(Button)`
  background: #8b5cf6;
  border-color: #8b5cf6;
  margin-right: 1rem;

  &:hover {
    background: #7c3aed;
  }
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

const PreviewSection = styled.div`
  background: rgba(26, 26, 26, 0.8);
  backdrop-filter: blur(20px);
  border: 1px solid #333333;
  border-radius: 1rem;
  padding: 2rem;
  margin-top: 2rem;
`;

const PreviewTitle = styled.h3`
  color: #ffffff;
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
`;

const PreviewContent = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border-radius: 0.5rem;
  padding: 1.5rem;
  border: 1px solid #333333;
`;

const PreviewGreeting = styled.div`
  color: #6366f1;
  font-size: 1.1rem;
  font-weight: 500;
  margin-bottom: 0.5rem;
`;

const PreviewName = styled.h1`
  color: #ffffff;
  font-size: 2.5rem;
  font-weight: 800;
  margin-bottom: 0.5rem;
`;

const PreviewTitleText = styled.h2`
  color: #6366f1;
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 1rem;
`;

const PreviewDescription = styled.p`
  color: #a1a1aa;
  font-size: 1.1rem;
  line-height: 1.6;
  margin-bottom: 1.5rem;
`;

const PreviewButtons = styled.div`
  display: flex;
  gap: 1rem;
`;

const PreviewButton = styled.div`
  padding: 0.75rem 1.5rem;
  border-radius: 25px;
  font-weight: 600;
  font-size: 0.9rem;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;

  &.primary {
    background: linear-gradient(135deg, #6366f1, #8b5cf6);
    color: #ffffff;
  }

  &.secondary {
    background: transparent;
    color: #ffffff;
    border: 2px solid #6366f1;
  }
`;

const Hero = () => {
  const [heroData, setHeroData] = useState({
    greeting: "",
    name: "",
    title: "",
    description: "",
    primaryButtonText: "",
    secondaryButtonText: "",
    profileImage: "",
    backgroundImage: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    fetchHeroData();
  }, []);

  const fetchHeroData = async () => {
    try {
      setLoading(true);
      const response = await heroAPI.get();
      if (response.data.hero) {
        setHeroData(response.data.hero);
      }
    } catch (error) {
      console.error("Error fetching hero data:", error);
      toast.error("Failed to load hero data");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setHeroData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      await heroAPI.updateCurrent(heroData);
      toast.success("Hero data updated successfully!");
    } catch (error) {
      console.error("Error saving hero data:", error);
      toast.error("Failed to save hero data");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Container>
        <LoadingSpinner>
          <div className="spinner" />
        </LoadingSpinner>
      </Container>
    );
  }

  return (
    <Container>
      <Header>
        <div>
          <Title>
            <FiUser />
            Hero Section Management
          </Title>
          <Description>
            Manage your personal information and greeting
          </Description>
        </div>
      </Header>

      <FormContainer
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <form onSubmit={handleSubmit}>
          <FormGroup>
            <Label>Greeting *</Label>
            <Input
              type="text"
              name="greeting"
              value={heroData.greeting}
              onChange={handleInputChange}
              placeholder="e.g., 👋 Hello, I'm"
              required
            />
          </FormGroup>

          <FormGroup>
            <Label>Name *</Label>
            <Input
              type="text"
              name="name"
              value={heroData.name}
              onChange={handleInputChange}
              placeholder="e.g., G RANJITH KUMAR"
              required
            />
          </FormGroup>

          <FormGroup>
            <Label>Title *</Label>
            <Input
              type="text"
              name="title"
              value={heroData.title}
              onChange={handleInputChange}
              placeholder="e.g., UI Design & Developer"
              required
            />
          </FormGroup>

          <FormGroup>
            <Label>Description *</Label>
            <TextArea
              name="description"
              value={heroData.description}
              onChange={handleInputChange}
              placeholder="Write a compelling description about yourself..."
              required
            />
          </FormGroup>

          <FormGroup>
            <Label>Primary Button Text</Label>
            <Input
              type="text"
              name="primaryButtonText"
              value={heroData.primaryButtonText}
              onChange={handleInputChange}
              placeholder="e.g., View My Work"
            />
          </FormGroup>

          <FormGroup>
            <Label>Secondary Button Text</Label>
            <Input
              type="text"
              name="secondaryButtonText"
              value={heroData.secondaryButtonText}
              onChange={handleInputChange}
              placeholder="e.g., Get In Touch"
            />
          </FormGroup>

          <FormGroup>
            <Label>Profile Image URL *</Label>
            <Input
              type="url"
              name="profileImage"
              value={heroData.profileImage}
              onChange={handleInputChange}
              placeholder="https://example.com/profile.jpg"
              required
            />
          </FormGroup>

          <FormGroup>
            <Label>Background Image URL</Label>
            <Input
              type="url"
              name="backgroundImage"
              value={heroData.backgroundImage}
              onChange={handleInputChange}
              placeholder="https://example.com/background.jpg"
            />
          </FormGroup>

          <div style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}>
            <PreviewToggleButton
              type="button"
              onClick={() => setShowPreview(!showPreview)}
            >
              <FiEye />
              {showPreview ? "Hide Preview" : "Show Preview"}
            </PreviewToggleButton>

            <SaveButton type="submit" disabled={saving}>
              <FiSave />
              {saving ? "Saving..." : "Save Changes"}
            </SaveButton>
          </div>
        </form>
      </FormContainer>

      {showPreview && (
        <PreviewSection
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <PreviewTitle>Preview</PreviewTitle>
          <PreviewContent>
            <PreviewGreeting>
              {heroData.greeting || "👋 Hello, I'm"}
            </PreviewGreeting>
            <PreviewName>{heroData.name || "Your Name"}</PreviewName>
            <PreviewTitleText>
              {heroData.title || "Your Title"}
            </PreviewTitleText>
            <PreviewDescription>
              {heroData.description || "Your description will appear here..."}
            </PreviewDescription>
            <PreviewButtons>
              <PreviewButton className="primary">
                {heroData.primaryButtonText || "View My Work"} →
              </PreviewButton>
              <PreviewButton className="secondary">
                {heroData.secondaryButtonText || "Get In Touch"}
              </PreviewButton>
            </PreviewButtons>
          </PreviewContent>
        </PreviewSection>
      )}
    </Container>
  );
};

export default Hero;
