import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import {
  FiBriefcase,
  FiPlus,
  FiEdit,
  FiTrash2,
  FiSave,
  FiX,
  FiCalendar,
  FiMapPin,
} from "react-icons/fi";
import { experienceAPI } from "../services/api";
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

const ExperienceList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const ExperienceCard = styled(motion.div)`
  background: rgba(26, 26, 26, 0.8);
  backdrop-filter: blur(20px);
  border: 1px solid #333333;
  border-radius: 1rem;
  padding: 2rem;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    border-color: #6366f1;
    box-shadow: 0 10px 30px rgba(99, 102, 241, 0.2);
  }
`;

const ExperienceHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
`;

const ExperienceInfo = styled.div`
  flex: 1;
`;

const CompanyName = styled.h3`
  color: #ffffff;
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0 0 0.5rem 0;
`;

const Position = styled.h4`
  color: #6366f1;
  font-size: 1.1rem;
  font-weight: 600;
  margin: 0 0 0.5rem 0;
`;

const ExperienceMeta = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 1rem;
`;

const MetaItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #a1a1aa;
  font-size: 0.9rem;
`;

const ExperienceActions = styled.div`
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

const ExperienceDescription = styled.p`
  color: #e5e7eb;
  line-height: 1.6;
  margin-bottom: 1rem;
`;

const Technologies = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
`;

const TechTag = styled.span`
  background: rgba(99, 102, 241, 0.1);
  border: 1px solid #6366f1;
  border-radius: 0.5rem;
  padding: 0.25rem 0.75rem;
  color: #6366f1;
  font-size: 0.8rem;
  font-weight: 500;
`;

const Achievements = styled.ul`
  color: #e5e7eb;
  padding-left: 1.5rem;
  margin: 0;

  li {
    margin-bottom: 0.5rem;
  }
`;

const CurrentBadge = styled.span`
  background: #10b981;
  color: #ffffff;
  padding: 0.25rem 0.75rem;
  border-radius: 0.5rem;
  font-size: 0.8rem;
  font-weight: 600;
  margin-left: 0.5rem;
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
  max-width: 600px;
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

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-bottom: 1rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1rem;
`;

const FullWidthGroup = styled(FormGroup)`
  grid-column: 1 / -1;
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
  min-height: 120px;
  resize: vertical;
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

const CheckboxGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
`;

const Checkbox = styled.input`
  width: 18px;
  height: 18px;
  accent-color: #6366f1;
`;

const CheckboxLabel = styled.label`
  color: #ffffff;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
`;

const ArrayInput = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const ArrayItem = styled.div`
  display: flex;
  gap: 0.5rem;
  align-items: center;
`;

const ArrayInputField = styled(Input)`
  flex: 1;
`;

const RemoveButton = styled.button`
  background: #ef4444;
  border: 1px solid #ef4444;
  color: #ffffff;
  padding: 0.5rem;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: #dc2626;
  }
`;

const AddArrayButton = styled.button`
  background: transparent;
  border: 1px solid #6366f1;
  color: #6366f1;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: all 0.2s ease;
  align-self: flex-start;

  &:hover {
    background: rgba(99, 102, 241, 0.1);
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

const Experience = () => {
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingExperience, setEditingExperience] = useState(null);
  const [formData, setFormData] = useState({
    company: "",
    position: "",
    description: "",
    startDate: "",
    endDate: "",
    location: "",
    type: "full-time",
    technologies: [],
    achievements: [],
    isCurrent: false,
  });
  const [saving, setSaving] = useState(false);
  const [newTechnology, setNewTechnology] = useState("");
  const [newAchievement, setNewAchievement] = useState("");

  const jobTypes = [
    { value: "full-time", label: "Full-time" },
    { value: "part-time", label: "Part-time" },
    { value: "contract", label: "Contract" },
    { value: "freelance", label: "Freelance" },
    { value: "internship", label: "Internship" },
  ];

  useEffect(() => {
    fetchExperiences();
  }, []);

  const fetchExperiences = async () => {
    try {
      setLoading(true);
      const response = await experienceAPI.getAll();
      setExperiences(response.data.experience);
    } catch (error) {
      console.error("Error fetching experiences:", error);
      toast.error("Failed to load experiences");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleAddExperience = () => {
    setEditingExperience(null);
    setFormData({
      company: "",
      position: "",
      description: "",
      startDate: "",
      endDate: "",
      location: "",
      type: "full-time",
      technologies: [],
      achievements: [],
      isCurrent: false,
    });
    setNewTechnology("");
    setNewAchievement("");
    setShowModal(true);
  };

  const handleEditExperience = (experience) => {
    setEditingExperience(experience);
    setFormData({
      company: experience.company,
      position: experience.position,
      description: experience.description,
      startDate: experience.startDate ? experience.startDate.split("T")[0] : "",
      endDate: experience.endDate ? experience.endDate.split("T")[0] : "",
      location: experience.location,
      type: experience.type,
      technologies: experience.technologies || [],
      achievements: experience.achievements || [],
      isCurrent: !experience.endDate,
    });
    setNewTechnology("");
    setNewAchievement("");
    setShowModal(true);
  };

  const handleAddTechnology = () => {
    if (
      newTechnology.trim() &&
      !formData.technologies.includes(newTechnology.trim())
    ) {
      setFormData((prev) => ({
        ...prev,
        technologies: [...prev.technologies, newTechnology.trim()],
      }));
      setNewTechnology("");
    }
  };

  const handleRemoveTechnology = (index) => {
    setFormData((prev) => ({
      ...prev,
      technologies: prev.technologies.filter((_, i) => i !== index),
    }));
  };

  const handleAddAchievement = () => {
    if (
      newAchievement.trim() &&
      !formData.achievements.includes(newAchievement.trim())
    ) {
      setFormData((prev) => ({
        ...prev,
        achievements: [...prev.achievements, newAchievement.trim()],
      }));
      setNewAchievement("");
    }
  };

  const handleRemoveAchievement = (index) => {
    setFormData((prev) => ({
      ...prev,
      achievements: prev.achievements.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);

      const submitData = {
        ...formData,
        endDate: formData.isCurrent ? null : formData.endDate,
      };

      if (editingExperience) {
        await experienceAPI.update(editingExperience._id, submitData);
        toast.success("Experience updated successfully!");
      } else {
        await experienceAPI.create(submitData);
        toast.success("Experience added successfully!");
      }
      setShowModal(false);
      fetchExperiences();
    } catch (error) {
      console.error("Error saving experience:", error);
      toast.error("Failed to save experience");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteExperience = async (experienceId) => {
    if (window.confirm("Are you sure you want to delete this experience?")) {
      try {
        await experienceAPI.delete(experienceId);
        toast.success("Experience deleted successfully!");
        fetchExperiences();
      } catch (error) {
        console.error("Error deleting experience:", error);
        toast.error("Failed to delete experience");
      }
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "Present";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
    });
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
            <FiBriefcase />
            Experience Management
          </Title>
          <Description>
            Manage your work experience and career history
          </Description>
        </div>
        <AddButton onClick={handleAddExperience}>
          <FiPlus />
          Add Experience
        </AddButton>
      </Header>

      {experiences.length === 0 ? (
        <EmptyState>
          <h3>No experience added yet</h3>
          <p>Click "Add Experience" to get started</p>
        </EmptyState>
      ) : (
        <ExperienceList>
          {experiences.map((experience, index) => (
            <ExperienceCard
              key={experience._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <ExperienceHeader>
                <ExperienceInfo>
                  <CompanyName>
                    {experience.company}
                    {!experience.endDate && (
                      <CurrentBadge>Current</CurrentBadge>
                    )}
                  </CompanyName>
                  <Position>{experience.position}</Position>
                  <ExperienceMeta>
                    <MetaItem>
                      <FiCalendar />
                      {formatDate(experience.startDate)} -{" "}
                      {formatDate(experience.endDate)}
                    </MetaItem>
                    <MetaItem>
                      <FiMapPin />
                      {experience.location}
                    </MetaItem>
                    <MetaItem>
                      <FiBriefcase />
                      {experience.type.replace("-", " ")}
                    </MetaItem>
                  </ExperienceMeta>
                </ExperienceInfo>
                <ExperienceActions>
                  <ActionButton
                    className="edit"
                    onClick={() => handleEditExperience(experience)}
                  >
                    <FiEdit />
                  </ActionButton>
                  <ActionButton
                    className="delete"
                    onClick={() => handleDeleteExperience(experience._id)}
                  >
                    <FiTrash2 />
                  </ActionButton>
                </ExperienceActions>
              </ExperienceHeader>

              <ExperienceDescription>
                {experience.description}
              </ExperienceDescription>

              {experience.technologies &&
                experience.technologies.length > 0 && (
                  <Technologies>
                    {experience.technologies.map((tech, index) => (
                      <TechTag key={index}>{tech}</TechTag>
                    ))}
                  </Technologies>
                )}

              {experience.achievements &&
                experience.achievements.length > 0 && (
                  <Achievements>
                    {experience.achievements.map((achievement, index) => (
                      <li key={index}>{achievement}</li>
                    ))}
                  </Achievements>
                )}
            </ExperienceCard>
          ))}
        </ExperienceList>
      )}

      {showModal && (
        <Modal>
          <ModalContent>
            <ModalHeader>
              <ModalTitle>
                {editingExperience ? "Edit Experience" : "Add New Experience"}
              </ModalTitle>
              <CloseButton onClick={() => setShowModal(false)}>
                <FiX />
              </CloseButton>
            </ModalHeader>

            <form onSubmit={handleSubmit}>
              <FormGrid>
                <FormGroup>
                  <Label>Company *</Label>
                  <Input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    placeholder="e.g., Google, Microsoft"
                    required
                  />
                </FormGroup>

                <FormGroup>
                  <Label>Position *</Label>
                  <Input
                    type="text"
                    name="position"
                    value={formData.position}
                    onChange={handleInputChange}
                    placeholder="e.g., Senior Developer"
                    required
                  />
                </FormGroup>

                <FormGroup>
                  <Label>Location *</Label>
                  <Input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="e.g., San Francisco, CA"
                    required
                  />
                </FormGroup>

                <FormGroup>
                  <Label>Job Type *</Label>
                  <Select
                    name="type"
                    value={formData.type}
                    onChange={handleInputChange}
                    required
                  >
                    {jobTypes.map((type) => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </Select>
                </FormGroup>

                <FormGroup>
                  <Label>Start Date *</Label>
                  <Input
                    type="date"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleInputChange}
                    required
                  />
                </FormGroup>

                <FormGroup>
                  <Label>End Date</Label>
                  <Input
                    type="date"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleInputChange}
                    disabled={formData.isCurrent}
                  />
                </FormGroup>
              </FormGrid>

              <CheckboxGroup>
                <Checkbox
                  type="checkbox"
                  name="isCurrent"
                  checked={formData.isCurrent}
                  onChange={handleInputChange}
                />
                <CheckboxLabel>Currently working here</CheckboxLabel>
              </CheckboxGroup>

              <FullWidthGroup>
                <Label>Description *</Label>
                <TextArea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Describe your role and responsibilities"
                  required
                />
              </FullWidthGroup>

              <ArrayInput>
                <Label>Technologies Used</Label>
                {formData.technologies.map((tech, index) => (
                  <ArrayItem key={index}>
                    <ArrayInputField value={tech} disabled />
                    <RemoveButton
                      type="button"
                      onClick={() => handleRemoveTechnology(index)}
                    >
                      <FiTrash2 />
                    </RemoveButton>
                  </ArrayItem>
                ))}
                <ArrayItem>
                  <ArrayInputField
                    value={newTechnology}
                    onChange={(e) => setNewTechnology(e.target.value)}
                    placeholder="Add a technology"
                    onKeyPress={(e) =>
                      e.key === "Enter" &&
                      (e.preventDefault(), handleAddTechnology())
                    }
                  />
                  <Button type="button" onClick={handleAddTechnology}>
                    <FiPlus />
                  </Button>
                </ArrayItem>
              </ArrayInput>

              <ArrayInput>
                <Label>Key Achievements</Label>
                {formData.achievements.map((achievement, index) => (
                  <ArrayItem key={index}>
                    <ArrayInputField value={achievement} disabled />
                    <RemoveButton
                      type="button"
                      onClick={() => handleRemoveAchievement(index)}
                    >
                      <FiTrash2 />
                    </RemoveButton>
                  </ArrayItem>
                ))}
                <ArrayItem>
                  <ArrayInputField
                    value={newAchievement}
                    onChange={(e) => setNewAchievement(e.target.value)}
                    placeholder="Add an achievement"
                    onKeyPress={(e) =>
                      e.key === "Enter" &&
                      (e.preventDefault(), handleAddAchievement())
                    }
                  />
                  <Button type="button" onClick={handleAddAchievement}>
                    <FiPlus />
                  </Button>
                </ArrayItem>
              </ArrayInput>

              <SaveButton type="submit" disabled={saving}>
                <FiSave />
                {saving
                  ? "Saving..."
                  : editingExperience
                  ? "Update Experience"
                  : "Add Experience"}
              </SaveButton>
            </form>
          </ModalContent>
        </Modal>
      )}
    </Container>
  );
};

export default Experience;
