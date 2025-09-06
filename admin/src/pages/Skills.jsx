import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import { FiAward, FiPlus, FiEdit, FiTrash2, FiSave, FiX } from "react-icons/fi";
import { skillsAPI } from "../services/api";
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

const AddButton = styled.button`
  background: #6366f1;
  border: 1px solid #6366f1;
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
    background: #5b5bd6;
    transform: translateY(-2px);
  }
`;

const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const SkillCard = styled(motion.div)`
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

const SkillHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
`;

const SkillName = styled.h3`
  color: #ffffff;
  font-size: 1.2rem;
  font-weight: 700;
  margin: 0;
`;

const SkillActions = styled.div`
  display: flex;
  gap: 0.5rem;
`;

const ActionButton = styled.button`
  background: transparent;
  border: 1px solid #333333;
  color: #a1a1aa;
  padding: 0.5rem;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.05);
    color: #ffffff;
  }

  &.edit:hover {
    border-color: #6366f1;
    color: #6366f1;
  }

  &.delete:hover {
    border-color: #ef4444;
    color: #ef4444;
  }
`;

const SkillIcon = styled.div`
  font-size: 2rem;
  margin-bottom: 1rem;
  color: #6366f1;
`;

const SkillCategory = styled.div`
  background: rgba(99, 102, 241, 0.1);
  border: 1px solid #6366f1;
  border-radius: 0.5rem;
  padding: 0.25rem 0.75rem;
  color: #6366f1;
  font-size: 0.8rem;
  font-weight: 600;
  display: inline-block;
  margin-bottom: 1rem;
  text-transform: capitalize;
`;

const ProficiencyBar = styled.div`
  background: rgba(255, 255, 255, 0.1);
  border-radius: 0.5rem;
  height: 8px;
  margin-bottom: 0.5rem;
  overflow: hidden;
`;

const ProficiencyFill = styled.div`
  background: linear-gradient(90deg, #6366f1, #8b5cf6);
  height: 100%;
  width: ${(props) => props.$proficiency}%;
  transition: width 0.3s ease;
`;

const ProficiencyText = styled.div`
  color: #a1a1aa;
  font-size: 0.9rem;
  text-align: right;
`;

const Modal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background: rgba(26, 26, 26, 0.95);
  backdrop-filter: blur(20px);
  border: 1px solid #333333;
  border-radius: 1rem;
  padding: 2rem;
  width: 90%;
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
`;

const ModalTitle = styled.h2`
  color: #ffffff;
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0;
`;

const CloseButton = styled.button`
  background: transparent;
  border: none;
  color: #a1a1aa;
  font-size: 1.5rem;
  cursor: pointer;
  transition: color 0.2s ease;

  &:hover {
    color: #ffffff;
  }
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1rem;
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

const Select = styled.select`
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

  option {
    background: #1a1a1a;
    color: #ffffff;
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

const EmptyState = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  color: #a1a1aa;

  h3 {
    color: #ffffff;
    margin-bottom: 1rem;
  }
`;

const Skills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingSkill, setEditingSkill] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    icon: "",
    category: "frontend",
    proficiency: 50,
  });
  const [saving, setSaving] = useState(false);

  const categories = [
    { value: "frontend", label: "Frontend" },
    { value: "backend", label: "Backend" },
    { value: "database", label: "Database" },
    { value: "tools", label: "Tools" },
    { value: "design", label: "Design" },
    { value: "mobile", label: "Mobile" },
  ];

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    try {
      setLoading(true);
      const response = await skillsAPI.getAll();
      setSkills(response.data.skills);
    } catch (error) {
      console.error("Error fetching skills:", error);
      toast.error("Failed to load skills");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "proficiency" ? parseInt(value) : value,
    }));
  };

  const handleAddSkill = () => {
    setEditingSkill(null);
    setFormData({
      name: "",
      icon: "",
      category: "frontend",
      proficiency: 50,
    });
    setShowModal(true);
  };

  const handleEditSkill = (skill) => {
    setEditingSkill(skill);
    setFormData({
      name: skill.name,
      icon: skill.icon,
      category: skill.category,
      proficiency: skill.proficiency,
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      if (editingSkill) {
        await skillsAPI.update(editingSkill._id, formData);
        toast.success("Skill updated successfully!");
      } else {
        await skillsAPI.create(formData);
        toast.success("Skill added successfully!");
      }
      setShowModal(false);
      fetchSkills();
    } catch (error) {
      console.error("Error saving skill:", error);
      toast.error("Failed to save skill");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteSkill = async (skillId) => {
    if (window.confirm("Are you sure you want to delete this skill?")) {
      try {
        await skillsAPI.delete(skillId);
        toast.success("Skill deleted successfully!");
        fetchSkills();
      } catch (error) {
        console.error("Error deleting skill:", error);
        toast.error("Failed to delete skill");
      }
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
            <FiAward />
            Skills Management
          </Title>
          <Description>Manage your technical skills and expertise</Description>
        </div>
        <AddButton onClick={handleAddSkill}>
          <FiPlus />
          Add Skill
        </AddButton>
      </Header>

      {skills.length === 0 ? (
        <EmptyState>
          <h3>No skills added yet</h3>
          <p>Click "Add Skill" to get started</p>
        </EmptyState>
      ) : (
        <SkillsGrid>
          {skills.map((skill, index) => (
            <SkillCard
              key={skill._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <SkillHeader>
                <SkillName>{skill.name}</SkillName>
                <SkillActions>
                  <ActionButton
                    className="edit"
                    onClick={() => handleEditSkill(skill)}
                  >
                    <FiEdit />
                  </ActionButton>
                  <ActionButton
                    className="delete"
                    onClick={() => handleDeleteSkill(skill._id)}
                  >
                    <FiTrash2 />
                  </ActionButton>
                </SkillActions>
              </SkillHeader>

              <SkillIcon>{skill.icon}</SkillIcon>
              <SkillCategory>{skill.category}</SkillCategory>

              <ProficiencyBar>
                <ProficiencyFill $proficiency={skill.proficiency} />
              </ProficiencyBar>
              <ProficiencyText>{skill.proficiency}%</ProficiencyText>
            </SkillCard>
          ))}
        </SkillsGrid>
      )}

      {showModal && (
        <Modal>
          <ModalContent>
            <ModalHeader>
              <ModalTitle>
                {editingSkill ? "Edit Skill" : "Add New Skill"}
              </ModalTitle>
              <CloseButton onClick={() => setShowModal(false)}>
                <FiX />
              </CloseButton>
            </ModalHeader>

            <form onSubmit={handleSubmit}>
              <FormGroup>
                <Label>Skill Name *</Label>
                <Input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g., React, Node.js, MongoDB"
                  required
                />
              </FormGroup>

              <FormGroup>
                <Label>Icon (Emoji or Unicode) *</Label>
                <Input
                  type="text"
                  name="icon"
                  value={formData.icon}
                  onChange={handleInputChange}
                  placeholder="⚛️, 🔧, 💻"
                  required
                />
              </FormGroup>

              <FormGroup>
                <Label>Category *</Label>
                <Select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  required
                >
                  {categories.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </Select>
              </FormGroup>

              <FormGroup>
                <Label>Proficiency Level: {formData.proficiency}%</Label>
                <Input
                  type="range"
                  name="proficiency"
                  min="1"
                  max="100"
                  value={formData.proficiency}
                  onChange={handleInputChange}
                />
              </FormGroup>

              <SaveButton type="submit" disabled={saving}>
                <FiSave />
                {saving
                  ? "Saving..."
                  : editingSkill
                  ? "Update Skill"
                  : "Add Skill"}
              </SaveButton>
            </form>
          </ModalContent>
        </Modal>
      )}
    </Container>
  );
};

export default Skills;
