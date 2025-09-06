import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiBriefcase,
  FiPlus,
  FiEdit,
  FiTrash2,
  FiEye,
  FiSave,
  FiX,
  FiCheck,
  FiGlobe,
  FiGithub,
  FiLinkedin,
  FiTwitter,
  FiInstagram,
} from "react-icons/fi";
import { contactCMSAPI } from "../services/api";
import toast from "react-hot-toast";

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: 800;
  color: #ffffff;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 1rem;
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

const ContactCMSList = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const ContactCMSCard = styled(motion.div)`
  background: rgba(26, 26, 26, 0.8);
  backdrop-filter: blur(20px);
  border: 1px solid #333333;
  border-radius: 1rem;
  padding: 1.5rem;
  transition: all 0.3s ease;
  position: relative;

  &:hover {
    transform: translateY(-5px);
    border-color: #6366f1;
    box-shadow: 0 10px 30px rgba(99, 102, 241, 0.2);
  }
`;

const ActiveBadge = styled.div`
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

const CardHeader = styled.div`
  margin-bottom: 1rem;
`;

const CardTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 700;
  color: #ffffff;
  margin: 0 0 0.5rem 0;
`;

const CardSubtitle = styled.p`
  color: #a1a1aa;
  font-size: 0.9rem;
  margin: 0 0 1rem 0;
`;

const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: #a1a1aa;
  font-size: 0.9rem;
`;

const ContactIcon = styled.div`
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #6366f1;
`;

const ContactValue = styled.span`
  color: #ffffff;
  font-weight: 500;
`;

const CardActions = styled.div`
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
    props.$primary
      ? "linear-gradient(135deg, #6366f1, #8b5cf6)"
      : "rgba(255, 255, 255, 0.05)"};
  border: 1px solid ${(props) => (props.$primary ? "transparent" : "#333333")};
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

  &.delete:hover {
    border-color: #ef4444;
    color: #ef4444;
  }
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
  max-width: 800px;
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

const ContactInfoSection = styled.div`
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid #333333;
  border-radius: 0.75rem;
  padding: 1.5rem;
`;

const SectionTitle = styled.h3`
  font-size: 1.1rem;
  font-weight: 700;
  color: #ffffff;
  margin: 0 0 1rem 0;
`;

const ContactInfoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
`;

const SocialLinksSection = styled.div`
  margin-top: 1rem;
`;

const SocialLinkItem = styled.div`
  display: flex;
  gap: 0.5rem;
  align-items: center;
  margin-bottom: 0.5rem;
`;

const SocialLinkInput = styled(Input)`
  flex: 1;
`;

const RemoveButton = styled.button`
  background: #ef4444;
  border: none;
  color: #ffffff;
  padding: 0.5rem;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: #dc2626;
  }
`;

const AddSocialButton = styled.button`
  background: rgba(99, 102, 241, 0.1);
  border: 1px dashed #6366f1;
  color: #6366f1;
  padding: 0.75rem;
  border-radius: 0.5rem;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(99, 102, 241, 0.2);
  }
`;

// Dynamic Form Field Builder Styles
const FormFieldBuilder = styled.div`
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid #333333;
  border-radius: 0.75rem;
  padding: 1.5rem;
  margin-top: 1rem;
`;

const FieldBuilderHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
`;

const FieldBuilderTitle = styled.h4`
  font-size: 1.1rem;
  font-weight: 700;
  color: #ffffff;
  margin: 0;
`;

const AddFieldButton = styled.button`
  background: linear-gradient(135deg, #10b981, #059669);
  border: none;
  color: #ffffff;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(16, 185, 129, 0.3);
  }
`;

const FieldList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const FieldItem = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid #333333;
  border-radius: 0.5rem;
  padding: 1rem;
  transition: all 0.2s ease;

  &:hover {
    border-color: #6366f1;
  }
`;

const FieldItemHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
`;

const FieldItemTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #ffffff;
  font-weight: 600;
`;

const FieldItemActions = styled.div`
  display: flex;
  gap: 0.5rem;
`;

const FieldActionButton = styled.button`
  background: ${(props) =>
    props.danger ? "#ef4444" : "rgba(255, 255, 255, 0.1)"};
  border: none;
  color: #ffffff;
  padding: 0.5rem;
  border-radius: 0.25rem;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 0.8rem;

  &:hover {
    background: ${(props) =>
      props.danger ? "#dc2626" : "rgba(255, 255, 255, 0.2)"};
  }
`;

const FieldItemContent = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
`;

const FieldTypeSelect = styled.select`
  padding: 0.5rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid #333333;
  border-radius: 0.25rem;
  color: #ffffff;
  font-size: 0.9rem;

  &:focus {
    outline: none;
    border-color: #6366f1;
  }

  option {
    background: #1a1a1a;
    color: #ffffff;
  }
`;

const FieldCheckbox = styled.input`
  margin-right: 0.5rem;
`;

const FieldLabel = styled.label`
  color: #a1a1aa;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const OptionsList = styled.div`
  margin-top: 1rem;
`;

const OptionItem = styled.div`
  display: flex;
  gap: 0.5rem;
  align-items: center;
  margin-bottom: 0.5rem;
`;

const OptionInput = styled(Input)`
  flex: 1;
`;

const DragHandle = styled.div`
  cursor: move;
  color: #a1a1aa;
  padding: 0.25rem;
  border-radius: 0.25rem;
  transition: all 0.2s ease;

  &:hover {
    color: #6366f1;
    background: rgba(99, 102, 241, 0.1);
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

const LoadingMessage = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  color: #a1a1aa;
  font-size: 1.1rem;
`;

const ContactCMS = () => {
  const [contactCMSList, setContactCMSList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingContactCMS, setEditingContactCMS] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    subtitle: "",
    contactInfo: {
      email: { label: "Email", value: "", icon: "mail" },
      phone: { label: "Phone", value: "", icon: "phone" },
      location: { label: "Location", value: "", icon: "map-pin" },
      portfolio: {
        label: "Portfolio",
        value: "",
        icon: "briefcase",
        socialLinks: [],
      },
    },
    formConfig: {
      submitButtonText: "Send Message",
      successMessage: "Thank you for your message! I'll get back to you soon.",
      errorMessage:
        "Sorry, there was an error sending your message. Please try again.",
      fields: [
        {
          id: "name",
          name: "name",
          label: "Name",
          type: "text",
          placeholder: "Your Name",
          required: true,
          validation: { minLength: 2, maxLength: 50 },
          helpText: "Enter your full name",
          order: 1,
          isVisible: true,
        },
        {
          id: "email",
          name: "email",
          label: "Email",
          type: "email",
          placeholder: "your.email@example.com",
          required: true,
          validation: { minLength: 5, maxLength: 100 },
          helpText: "We'll never share your email",
          order: 2,
          isVisible: true,
        },
        {
          id: "subject",
          name: "subject",
          label: "Subject",
          type: "text",
          placeholder: "Project Discussion",
          required: true,
          validation: { minLength: 5, maxLength: 100 },
          helpText: "Brief description of your inquiry",
          order: 3,
          isVisible: true,
        },
        {
          id: "message",
          name: "message",
          label: "Message",
          type: "textarea",
          placeholder: "Tell me about your project...",
          required: true,
          validation: { minLength: 10, maxLength: 1000 },
          helpText: "Please provide details about your project",
          order: 4,
          isVisible: true,
        },
      ],
    },
    theme: {
      primaryColor: "#6366f1",
      secondaryColor: "#8b5cf6",
      backgroundColor: "rgba(26, 26, 26, 0.8)",
    },
    seo: {
      metaTitle: "",
      metaDescription: "",
    },
    isActive: false,
  });

  useEffect(() => {
    fetchContactCMSList();
  }, []);

  const fetchContactCMSList = async () => {
    try {
      setLoading(true);
      const response = await contactCMSAPI.getAll();
      setContactCMSList(response.data.contactCMS);
    } catch (error) {
      console.error("Error fetching contact CMS list:", error);
      toast.error("Failed to load contact CMS data");
    } finally {
      setLoading(false);
    }
  };

  const handleAddContactCMS = () => {
    setIsEditMode(false);
    setEditingContactCMS(null);
    setFormData({
      title: "",
      subtitle: "",
      contactInfo: {
        email: { label: "Email", value: "", icon: "mail" },
        phone: { label: "Phone", value: "", icon: "phone" },
        location: { label: "Location", value: "", icon: "map-pin" },
        portfolio: {
          label: "Portfolio",
          value: "",
          icon: "briefcase",
          socialLinks: [],
        },
      },
      formConfig: {
        submitButtonText: "Send Message",
        successMessage:
          "Thank you for your message! I'll get back to you soon.",
        errorMessage:
          "Sorry, there was an error sending your message. Please try again.",
        fields: [
          {
            id: "name",
            name: "name",
            label: "Name",
            type: "text",
            placeholder: "Your Name",
            required: true,
            validation: { minLength: 2, maxLength: 50 },
            helpText: "Enter your full name",
            order: 1,
            isVisible: true,
          },
          {
            id: "email",
            name: "email",
            label: "Email",
            type: "email",
            placeholder: "your.email@example.com",
            required: true,
            validation: { minLength: 5, maxLength: 100 },
            helpText: "We'll never share your email",
            order: 2,
            isVisible: true,
          },
          {
            id: "subject",
            name: "subject",
            label: "Subject",
            type: "text",
            placeholder: "Project Discussion",
            required: true,
            validation: { minLength: 5, maxLength: 100 },
            helpText: "Brief description of your inquiry",
            order: 3,
            isVisible: true,
          },
          {
            id: "message",
            name: "message",
            label: "Message",
            type: "textarea",
            placeholder: "Tell me about your project...",
            required: true,
            validation: { minLength: 10, maxLength: 1000 },
            helpText: "Please provide details about your project",
            order: 4,
            isVisible: true,
          },
        ],
      },
      theme: {
        primaryColor: "#6366f1",
        secondaryColor: "#8b5cf6",
        backgroundColor: "rgba(26, 26, 26, 0.8)",
      },
      seo: {
        metaTitle: "",
        metaDescription: "",
      },
      isActive: false,
    });
    setIsModalOpen(true);
  };

  const handleEditContactCMS = (contactCMS) => {
    setIsEditMode(true);
    setEditingContactCMS(contactCMS);
    setFormData(contactCMS);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setIsEditMode(false);
    setEditingContactCMS(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleContactInfoChange = (field, subField, value) => {
    setFormData((prev) => ({
      ...prev,
      contactInfo: {
        ...prev.contactInfo,
        [field]: {
          ...prev.contactInfo[field],
          [subField]: value,
        },
      },
    }));
  };

  const handleAddSocialLink = () => {
    setFormData((prev) => ({
      ...prev,
      contactInfo: {
        ...prev.contactInfo,
        portfolio: {
          ...prev.contactInfo.portfolio,
          socialLinks: [
            ...prev.contactInfo.portfolio.socialLinks,
            { platform: "", url: "", icon: "globe" },
          ],
        },
      },
    }));
  };

  const handleRemoveSocialLink = (index) => {
    setFormData((prev) => ({
      ...prev,
      contactInfo: {
        ...prev.contactInfo,
        portfolio: {
          ...prev.contactInfo.portfolio,
          socialLinks: prev.contactInfo.portfolio.socialLinks.filter(
            (_, i) => i !== index
          ),
        },
      },
    }));
  };

  const handleSocialLinkChange = (index, field, value) => {
    setFormData((prev) => ({
      ...prev,
      contactInfo: {
        ...prev.contactInfo,
        portfolio: {
          ...prev.contactInfo.portfolio,
          socialLinks: prev.contactInfo.portfolio.socialLinks.map((link, i) =>
            i === index ? { ...link, [field]: value } : link
          ),
        },
      },
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isEditMode && editingContactCMS) {
        await contactCMSAPI.update(editingContactCMS._id, formData);
        toast.success("Contact CMS updated successfully");
      } else {
        await contactCMSAPI.create(formData);
        toast.success("Contact CMS created successfully");
      }
      fetchContactCMSList();
      handleCloseModal();
    } catch (error) {
      console.error("Error saving contact CMS:", error);
      toast.error("Failed to save contact CMS");
    }
  };

  const handleActivate = async (id) => {
    try {
      await contactCMSAPI.activate(id);
      toast.success("Contact CMS activated successfully");
      fetchContactCMSList();
    } catch (error) {
      console.error("Error activating contact CMS:", error);
      toast.error("Failed to activate contact CMS");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this contact CMS?")) {
      try {
        await contactCMSAPI.delete(id);
        toast.success("Contact CMS deleted successfully");
        fetchContactCMSList();
      } catch (error) {
        console.error("Error deleting contact CMS:", error);
        toast.error("Failed to delete contact CMS");
      }
    }
  };

  // Field management functions
  const addFormField = () => {
    const newField = {
      id: `field_${Date.now()}`,
      name: `field_${Date.now()}`,
      label: "New Field",
      type: "text",
      placeholder: "",
      required: false,
      validation: { minLength: 0, maxLength: 1000 },
      helpText: "",
      order: formData.formConfig.fields.length + 1,
      isVisible: true,
      options: [],
    };

    setFormData((prev) => ({
      ...prev,
      formConfig: {
        ...prev.formConfig,
        fields: [...prev.formConfig.fields, newField],
      },
    }));
  };

  const updateFormField = (fieldIndex, fieldData) => {
    setFormData((prev) => ({
      ...prev,
      formConfig: {
        ...prev.formConfig,
        fields: prev.formConfig.fields.map((field, index) =>
          index === fieldIndex ? { ...field, ...fieldData } : field
        ),
      },
    }));
  };

  const removeFormField = (fieldIndex) => {
    setFormData((prev) => ({
      ...prev,
      formConfig: {
        ...prev.formConfig,
        fields: prev.formConfig.fields.filter(
          (_, index) => index !== fieldIndex
        ),
      },
    }));
  };

  const addFieldOption = (fieldIndex) => {
    const newOption = { value: "", label: "" };
    setFormData((prev) => ({
      ...prev,
      formConfig: {
        ...prev.formConfig,
        fields: prev.formConfig.fields.map((field, index) =>
          index === fieldIndex
            ? { ...field, options: [...field.options, newOption] }
            : field
        ),
      },
    }));
  };

  const updateFieldOption = (fieldIndex, optionIndex, optionData) => {
    setFormData((prev) => ({
      ...prev,
      formConfig: {
        ...prev.formConfig,
        fields: prev.formConfig.fields.map((field, index) =>
          index === fieldIndex
            ? {
                ...field,
                options: field.options.map((option, optIndex) =>
                  optIndex === optionIndex
                    ? { ...option, ...optionData }
                    : option
                ),
              }
            : field
        ),
      },
    }));
  };

  const removeFieldOption = (fieldIndex, optionIndex) => {
    setFormData((prev) => ({
      ...prev,
      formConfig: {
        ...prev.formConfig,
        fields: prev.formConfig.fields.map((field, index) =>
          index === fieldIndex
            ? {
                ...field,
                options: field.options.filter(
                  (_, optIndex) => optIndex !== optionIndex
                ),
              }
            : field
        ),
      },
    }));
  };

  const moveField = (fieldIndex, direction) => {
    const fields = [...formData.formConfig.fields];
    const newIndex = fieldIndex + direction;

    if (newIndex >= 0 && newIndex < fields.length) {
      [fields[fieldIndex], fields[newIndex]] = [
        fields[newIndex],
        fields[fieldIndex],
      ];

      // Update order values
      fields.forEach((field, index) => {
        field.order = index + 1;
      });

      setFormData((prev) => ({
        ...prev,
        formConfig: {
          ...prev.formConfig,
          fields,
        },
      }));
    }
  };

  const getFieldTypeIcon = (type) => {
    const icons = {
      text: "📝",
      email: "📧",
      tel: "📞",
      url: "🔗",
      textarea: "📄",
      select: "📋",
      radio: "🔘",
      checkbox: "☑️",
      number: "🔢",
      date: "📅",
      time: "⏰",
      file: "📎",
    };
    return icons[type] || "📝";
  };

  const getIcon = (iconName) => {
    const icons = {
      mail: <FiMail />,
      phone: <FiPhone />,
      "map-pin": <FiMapPin />,
      briefcase: <FiBriefcase />,
      globe: <FiGlobe />,
      github: <FiGithub />,
      linkedin: <FiLinkedin />,
      twitter: <FiTwitter />,
      instagram: <FiInstagram />,
    };
    return icons[iconName] || <FiGlobe />;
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
        <Title>
          <FiMail />
          Contact CMS
        </Title>
        <AddButton
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleAddContactCMS}
        >
          <FiPlus />
          Add Contact CMS
        </AddButton>
      </Header>

      {loading ? (
        <LoadingMessage>Loading contact CMS data...</LoadingMessage>
      ) : contactCMSList.length === 0 ? (
        <EmptyState>
          <h3>No Contact CMS found</h3>
          <p>Get started by creating your first contact CMS configuration</p>
        </EmptyState>
      ) : (
        <ContactCMSList>
          {contactCMSList.map((contactCMS, index) => (
            <ContactCMSCard
              key={contactCMS._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              {contactCMS.isActive && (
                <ActiveBadge>
                  <FiCheck />
                  Active
                </ActiveBadge>
              )}

              <CardHeader>
                <CardTitle>{contactCMS.title}</CardTitle>
                <CardSubtitle>{contactCMS.subtitle}</CardSubtitle>
              </CardHeader>

              <ContactInfo>
                <ContactItem>
                  <ContactIcon>
                    {getIcon(contactCMS.contactInfo.email.icon)}
                  </ContactIcon>
                  <ContactValue>
                    {contactCMS.contactInfo.email.value}
                  </ContactValue>
                </ContactItem>
                <ContactItem>
                  <ContactIcon>
                    {getIcon(contactCMS.contactInfo.phone.icon)}
                  </ContactIcon>
                  <ContactValue>
                    {contactCMS.contactInfo.phone.value}
                  </ContactValue>
                </ContactItem>
                <ContactItem>
                  <ContactIcon>
                    {getIcon(contactCMS.contactInfo.location.icon)}
                  </ContactIcon>
                  <ContactValue>
                    {contactCMS.contactInfo.location.value}
                  </ContactValue>
                </ContactItem>
                <ContactItem>
                  <ContactIcon>
                    {getIcon(contactCMS.contactInfo.portfolio.icon)}
                  </ContactIcon>
                  <ContactValue>
                    {contactCMS.contactInfo.portfolio.value}
                  </ContactValue>
                </ContactItem>
              </ContactInfo>

              <CardActions>
                <ActionButton onClick={() => handleEditContactCMS(contactCMS)}>
                  <FiEdit />
                  Edit
                </ActionButton>
                {!contactCMS.isActive && (
                  <ActionButton
                    $primary
                    onClick={() => handleActivate(contactCMS._id)}
                  >
                    <FiCheck />
                    Activate
                  </ActionButton>
                )}
                <ActionButton
                  className="delete"
                  onClick={() => handleDelete(contactCMS._id)}
                >
                  <FiTrash2 />
                  Delete
                </ActionButton>
              </CardActions>
            </ContactCMSCard>
          ))}
        </ContactCMSList>
      )}

      {/* Modal */}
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
                  {isEditMode ? "Edit Contact CMS" : "Add Contact CMS"}
                </ModalTitle>
                <CloseButton onClick={handleCloseModal}>
                  <FiX />
                </CloseButton>
              </ModalHeader>

              <ModalBody>
                <Form onSubmit={handleSubmit}>
                  <FormGroup>
                    <Label>Title *</Label>
                    <Input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      placeholder="Get In Touch"
                      required
                    />
                  </FormGroup>

                  <FormGroup>
                    <Label>Subtitle *</Label>
                    <Input
                      type="text"
                      name="subtitle"
                      value={formData.subtitle}
                      onChange={handleInputChange}
                      placeholder="Ready to work together? Let's discuss your next project"
                      required
                    />
                  </FormGroup>

                  <ContactInfoSection>
                    <SectionTitle>Contact Information</SectionTitle>
                    <ContactInfoGrid>
                      <FormGroup>
                        <Label>Email *</Label>
                        <Input
                          type="email"
                          value={formData.contactInfo.email.value}
                          onChange={(e) =>
                            handleContactInfoChange(
                              "email",
                              "value",
                              e.target.value
                            )
                          }
                          placeholder="your.email@example.com"
                          required
                        />
                      </FormGroup>

                      <FormGroup>
                        <Label>Phone *</Label>
                        <Input
                          type="tel"
                          value={formData.contactInfo.phone.value}
                          onChange={(e) =>
                            handleContactInfoChange(
                              "phone",
                              "value",
                              e.target.value
                            )
                          }
                          placeholder="+1 234 567 8900"
                          required
                        />
                      </FormGroup>

                      <FormGroup>
                        <Label>Location *</Label>
                        <Input
                          type="text"
                          value={formData.contactInfo.location.value}
                          onChange={(e) =>
                            handleContactInfoChange(
                              "location",
                              "value",
                              e.target.value
                            )
                          }
                          placeholder="Your City, Country"
                          required
                        />
                      </FormGroup>

                      <FormGroup>
                        <Label>Portfolio URL *</Label>
                        <Input
                          type="url"
                          value={formData.contactInfo.portfolio.value}
                          onChange={(e) =>
                            handleContactInfoChange(
                              "portfolio",
                              "value",
                              e.target.value
                            )
                          }
                          placeholder="https://yourportfolio.com"
                          required
                        />
                      </FormGroup>
                    </ContactInfoGrid>

                    <SocialLinksSection>
                      <Label>Social Links</Label>
                      {formData.contactInfo.portfolio.socialLinks.map(
                        (link, index) => (
                          <SocialLinkItem key={index}>
                            <Input
                              type="text"
                              placeholder="Platform (e.g., GitHub)"
                              value={link.platform}
                              onChange={(e) =>
                                handleSocialLinkChange(
                                  index,
                                  "platform",
                                  e.target.value
                                )
                              }
                            />
                            <Input
                              type="url"
                              placeholder="URL"
                              value={link.url}
                              onChange={(e) =>
                                handleSocialLinkChange(
                                  index,
                                  "url",
                                  e.target.value
                                )
                              }
                            />
                            <Input
                              type="text"
                              placeholder="Icon (e.g., github)"
                              value={link.icon}
                              onChange={(e) =>
                                handleSocialLinkChange(
                                  index,
                                  "icon",
                                  e.target.value
                                )
                              }
                            />
                            <RemoveButton
                              type="button"
                              onClick={() => handleRemoveSocialLink(index)}
                            >
                              <FiX />
                            </RemoveButton>
                          </SocialLinkItem>
                        )
                      )}
                      <AddSocialButton
                        type="button"
                        onClick={handleAddSocialLink}
                      >
                        <FiPlus />
                        Add Social Link
                      </AddSocialButton>
                    </SocialLinksSection>
                  </ContactInfoSection>

                  <ContactInfoSection>
                    <SectionTitle>Form Configuration</SectionTitle>
                    <FormGroup>
                      <Label>Submit Button Text</Label>
                      <Input
                        type="text"
                        value={formData.formConfig.submitButtonText}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            formConfig: {
                              ...prev.formConfig,
                              submitButtonText: e.target.value,
                            },
                          }))
                        }
                        placeholder="Send Message"
                      />
                    </FormGroup>

                    <FormGroup>
                      <Label>Success Message</Label>
                      <TextArea
                        value={formData.formConfig.successMessage}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            formConfig: {
                              ...prev.formConfig,
                              successMessage: e.target.value,
                            },
                          }))
                        }
                        placeholder="Thank you for your message! I'll get back to you soon."
                      />
                    </FormGroup>

                    <FormGroup>
                      <Label>Error Message</Label>
                      <TextArea
                        value={formData.formConfig.errorMessage}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            formConfig: {
                              ...prev.formConfig,
                              errorMessage: e.target.value,
                            },
                          }))
                        }
                        placeholder="Sorry, there was an error sending your message. Please try again."
                      />
                    </FormGroup>
                  </ContactInfoSection>

                  {/* Dynamic Form Field Builder */}
                  <FormFieldBuilder>
                    <FieldBuilderHeader>
                      <FieldBuilderTitle>Form Fields</FieldBuilderTitle>
                      <AddFieldButton onClick={addFormField}>
                        <FiPlus />
                        Add Field
                      </AddFieldButton>
                    </FieldBuilderHeader>

                    <FieldList>
                      {formData.formConfig.fields
                        .sort((a, b) => a.order - b.order)
                        .map((field, fieldIndex) => (
                          <FieldItem key={field.id}>
                            <FieldItemHeader>
                              <FieldItemTitle>
                                <DragHandle>⋮⋮</DragHandle>
                                {getFieldTypeIcon(field.type)} {field.label}
                                {field.required && (
                                  <span style={{ color: "#ef4444" }}> *</span>
                                )}
                              </FieldItemTitle>
                              <FieldItemActions>
                                <FieldActionButton
                                  onClick={() => moveField(fieldIndex, -1)}
                                  disabled={fieldIndex === 0}
                                >
                                  ↑
                                </FieldActionButton>
                                <FieldActionButton
                                  onClick={() => moveField(fieldIndex, 1)}
                                  disabled={
                                    fieldIndex ===
                                    formData.formConfig.fields.length - 1
                                  }
                                >
                                  ↓
                                </FieldActionButton>
                                <FieldActionButton
                                  danger
                                  onClick={() => removeFormField(fieldIndex)}
                                >
                                  <FiTrash2 />
                                </FieldActionButton>
                              </FieldItemActions>
                            </FieldItemHeader>

                            <FieldItemContent>
                              <FormGroup>
                                <Label>Field Label *</Label>
                                <Input
                                  type="text"
                                  value={field.label}
                                  onChange={(e) =>
                                    updateFormField(fieldIndex, {
                                      label: e.target.value,
                                    })
                                  }
                                  placeholder="Field Label"
                                />
                              </FormGroup>

                              <FormGroup>
                                <Label>Field Name *</Label>
                                <Input
                                  type="text"
                                  value={field.name}
                                  onChange={(e) =>
                                    updateFormField(fieldIndex, {
                                      name: e.target.value,
                                    })
                                  }
                                  placeholder="field_name"
                                />
                              </FormGroup>

                              <FormGroup>
                                <Label>Field Type *</Label>
                                <FieldTypeSelect
                                  value={field.type}
                                  onChange={(e) =>
                                    updateFormField(fieldIndex, {
                                      type: e.target.value,
                                    })
                                  }
                                >
                                  <option value="text">Text Input</option>
                                  <option value="email">Email</option>
                                  <option value="tel">Phone</option>
                                  <option value="url">URL</option>
                                  <option value="textarea">Textarea</option>
                                  <option value="select">
                                    Select Dropdown
                                  </option>
                                  <option value="radio">Radio Buttons</option>
                                  <option value="checkbox">Checkbox</option>
                                  <option value="number">Number</option>
                                  <option value="date">Date</option>
                                  <option value="time">Time</option>
                                  <option value="file">File Upload</option>
                                </FieldTypeSelect>
                              </FormGroup>

                              <FormGroup>
                                <Label>Placeholder</Label>
                                <Input
                                  type="text"
                                  value={field.placeholder}
                                  onChange={(e) =>
                                    updateFormField(fieldIndex, {
                                      placeholder: e.target.value,
                                    })
                                  }
                                  placeholder="Enter placeholder text"
                                />
                              </FormGroup>

                              <FormGroup>
                                <FieldLabel>
                                  <FieldCheckbox
                                    type="checkbox"
                                    checked={field.required}
                                    onChange={(e) =>
                                      updateFormField(fieldIndex, {
                                        required: e.target.checked,
                                      })
                                    }
                                  />
                                  Required Field
                                </FieldLabel>
                              </FormGroup>

                              <FormGroup>
                                <FieldLabel>
                                  <FieldCheckbox
                                    type="checkbox"
                                    checked={field.isVisible}
                                    onChange={(e) =>
                                      updateFormField(fieldIndex, {
                                        isVisible: e.target.checked,
                                      })
                                    }
                                  />
                                  Visible
                                </FieldLabel>
                              </FormGroup>

                              <FormGroup>
                                <Label>Help Text</Label>
                                <Input
                                  type="text"
                                  value={field.helpText}
                                  onChange={(e) =>
                                    updateFormField(fieldIndex, {
                                      helpText: e.target.value,
                                    })
                                  }
                                  placeholder="Help text for users"
                                />
                              </FormGroup>

                              {/* Validation Rules */}
                              <FormGroup>
                                <Label>Min Length</Label>
                                <Input
                                  type="number"
                                  value={field.validation.minLength || 0}
                                  onChange={(e) =>
                                    updateFormField(fieldIndex, {
                                      validation: {
                                        ...field.validation,
                                        minLength:
                                          parseInt(e.target.value) || 0,
                                      },
                                    })
                                  }
                                  min="0"
                                />
                              </FormGroup>

                              <FormGroup>
                                <Label>Max Length</Label>
                                <Input
                                  type="number"
                                  value={field.validation.maxLength || 1000}
                                  onChange={(e) =>
                                    updateFormField(fieldIndex, {
                                      validation: {
                                        ...field.validation,
                                        maxLength:
                                          parseInt(e.target.value) || 1000,
                                      },
                                    })
                                  }
                                  min="1"
                                />
                              </FormGroup>

                              {/* Options for select, radio, checkbox */}
                              {(field.type === "select" ||
                                field.type === "radio" ||
                                field.type === "checkbox") && (
                                <OptionsList>
                                  <Label>Options</Label>
                                  {field.options.map((option, optionIndex) => (
                                    <OptionItem key={optionIndex}>
                                      <OptionInput
                                        type="text"
                                        placeholder="Option Value"
                                        value={option.value}
                                        onChange={(e) =>
                                          updateFieldOption(
                                            fieldIndex,
                                            optionIndex,
                                            {
                                              value: e.target.value,
                                            }
                                          )
                                        }
                                      />
                                      <OptionInput
                                        type="text"
                                        placeholder="Option Label"
                                        value={option.label}
                                        onChange={(e) =>
                                          updateFieldOption(
                                            fieldIndex,
                                            optionIndex,
                                            {
                                              label: e.target.value,
                                            }
                                          )
                                        }
                                      />
                                      <FieldActionButton
                                        danger
                                        onClick={() =>
                                          removeFieldOption(
                                            fieldIndex,
                                            optionIndex
                                          )
                                        }
                                      >
                                        <FiX />
                                      </FieldActionButton>
                                    </OptionItem>
                                  ))}
                                  <AddSocialButton
                                    type="button"
                                    onClick={() => addFieldOption(fieldIndex)}
                                  >
                                    <FiPlus />
                                    Add Option
                                  </AddSocialButton>
                                </OptionsList>
                              )}
                            </FieldItemContent>
                          </FieldItem>
                        ))}
                    </FieldList>
                  </FormFieldBuilder>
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
                  {isEditMode ? "Update" : "Create"}
                </Button>
              </ModalFooter>
            </ModalContent>
          </ModalOverlay>
        )}
      </AnimatePresence>
    </Container>
  );
};

export default ContactCMS;
