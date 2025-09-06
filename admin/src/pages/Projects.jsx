import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiPlus,
  FiEdit,
  FiTrash2,
  FiEye,
  FiStar,
  FiSearch,
  FiFilter,
  FiGrid,
  FiList,
  FiX,
  FiSave,
} from "react-icons/fi";
import { projectsAPI } from "../services/api";
import toast from "react-hot-toast";

const ProjectsContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const PageHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
    align-items: stretch;
  }
`;

const PageTitle = styled.h1`
  font-size: 2.5rem;
  font-weight: 800;
  color: #ffffff;
  margin: 0;
`;

const HeaderActions = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;
`;

const SearchContainer = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

const SearchInput = styled.input`
  padding: 0.75rem 1rem 0.75rem 2.5rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid #333333;
  border-radius: 0.75rem;
  color: #ffffff;
  font-size: 0.9rem;
  width: 250px;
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

const SearchIcon = styled.div`
  position: absolute;
  left: 0.75rem;
  color: #6b7280;
  font-size: 1.25rem;
`;

const FilterButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  background: ${(props) =>
    props.$active ? "rgba(99, 102, 241, 0.1)" : "rgba(255, 255, 255, 0.05)"};
  border: 1px solid ${(props) => (props.$active ? "#6366f1" : "#333333")};
  border-radius: 0.75rem;
  color: ${(props) => (props.$active ? "#6366f1" : "#a1a1aa")};
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;

  &:hover {
    background: rgba(99, 102, 241, 0.1);
    border-color: #6366f1;
    color: #6366f1;
  }
`;

const FilterDropdown = styled(motion.div)`
  position: absolute;
  bottom: 100%;
  right: 0;
  margin-bottom: 0.5rem;
  background: rgba(26, 26, 26, 0.95);
  backdrop-filter: blur(20px);
  border: 1px solid #333333;
  border-radius: 0.75rem;
  padding: 1.5rem;
  min-width: 300px;
  z-index: 1000;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
`;

const FilterTitle = styled.h3`
  font-size: 1.1rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const FilterGroup = styled.div`
  margin-bottom: 1.5rem;

  &:last-child {
    margin-bottom: 0;
  }
`;

const FilterLabel = styled.label`
  display: block;
  font-size: 0.9rem;
  font-weight: 600;
  color: #ffffff;
  margin-bottom: 0.5rem;
`;

const FilterSelect = styled.select`
  width: 100%;
  padding: 0.75rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid #333333;
  border-radius: 0.5rem;
  color: #ffffff;
  font-size: 0.9rem;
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

const FilterCheckbox = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;

  input[type="checkbox"] {
    width: 16px;
    height: 16px;
    accent-color: #6366f1;
  }

  label {
    font-size: 0.9rem;
    color: #a1a1aa;
    cursor: pointer;
    margin: 0;
  }
`;

const FilterActions = styled.div`
  display: flex;
  gap: 0.75rem;
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #333333;
`;

const FilterActionButton = styled.button`
  flex: 1;
  padding: 0.75rem;
  border-radius: 0.5rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;

  &.primary {
    background: linear-gradient(135deg, #6366f1, #8b5cf6);
    color: #ffffff;
    border: none;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(99, 102, 241, 0.3);
    }
  }

  &.secondary {
    background: rgba(255, 255, 255, 0.05);
    color: #a1a1aa;
    border: 1px solid #333333;

    &:hover {
      background: rgba(255, 255, 255, 0.1);
      color: #ffffff;
    }
  }
`;

const FilterBadge = styled.span`
  background: #6366f1;
  color: #ffffff;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.25rem 0.5rem;
  border-radius: 0.5rem;
  margin-left: 0.5rem;
`;

const AddButton = styled(motion.button)`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  border: none;
  border-radius: 0.75rem;
  color: #ffffff;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(99, 102, 241, 0.3);
  }
`;

const ViewToggle = styled.div`
  display: flex;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 0.75rem;
  padding: 0.25rem;
`;

const ViewButton = styled.button`
  padding: 0.5rem;
  background: ${(props) => (props.$active ? "#6366f1" : "transparent")};
  border: none;
  border-radius: 0.5rem;
  color: ${(props) => (props.$active ? "#ffffff" : "#a1a1aa")};
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    color: #6366f1;
  }
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const ProjectsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
`;

const ProjectListItem = styled(motion.div)`
  background: rgba(26, 26, 26, 0.8);
  backdrop-filter: blur(20px);
  border: 1px solid #333333;
  border-radius: 1rem;
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1.5rem;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    border-color: #6366f1;
    box-shadow: 0 10px 30px rgba(99, 102, 241, 0.2);
  }

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;
    text-align: center;
  }
`;

const ProjectListImage = styled.div`
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #6366f1, #8b5cf6, #ec4899);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  color: #ffffff;
  border-radius: 0.75rem;
  position: relative;
  flex-shrink: 0;
  overflow: hidden;

  @media (max-width: 768px) {
    width: 100%;
    height: 120px;
    font-size: 3rem;
  }
`;

const ProjectListContent = styled.div`
  flex: 1;
  min-width: 0;
`;

const ProjectListTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const ProjectListDescription = styled.p`
  color: #a1a1aa;
  font-size: 0.9rem;
  line-height: 1.5;
  margin-bottom: 1rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const ProjectListTech = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
`;

const ProjectListActions = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-shrink: 0;

  @media (max-width: 768px) {
    justify-content: center;
  }
`;

const ListActionButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: ${(props) =>
    props.primary
      ? "linear-gradient(135deg, #6366f1, #8b5cf6)"
      : "rgba(255, 255, 255, 0.05)"};
  border: 1px solid ${(props) => (props.primary ? "transparent" : "#333333")};
  border-radius: 0.5rem;
  color: #ffffff;
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 5px 15px rgba(99, 102, 241, 0.3);
  }

  @media (max-width: 768px) {
    flex: 1;
    justify-content: center;
  }
`;

const ProjectCard = styled(motion.div)`
  background: rgba(26, 26, 26, 0.8);
  backdrop-filter: blur(20px);
  border: 1px solid #333333;
  border-radius: 1rem;
  overflow: hidden;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    border-color: #6366f1;
    box-shadow: 0 10px 30px rgba(99, 102, 241, 0.2);
  }
`;

const ProjectImage = styled.div`
  height: 200px;
  background: linear-gradient(135deg, #6366f1, #8b5cf6, #ec4899);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  color: #ffffff;
  position: relative;
`;

const FeaturedBadge = styled.div`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: linear-gradient(135deg, #10b981, #059669);
  color: #ffffff;
  padding: 0.5rem 1rem;
  border-radius: 1rem;
  font-size: 0.8rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 0.25rem;
`;

const ProjectContent = styled.div`
  padding: 1.5rem;
`;

const ProjectTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 0.5rem;
`;

const ProjectDescription = styled.p`
  color: #a1a1aa;
  font-size: 0.9rem;
  line-height: 1.5;
  margin-bottom: 1rem;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const ProjectTech = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
`;

const ProjectActions = styled.div`
  display: flex;
  gap: 0.5rem;
`;

const ActionButton = styled.button`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.75rem;
  background: ${(props) =>
    props.primary
      ? "linear-gradient(135deg, #6366f1, #8b5cf6)"
      : "rgba(255, 255, 255, 0.05)"};
  border: 1px solid ${(props) => (props.primary ? "transparent" : "#333333")};
  border-radius: 0.5rem;
  color: #ffffff;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(99, 102, 241, 0.3);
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
`;

const EmptyIcon = styled.div`
  font-size: 4rem;
  margin-bottom: 1rem;
  opacity: 0.5;
`;

const EmptyTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 0.5rem;
`;

const EmptyDescription = styled.p`
  font-size: 1rem;
  margin-bottom: 2rem;
`;

// Modal Styles
const ModalOverlay = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(10px);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
`;

const ModalContent = styled(motion.div)`
  background: rgba(26, 26, 26, 0.95);
  backdrop-filter: blur(20px);
  border: 1px solid #333333;
  border-radius: 1rem;
  width: 100%;
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  border-bottom: 1px solid #333333;
`;

const ModalTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  color: #ffffff;
  margin: 0;
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  color: #a1a1aa;
  font-size: 1.5rem;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 0.5rem;
  transition: all 0.2s ease;

  &:hover {
    color: #ffffff;
    background: rgba(255, 255, 255, 0.1);
  }
`;

const ModalBody = styled.div`
  padding: 1.5rem;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Label = styled.label`
  font-size: 0.9rem;
  font-weight: 600;
  color: #ffffff;
`;

const Input = styled.input`
  padding: 0.75rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid #333333;
  border-radius: 0.5rem;
  color: #ffffff;
  font-size: 0.9rem;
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
  padding: 0.75rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid #333333;
  border-radius: 0.5rem;
  color: #ffffff;
  font-size: 0.9rem;
  min-height: 100px;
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
  padding: 0.75rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid #333333;
  border-radius: 0.5rem;
  color: #ffffff;
  font-size: 0.9rem;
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

const TechInputContainer = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  align-items: center;
`;

const TechTag = styled.span`
  background: rgba(99, 102, 241, 0.2);
  color: #a5b4fc;
  padding: 0.25rem 0.75rem;
  border-radius: 1rem;
  font-size: 0.8rem;
  font-weight: 500;
  border: 1px solid rgba(99, 102, 241, 0.3);
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const RemoveTechButton = styled.button`
  background: none;
  border: none;
  color: #ef4444;
  cursor: pointer;
  font-size: 0.8rem;
  padding: 0.25rem;
  border-radius: 0.25rem;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(239, 68, 68, 0.1);
  }
`;

const AddTechButton = styled.button`
  background: rgba(99, 102, 241, 0.1);
  border: 1px dashed #6366f1;
  color: #6366f1;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(99, 102, 241, 0.2);
  }
`;

const ModalFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  padding: 1.5rem;
  border-top: 1px solid #333333;
`;

const Button = styled.button`
  padding: 0.75rem 1.5rem;
  border-radius: 0.5rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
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
    background: rgba(255, 255, 255, 0.05);
    color: #a1a1aa;
    border: 1px solid #333333;

    &:hover {
      background: rgba(255, 255, 255, 0.1);
      color: #ffffff;
    }
  }
`;

// Pagination Components
const PaginationContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 2rem;
  padding: 1.5rem;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 15px;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
    align-items: stretch;
  }
`;

const PaginationInfo = styled.div`
  color: #a1a1aa;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 1rem;

  @media (max-width: 768px) {
    justify-content: center;
  }
`;

const ItemsPerPageSelect = styled.select`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  padding: 0.5rem;
  color: #ffffff;
  font-size: 0.9rem;
  cursor: pointer;

  &:focus {
    outline: none;
    border-color: #8b5cf6;
  }

  option {
    background: #1a1a1a;
    color: #ffffff;
  }
`;

const PaginationControls = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;

  @media (max-width: 768px) {
    justify-content: center;
  }
`;

const PaginationButton = styled(motion.button)`
  background: ${(props) =>
    props.$active ? "#8b5cf6" : "rgba(255, 255, 255, 0.05)"};
  border: 1px solid
    ${(props) => (props.$active ? "#8b5cf6" : "rgba(255, 255, 255, 0.1)")};
  border-radius: 8px;
  padding: 0.5rem 1rem;
  color: ${(props) => (props.$active ? "#ffffff" : "#a1a1aa")};
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 40px;

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &:hover:not(:disabled) {
    background: ${(props) =>
      props.$active ? "#7c3aed" : "rgba(255, 255, 255, 0.1)"};
    transform: translateY(-1px);
  }
`;

const PaginationEllipsis = styled.span`
  color: #a1a1aa;
  padding: 0.5rem;
  font-size: 0.9rem;
`;

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState("list");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterFeatured, setFilterFeatured] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingProject, setEditingProject] = useState(null);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProjects, setTotalProjects] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image: "",
    technologies: [],
    liveUrl: "",
    githubUrl: "",
    category: "medical",
    status: "Live",
    views: "0",
    rating: "0.0",
    featured: false,
    order: 0,
  });
  const [newTech, setNewTech] = useState("");

  useEffect(() => {
    fetchProjects();
  }, [
    currentPage,
    itemsPerPage,
    filterCategory,
    filterStatus,
    filterFeatured,
    searchTerm,
  ]);

  // Close filter dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isFilterOpen && !event.target.closest("[data-filter-dropdown]")) {
        setIsFilterOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isFilterOpen]);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const params = {
        page: currentPage,
        limit: itemsPerPage,
        category: filterCategory !== "all" ? filterCategory : undefined,
        status: filterStatus !== "all" ? filterStatus : undefined,
        featured: filterFeatured ? "true" : undefined,
        search: searchTerm || undefined,
      };

      console.log("Fetching projects with params:", params);
      const response = await projectsAPI.getAdmin(params);
      console.log("Projects API response:", response.data);
      setProjects(response.data.projects);
      setTotalPages(response.data.pagination.pages);
      setTotalProjects(response.data.pagination.total);
    } catch (error) {
      console.error("Error fetching projects:", error);
      console.error("Error response:", error.response?.data);
      toast.error("Failed to load projects");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      try {
        await projectsAPI.delete(id);
        setProjects(projects.filter((project) => project._id !== id));
        toast.success("Project deleted successfully");
      } catch (error) {
        console.error("Error deleting project:", error);
        toast.error("Failed to delete project");
      }
    }
  };

  const handleToggleFeatured = async (id) => {
    try {
      await projectsAPI.toggleFeatured(id);
      setProjects(
        projects.map((project) =>
          project._id === id
            ? { ...project, featured: !project.featured }
            : project
        )
      );
      toast.success("Featured status updated");
    } catch (error) {
      console.error("Error toggling featured:", error);
      toast.error("Failed to update featured status");
    }
  };

  // Pagination functions
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleItemsPerPageChange = (items) => {
    setItemsPerPage(items);
    setCurrentPage(1); // Reset to first page when changing items per page
  };

  const handleFilterChange = (filterType, value) => {
    switch (filterType) {
      case "category":
        setFilterCategory(value);
        break;
      case "status":
        setFilterStatus(value);
        break;
      case "featured":
        setFilterFeatured(value);
        break;
      default:
        break;
    }
    setCurrentPage(1); // Reset to first page when filtering
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1); // Reset to first page when searching
  };

  const handleAddProject = () => {
    setIsEditMode(false);
    setEditingProject(null);
    setFormData({
      title: "",
      description: "",
      image: "",
      technologies: [],
      liveUrl: "",
      githubUrl: "",
      category: "medical",
      status: "Live",
      views: "0",
      rating: "0.0",
      featured: false,
      order: 0,
    });
    setNewTech("");
    setIsModalOpen(true);
  };

  const handleEdit = (project) => {
    setIsEditMode(true);
    setEditingProject(project);
    setFormData({
      title: project.title || "",
      description: project.description || "",
      image: project.image || "",
      technologies: project.technologies || [],
      liveUrl:
        project.liveUrl && project.liveUrl !== "#" ? project.liveUrl : "",
      githubUrl:
        project.githubUrl && project.githubUrl !== "#" ? project.githubUrl : "",
      category: project.category || "medical",
      status: project.status || "Live",
      views: project.views || "0",
      rating: project.rating || "0.0",
      featured: project.featured || false,
      order: project.order || 0,
    });
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setIsEditMode(false);
    setEditingProject(null);
    setFormData({
      title: "",
      description: "",
      image: "",
      technologies: [],
      liveUrl: "",
      githubUrl: "",
      category: "medical",
      status: "Live",
      views: "0",
      rating: "0.0",
      featured: false,
      order: 0,
    });
    setNewTech("");
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleAddTech = () => {
    if (newTech.trim() && !formData.technologies.includes(newTech.trim())) {
      setFormData((prev) => ({
        ...prev,
        technologies: [...prev.technologies, newTech.trim()],
      }));
      setNewTech("");
    }
  };

  const handleRemoveTech = (techToRemove) => {
    setFormData((prev) => ({
      ...prev,
      technologies: prev.technologies.filter((tech) => tech !== techToRemove),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Client-side validation
    if (!formData.title.trim()) {
      toast.error("Project title is required");
      return;
    }
    if (!formData.description.trim()) {
      toast.error("Project description is required");
      return;
    }
    if (!formData.image.trim()) {
      toast.error("Project image is required");
      return;
    }
    if (formData.technologies.length === 0) {
      toast.error("At least one technology is required");
      return;
    }

    try {
      // Prepare data for API - ensure all required fields are present
      const projectData = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        image: formData.image.trim(),
        technologies: formData.technologies.filter(
          (tech) => tech.trim() !== ""
        ), // Remove empty technologies
        category: formData.category,
        liveUrl:
          formData.liveUrl.trim() === "#" || formData.liveUrl.trim() === ""
            ? ""
            : formData.liveUrl.trim(),
        githubUrl:
          formData.githubUrl.trim() === "#" || formData.githubUrl.trim() === ""
            ? ""
            : formData.githubUrl.trim(),
        status: formData.status,
        views: formData.views.toString(),
        rating: formData.rating.toString(),
        featured: Boolean(formData.featured),
        order: parseInt(formData.order) || 0,
      };

      if (isEditMode && editingProject) {
        // Update existing project
        console.log("Sending update data:", projectData); // Debug log
        await projectsAPI.update(editingProject._id, projectData);
        setProjects(
          projects.map((project) =>
            project._id === editingProject._id
              ? { ...project, ...projectData }
              : project
          )
        );
        toast.success("Project updated successfully");
      } else {
        // Create new project
        console.log("Sending create data:", projectData); // Debug log
        const response = await projectsAPI.create(projectData);
        setProjects([response.data.project, ...projects]);
        toast.success("Project created successfully");
      }
      handleCloseModal();
    } catch (error) {
      console.error(
        `Error ${isEditMode ? "updating" : "creating"} project:`,
        error
      );
      console.error("Error details:", error.response?.data); // More detailed error logging
      toast.error(
        `Failed to ${isEditMode ? "update" : "create"} project: ${
          error.response?.data?.message || error.message
        }`
      );
    }
  };

  const clearFilters = () => {
    setFilterCategory("all");
    setFilterStatus("all");
    setFilterFeatured(false);
    setCurrentPage(1); // Reset to first page when clearing filters
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (filterCategory !== "all") count++;
    if (filterStatus !== "all") count++;
    if (filterFeatured) count++;
    return count;
  };

  // Server-side filtering is now handled by the API

  if (loading) {
    return (
      <ProjectsContainer>
        <LoadingSpinner>
          <div className="spinner" />
        </LoadingSpinner>
      </ProjectsContainer>
    );
  }

  return (
    <ProjectsContainer>
      <PageHeader>
        <PageTitle>Projects</PageTitle>
        <HeaderActions>
          <SearchContainer>
            <SearchIcon>
              <FiSearch />
            </SearchIcon>
            <SearchInput
              type="text"
              placeholder="Search projects..."
              value={searchTerm}
              onChange={handleSearchChange}
            />
          </SearchContainer>

          <FilterButton
            $active={isFilterOpen || getActiveFiltersCount() > 0}
            onClick={() => {
              console.log(
                "Filter button clicked, current isFilterOpen:",
                isFilterOpen
              );
              setIsFilterOpen(!isFilterOpen);
            }}
          >
            <FiFilter />
            Filter
            {getActiveFiltersCount() > 0 && (
              <FilterBadge>{getActiveFiltersCount()}</FilterBadge>
            )}
          </FilterButton>

          <AnimatePresence>
            {isFilterOpen && (
              <FilterDropdown
                data-filter-dropdown
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <FilterTitle>
                  <FiFilter />
                  Filter Projects
                </FilterTitle>

                <FilterGroup>
                  <FilterLabel>Category</FilterLabel>
                  <FilterSelect
                    value={filterCategory}
                    onChange={(e) =>
                      handleFilterChange("category", e.target.value)
                    }
                  >
                    <option value="all">All Categories</option>
                    <option value="medical">Medical</option>
                    <option value="ecommerce">E-commerce</option>
                    <option value="corporate">Corporate</option>
                    <option value="wellness">Wellness</option>
                    <option value="portfolio">Portfolio</option>
                    <option value="beauty">Beauty</option>
                    <option value="media">Media</option>
                    <option value="nonprofit">Non-profit</option>
                  </FilterSelect>
                </FilterGroup>

                <FilterGroup>
                  <FilterLabel>Status</FilterLabel>
                  <FilterSelect
                    value={filterStatus}
                    onChange={(e) =>
                      handleFilterChange("status", e.target.value)
                    }
                  >
                    <option value="all">All Status</option>
                    <option value="Live">Live</option>
                    <option value="Development">Development</option>
                    <option value="Planning">Planning</option>
                  </FilterSelect>
                </FilterGroup>

                <FilterGroup>
                  <FilterLabel>Special Filters</FilterLabel>
                  <FilterCheckbox>
                    <input
                      type="checkbox"
                      id="featured"
                      checked={filterFeatured}
                      onChange={(e) =>
                        handleFilterChange("featured", e.target.checked)
                      }
                    />
                    <label htmlFor="featured">Featured Projects Only</label>
                  </FilterCheckbox>
                </FilterGroup>

                <FilterActions>
                  <FilterActionButton
                    className="secondary"
                    onClick={clearFilters}
                  >
                    Clear All
                  </FilterActionButton>
                  <FilterActionButton
                    className="primary"
                    onClick={() => setIsFilterOpen(false)}
                  >
                    Apply Filters
                  </FilterActionButton>
                </FilterActions>
              </FilterDropdown>
            )}
          </AnimatePresence>

          <ViewToggle>
            <ViewButton
              $active={viewMode === "grid"}
              onClick={() => setViewMode("grid")}
            >
              <FiGrid />
            </ViewButton>
            <ViewButton
              $active={viewMode === "list"}
              onClick={() => setViewMode("list")}
            >
              <FiList />
            </ViewButton>
          </ViewToggle>

          <AddButton
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAddProject}
          >
            <FiPlus />
            Add Project
          </AddButton>
        </HeaderActions>
      </PageHeader>

      {projects.length === 0 ? (
        <EmptyState>
          <EmptyIcon>📁</EmptyIcon>
          <EmptyTitle>No projects found</EmptyTitle>
          <EmptyDescription>
            {searchTerm ||
            filterCategory !== "all" ||
            filterStatus !== "all" ||
            filterFeatured
              ? "Try adjusting your search or filter criteria"
              : "Get started by adding your first project"}
          </EmptyDescription>
        </EmptyState>
      ) : viewMode === "grid" ? (
        <ProjectsGrid>
          {projects.map((project, index) => (
            <ProjectCard
              key={project._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <ProjectImage>
                {project.image}
                {project.featured && (
                  <FeaturedBadge>
                    <FiStar />
                    Featured
                  </FeaturedBadge>
                )}
              </ProjectImage>

              <ProjectContent>
                <ProjectTitle>{project.title}</ProjectTitle>
                <ProjectDescription>{project.description}</ProjectDescription>

                <ProjectTech>
                  {project.technologies.slice(0, 3).map((tech, idx) => (
                    <TechTag key={idx}>{tech}</TechTag>
                  ))}
                  {project.technologies.length > 3 && (
                    <TechTag>+{project.technologies.length - 3} more</TechTag>
                  )}
                </ProjectTech>

                <ProjectActions>
                  <ActionButton
                    onClick={() => handleToggleFeatured(project._id)}
                  >
                    <FiStar />
                    {project.featured ? "Unfeature" : "Feature"}
                  </ActionButton>

                  <ActionButton onClick={() => handleEdit(project)}>
                    <FiEdit />
                    Edit
                  </ActionButton>

                  <ActionButton
                    onClick={() => handleDelete(project._id)}
                    style={{ color: "#ef4444" }}
                  >
                    <FiTrash2 />
                    Delete
                  </ActionButton>
                </ProjectActions>
              </ProjectContent>
            </ProjectCard>
          ))}
        </ProjectsGrid>
      ) : (
        <ProjectsList>
          {projects.map((project, index) => (
            <ProjectListItem
              key={project._id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <ProjectListImage>
                {project.image}
                {project.featured && (
                  <FeaturedBadge>
                    <FiStar />
                    Featured
                  </FeaturedBadge>
                )}
              </ProjectListImage>

              <ProjectListContent>
                <ProjectListTitle>{project.title}</ProjectListTitle>
                <ProjectListDescription>
                  {project.description}
                </ProjectListDescription>

                <ProjectListTech>
                  {project.technologies.slice(0, 5).map((tech, idx) => (
                    <TechTag key={idx}>{tech}</TechTag>
                  ))}
                  {project.technologies.length > 5 && (
                    <TechTag>+{project.technologies.length - 5} more</TechTag>
                  )}
                </ProjectListTech>
              </ProjectListContent>

              <ProjectListActions>
                <ListActionButton
                  onClick={() => handleToggleFeatured(project._id)}
                >
                  <FiStar />
                  {project.featured ? "Unfeature" : "Feature"}
                </ListActionButton>

                <ListActionButton onClick={() => handleEdit(project)}>
                  <FiEdit />
                  Edit
                </ListActionButton>

                <ListActionButton
                  onClick={() => handleDelete(project._id)}
                  style={{ color: "#ef4444" }}
                >
                  <FiTrash2 />
                  Delete
                </ListActionButton>
              </ProjectListActions>
            </ProjectListItem>
          ))}
        </ProjectsList>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <PaginationContainer>
          <PaginationInfo>
            <span>
              Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
              {Math.min(currentPage * itemsPerPage, totalProjects)} of{" "}
              {totalProjects} projects
            </span>
            <ItemsPerPageSelect
              value={itemsPerPage}
              onChange={(e) =>
                handleItemsPerPageChange(parseInt(e.target.value))
              }
            >
              <option value={5}>5 per page</option>
              <option value={10}>10 per page</option>
              <option value={20}>20 per page</option>
              <option value={50}>50 per page</option>
            </ItemsPerPageSelect>
          </PaginationInfo>

          <PaginationControls>
            <PaginationButton
              onClick={() => handlePageChange(1)}
              disabled={currentPage === 1}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              First
            </PaginationButton>

            <PaginationButton
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Previous
            </PaginationButton>

            {/* Page numbers */}
            {(() => {
              const pages = [];
              const startPage = Math.max(1, currentPage - 2);
              const endPage = Math.min(totalPages, currentPage + 2);

              if (startPage > 1) {
                pages.push(
                  <PaginationButton
                    key={1}
                    onClick={() => handlePageChange(1)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    1
                  </PaginationButton>
                );
                if (startPage > 2) {
                  pages.push(
                    <PaginationEllipsis key="ellipsis1">...</PaginationEllipsis>
                  );
                }
              }

              for (let i = startPage; i <= endPage; i++) {
                pages.push(
                  <PaginationButton
                    key={i}
                    $active={i === currentPage}
                    onClick={() => handlePageChange(i)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {i}
                  </PaginationButton>
                );
              }

              if (endPage < totalPages) {
                if (endPage < totalPages - 1) {
                  pages.push(
                    <PaginationEllipsis key="ellipsis2">...</PaginationEllipsis>
                  );
                }
                pages.push(
                  <PaginationButton
                    key={totalPages}
                    onClick={() => handlePageChange(totalPages)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {totalPages}
                  </PaginationButton>
                );
              }

              return pages;
            })()}

            <PaginationButton
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Next
            </PaginationButton>

            <PaginationButton
              onClick={() => handlePageChange(totalPages)}
              disabled={currentPage === totalPages}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Last
            </PaginationButton>
          </PaginationControls>
        </PaginationContainer>
      )}

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <ModalOverlay
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseModal}
          >
            <ModalContent
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <ModalHeader>
                <ModalTitle>
                  {isEditMode ? "Edit Project" : "Add New Project"}
                </ModalTitle>
                <CloseButton onClick={handleCloseModal}>
                  <FiX />
                </CloseButton>
              </ModalHeader>

              <ModalBody>
                <Form onSubmit={handleSubmit}>
                  <FormGroup>
                    <Label>Project Title *</Label>
                    <Input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      placeholder="Enter project title"
                      required
                    />
                  </FormGroup>

                  <FormGroup>
                    <Label>Description *</Label>
                    <TextArea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      placeholder="Enter project description"
                      required
                    />
                  </FormGroup>

                  <FormGroup>
                    <Label>Image (Emoji or URL) *</Label>
                    <Input
                      type="text"
                      name="image"
                      value={formData.image}
                      onChange={handleInputChange}
                      placeholder="🏥 or https://example.com/image.jpg"
                      required
                    />
                  </FormGroup>

                  <FormGroup>
                    <Label>Technologies</Label>
                    <TechInputContainer>
                      {formData.technologies.map((tech, index) => (
                        <TechTag key={index}>
                          {tech}
                          <RemoveTechButton
                            type="button"
                            onClick={() => handleRemoveTech(tech)}
                          >
                            ×
                          </RemoveTechButton>
                        </TechTag>
                      ))}
                      <Input
                        type="text"
                        value={newTech}
                        onChange={(e) => setNewTech(e.target.value)}
                        placeholder="Add technology"
                        onKeyPress={(e) =>
                          e.key === "Enter" &&
                          (e.preventDefault(), handleAddTech())
                        }
                      />
                      <AddTechButton type="button" onClick={handleAddTech}>
                        Add
                      </AddTechButton>
                    </TechInputContainer>
                  </FormGroup>

                  <FormGroup>
                    <Label>Live URL (Optional)</Label>
                    <Input
                      type="url"
                      name="liveUrl"
                      value={formData.liveUrl}
                      onChange={handleInputChange}
                      placeholder="https://example.com"
                    />
                  </FormGroup>

                  <FormGroup>
                    <Label>GitHub URL (Optional)</Label>
                    <Input
                      type="url"
                      name="githubUrl"
                      value={formData.githubUrl}
                      onChange={handleInputChange}
                      placeholder="https://github.com/username/repo"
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
                      <option value="medical">Medical</option>
                      <option value="ecommerce">E-commerce</option>
                      <option value="corporate">Corporate</option>
                      <option value="wellness">Wellness</option>
                      <option value="portfolio">Portfolio</option>
                      <option value="beauty">Beauty</option>
                      <option value="media">Media</option>
                      <option value="nonprofit">Non-profit</option>
                    </Select>
                  </FormGroup>

                  <FormGroup>
                    <Label>Status</Label>
                    <Select
                      name="status"
                      value={formData.status}
                      onChange={handleInputChange}
                    >
                      <option value="Live">Live</option>
                      <option value="Development">Development</option>
                      <option value="Planning">Planning</option>
                    </Select>
                  </FormGroup>

                  <FormGroup>
                    <Label>Views</Label>
                    <Input
                      type="text"
                      name="views"
                      value={formData.views}
                      onChange={handleInputChange}
                      placeholder="2.5K"
                    />
                  </FormGroup>

                  <FormGroup>
                    <Label>Rating</Label>
                    <Input
                      type="text"
                      name="rating"
                      value={formData.rating}
                      onChange={handleInputChange}
                      placeholder="4.9"
                    />
                  </FormGroup>

                  <FormGroup>
                    <Label>Order</Label>
                    <Input
                      type="number"
                      name="order"
                      value={formData.order}
                      onChange={handleInputChange}
                      placeholder="0"
                    />
                  </FormGroup>

                  <FormGroup>
                    <Label>
                      <input
                        type="checkbox"
                        name="featured"
                        checked={formData.featured}
                        onChange={handleInputChange}
                        style={{ marginRight: "0.5rem" }}
                      />
                      Featured Project
                    </Label>
                  </FormGroup>
                </Form>
              </ModalBody>

              <ModalFooter>
                <Button
                  type="button"
                  className="secondary"
                  onClick={handleCloseModal}
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  className="primary"
                  onClick={handleSubmit}
                >
                  <FiSave />
                  {isEditMode ? "Save Changes" : "Create Project"}
                </Button>
              </ModalFooter>
            </ModalContent>
          </ModalOverlay>
        )}
      </AnimatePresence>
    </ProjectsContainer>
  );
};

export default Projects;
