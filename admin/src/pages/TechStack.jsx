import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import { FiCode, FiPlus, FiEdit, FiTrash2, FiSave, FiX } from "react-icons/fi";
import { techStackAPI } from "../services/api";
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

const TechStackGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const TechStackCard = styled(motion.div)`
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

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
`;

const TechStackName = styled.h3`
  color: #ffffff;
  font-size: 1.2rem;
  font-weight: 700;
  margin: 0;
`;

const CardActions = styled.div`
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

const TechStackIcon = styled.div`
  font-size: 2rem;
  margin-bottom: 1rem;
  color: #6366f1;
`;

const TechStackDescription = styled.p`
  color: #a1a1aa;
  font-size: 0.9rem;
  line-height: 1.5;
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

const TextArea = styled.textarea`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid #333333;
  border-radius: 0.5rem;
  padding: 0.75rem;
  color: #ffffff;
  font-size: 1rem;
  transition: all 0.2s ease;
  min-height: 80px;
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

const TechStack = () => {
  const [techStack, setTechStack] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    icon: "",
    description: "",
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchTechStack();
  }, []);

  const fetchTechStack = async () => {
    try {
      setLoading(true);
      const response = await techStackAPI.getAll();
      setTechStack(response.data.techStack);
    } catch (error) {
      console.error("Error fetching tech stack:", error);
      toast.error("Failed to load tech stack");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddItem = () => {
    setEditingItem(null);
    setFormData({
      name: "",
      icon: "",
      description: "",
    });
    setShowModal(true);
  };

  const handleEditItem = (item) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      icon: item.icon,
      description: item.description,
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      if (editingItem) {
        await techStackAPI.update(editingItem._id, formData);
        toast.success("Tech stack item updated successfully!");
      } else {
        await techStackAPI.create(formData);
        toast.success("Tech stack item added successfully!");
      }
      setShowModal(false);
      fetchTechStack();
    } catch (error) {
      console.error("Error saving tech stack item:", error);
      toast.error("Failed to save tech stack item");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteItem = async (itemId) => {
    if (
      window.confirm("Are you sure you want to delete this tech stack item?")
    ) {
      try {
        await techStackAPI.delete(itemId);
        toast.success("Tech stack item deleted successfully!");
        fetchTechStack();
      } catch (error) {
        console.error("Error deleting tech stack item:", error);
        toast.error("Failed to delete tech stack item");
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
            <FiCode />
            Tech Stack Management
          </Title>
          <Description>Manage your technology stack categories</Description>
        </div>
        <AddButton onClick={handleAddItem}>
          <FiPlus />
          Add Tech Stack Item
        </AddButton>
      </Header>

      {techStack.length === 0 ? (
        <EmptyState>
          <h3>No tech stack items added yet</h3>
          <p>Click "Add Tech Stack Item" to get started</p>
        </EmptyState>
      ) : (
        <TechStackGrid>
          {techStack.map((item, index) => (
            <TechStackCard
              key={item._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <CardHeader>
                <TechStackName>{item.name}</TechStackName>
                <CardActions>
                  <ActionButton
                    className="edit"
                    onClick={() => handleEditItem(item)}
                  >
                    <FiEdit />
                  </ActionButton>
                  <ActionButton
                    className="delete"
                    onClick={() => handleDeleteItem(item._id)}
                  >
                    <FiTrash2 />
                  </ActionButton>
                </CardActions>
              </CardHeader>

              <TechStackIcon>{item.icon}</TechStackIcon>
              <TechStackDescription>{item.description}</TechStackDescription>
            </TechStackCard>
          ))}
        </TechStackGrid>
      )}

      {showModal && (
        <Modal>
          <ModalContent>
            <ModalHeader>
              <ModalTitle>
                {editingItem
                  ? "Edit Tech Stack Item"
                  : "Add New Tech Stack Item"}
              </ModalTitle>
              <CloseButton onClick={() => setShowModal(false)}>
                <FiX />
              </CloseButton>
            </ModalHeader>

            <form onSubmit={handleSubmit}>
              <FormGroup>
                <Label>Name *</Label>
                <Input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g., Frontend Development"
                  required
                />
              </FormGroup>

              <FormGroup>
                <Label>Icon (Emoji) *</Label>
                <Input
                  type="text"
                  name="icon"
                  value={formData.icon}
                  onChange={handleInputChange}
                  placeholder="⚛️, 🟢, 🗄️"
                  required
                />
              </FormGroup>

              <FormGroup>
                <Label>Description *</Label>
                <TextArea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="e.g., React, HTML5, CSS3, JavaScript, Bootstrap"
                  required
                />
              </FormGroup>

              <SaveButton type="submit" disabled={saving}>
                <FiSave />
                {saving
                  ? "Saving..."
                  : editingItem
                  ? "Update Item"
                  : "Add Item"}
              </SaveButton>
            </form>
          </ModalContent>
        </Modal>
      )}
    </Container>
  );
};

export default TechStack;
