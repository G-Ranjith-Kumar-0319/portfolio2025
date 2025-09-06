import React, { useRef, useState, useEffect, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import styled from "styled-components";
import { publicAPI } from "../services/api";
import toast from "react-hot-toast";

const ContactSection = styled.section`
  padding: 5rem 0;
  position: relative;
  background: linear-gradient(
    135deg,
    rgba(139, 92, 246, 0.05),
    rgba(236, 72, 153, 0.05)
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
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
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

const ContactContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: start;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const ContactCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 2rem;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 1.5rem;

  &:hover {
    transform: translateY(-5px);
    border-color: #8b5cf6;
    box-shadow: 0 20px 40px rgba(139, 92, 246, 0.2);
  }
`;

const ContactIcon = styled.div`
  font-size: 2rem;
  color: #8b5cf6;
  flex-shrink: 0;
`;

const ContactCardContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  flex: 1;
`;

const ContactTitle = styled.h3`
  font-size: 1.3rem;
  font-weight: 700;
  color: #ffffff;
  margin: 0;
`;

const ContactText = styled.p`
  font-size: 1rem;
  color: #a1a1aa;
  line-height: 1.6;
`;

const ContactLink = styled.a`
  color: #8b5cf6;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.3s ease;

  &:hover {
    color: #ec4899;
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
`;

const SocialLink = styled(motion.a)`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: rgba(139, 92, 246, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: #8b5cf6;
  text-decoration: none;
  transition: all 0.3s ease;

  &:hover {
    background: linear-gradient(135deg, #8b5cf6, #ec4899);
    color: #ffffff;
    transform: translateY(-3px);
  }
`;

const ContactForm = styled(motion.form)`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 2rem;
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
  padding: 1rem;
  border: 2px solid rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.05);
  color: #ffffff;
  font-size: 1rem;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: #8b5cf6;
    box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.1);
  }

  &::placeholder {
    color: #a1a1aa;
  }
`;

const TextArea = styled.textarea`
  padding: 1rem;
  border: 2px solid rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.05);
  color: #ffffff;
  font-size: 1rem;
  min-height: 120px;
  resize: vertical;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: #8b5cf6;
    box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.1);
  }

  &::placeholder {
    color: #a1a1aa;
  }
`;

const SubmitButton = styled(motion.button)`
  padding: 1rem 2rem;
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
  color: #ffffff;
  border: none;
  border-radius: 10px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(139, 92, 246, 0.3);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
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

const FieldTypeSelect = styled.select`
  padding: 0.75rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid #333333;
  border-radius: 0.5rem;
  color: #ffffff;
  font-size: 0.9rem;
  transition: all 0.2s ease;
  width: 100%;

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
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
  border-radius: 50%;
  opacity: 0.1;

  &.shape-1 {
    width: 100px;
    height: 100px;
    top: 20%;
    right: 10%;
  }

  &.shape-2 {
    width: 80px;
    height: 80px;
    bottom: 30%;
    left: 5%;
  }

  &.shape-3 {
    width: 60px;
    height: 60px;
    top: 60%;
    right: 15%;
  }
`;

const Footer = styled.footer`
  text-align: center;
  padding: 2rem 0;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  margin-top: 3rem;
`;

const FooterText = styled.p`
  color: #a1a1aa;
  font-size: 0.9rem;
`;

const FooterLink = styled.a`
  color: #8b5cf6;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.3s ease;

  &:hover {
    color: #ec4899;
  }
`;

function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.2 });
  const [contactCMS, setContactCMS] = useState(null);
  const [formData, setFormData] = useState({});
  const [fieldErrors, setFieldErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);

  const initializeFormData = (cms) => {
    const initialData = {};
    if (cms?.formConfig?.fields) {
      cms.formConfig.fields.forEach((field) => {
        if (field.isVisible) {
          initialData[field.name] = field.type === "checkbox" ? false : "";
        }
      });
    }
    setFormData(initialData);
  };

  const fetchContactCMS = useCallback(async () => {
    try {
      const response = await publicAPI.getContactCMS();
      setContactCMS(response.data.contactCMS);
      // Initialize form data based on CMS fields
      initializeFormData(response.data.contactCMS);
    } catch (error) {
      console.error("Error fetching contact CMS:", error);
      // Set default values if API fails
      const defaultCMS = {
        title: "Get In Touch",
        subtitle: "Ready to work together? Let's discuss your next project",
        contactInfo: {
          email: { value: "ranjug0319@gmail.com", label: "Email" },
          phone: { value: "+91 8105195411", label: "Phone" },
          location: { value: "India", label: "Location" },
          portfolio: {
            value: "ranjuprofile.wordpress.com",
            label: "Portfolio",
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
      };
      setContactCMS(defaultCMS);
      initializeFormData(defaultCMS);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchContactCMS();
  }, [fetchContactCMS]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === "checkbox" ? checked : value;

    setFormData((prev) => ({
      ...prev,
      [name]: fieldValue,
    }));

    // Clear field error when user starts typing
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateField = (field, value) => {
    const errors = [];

    if (
      field.required &&
      (!value || (typeof value === "string" && value.trim() === ""))
    ) {
      errors.push(`${field.label} is required`);
    }

    if (value && field.validation) {
      if (
        field.validation.minLength &&
        value.length < field.validation.minLength
      ) {
        errors.push(
          `${field.label} must be at least ${field.validation.minLength} characters`
        );
      }
      if (
        field.validation.maxLength &&
        value.length > field.validation.maxLength
      ) {
        errors.push(
          `${field.label} must be no more than ${field.validation.maxLength} characters`
        );
      }
      if (
        field.validation.pattern &&
        !new RegExp(field.validation.pattern).test(value)
      ) {
        errors.push(`${field.label} format is invalid`);
      }
      if (
        field.type === "email" &&
        value &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
      ) {
        errors.push("Please enter a valid email address");
      }
    }

    return errors[0] || "";
  };

  const validateForm = () => {
    const errors = {};
    let isValid = true;

    if (contactCMS?.formConfig?.fields) {
      contactCMS.formConfig.fields.forEach((field) => {
        if (field.isVisible) {
          const fieldError = validateField(field, formData[field.name]);
          if (fieldError) {
            errors[field.name] = fieldError;
            isValid = false;
          }
        }
      });
    }

    setFieldErrors(errors);
    return isValid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Please fix the errors below");
      return;
    }

    setIsSubmitting(true);

    try {
      // Submit to API
      const response = await publicAPI.submitContact(formData);

      // Reset form data
      const resetData = {};
      if (contactCMS?.formConfig?.fields) {
        contactCMS.formConfig.fields.forEach((field) => {
          if (field.isVisible) {
            resetData[field.name] = field.type === "checkbox" ? false : "";
          }
        });
      }
      setFormData(resetData);
      setFieldErrors({});

      // Show success message
      toast.success(
        response.data?.message ||
          contactCMS?.formConfig?.successMessage ||
          "Thank you for your message! I'll get back to you soon."
      );
    } catch (error) {
      console.error("Error submitting contact form:", error);

      // Handle server-side validation errors
      if (
        error.response?.data?.errors &&
        Array.isArray(error.response.data.errors)
      ) {
        const serverErrors = {};
        error.response.data.errors.forEach((err) => {
          serverErrors[err.field] = err.message;
        });
        setFieldErrors(serverErrors);
        toast.error("Please fix the validation errors below");
      } else {
        toast.error(
          error.response?.data?.message ||
            contactCMS?.formConfig?.errorMessage ||
            "Sorry, there was an error sending your message. Please try again."
        );
      }
    } finally {
      setIsSubmitting(false);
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
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  if (loading) {
    return (
      <ContactSection id="contact" ref={ref}>
        <Container>
          <LoadingSpinner>
            <div className="spinner" />
          </LoadingSpinner>
        </Container>
      </ContactSection>
    );
  }

  return (
    <ContactSection id="contact" ref={ref}>
      <Container>
        <SectionHeader
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <SectionTitle variants={itemVariants}>
            {contactCMS?.title || "Get In Touch"}
          </SectionTitle>
          <SectionSubtitle variants={itemVariants}>
            {contactCMS?.subtitle ||
              "Ready to work together? Let's discuss your next project"}
          </SectionSubtitle>
        </SectionHeader>

        <ContactContent>
          <ContactInfo>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
            >
              <ContactCard
                variants={cardVariants}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <ContactIcon>📧</ContactIcon>
                <ContactCardContent>
                  <ContactTitle>
                    {contactCMS?.contactInfo?.email?.label || "Email"}
                  </ContactTitle>
                  <ContactText>
                    <ContactLink
                      href={`mailto:${
                        contactCMS?.contactInfo?.email?.value ||
                        "ranjug0319@gmail.com"
                      }`}
                    >
                      {contactCMS?.contactInfo?.email?.value ||
                        "ranjug0319@gmail.com"}
                    </ContactLink>
                  </ContactText>
                </ContactCardContent>
              </ContactCard>

              <ContactCard
                variants={cardVariants}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <ContactIcon>📱</ContactIcon>
                <ContactCardContent>
                  <ContactTitle>
                    {contactCMS?.contactInfo?.phone?.label || "Phone"}
                  </ContactTitle>
                  <ContactText>
                    <ContactLink
                      href={`tel:${
                        contactCMS?.contactInfo?.phone?.value || "+918105195411"
                      }`}
                    >
                      {contactCMS?.contactInfo?.phone?.value ||
                        "+91 8105195411"}
                    </ContactLink>
                  </ContactText>
                </ContactCardContent>
              </ContactCard>

              <ContactCard
                variants={cardVariants}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <ContactIcon>🌍</ContactIcon>
                <ContactCardContent>
                  <ContactTitle>
                    {contactCMS?.contactInfo?.location?.label || "Location"}
                  </ContactTitle>
                  <ContactText>
                    {contactCMS?.contactInfo?.location?.value || "India"}
                  </ContactText>
                </ContactCardContent>
              </ContactCard>

              <ContactCard
                variants={cardVariants}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <ContactIcon>💼</ContactIcon>
                <ContactCardContent>
                  <ContactTitle>
                    {contactCMS?.contactInfo?.portfolio?.label || "Portfolio"}
                  </ContactTitle>
                  <ContactText>
                    <ContactLink
                      href={
                        contactCMS?.contactInfo?.portfolio?.value ||
                        "https://ranjuprofile.wordpress.com"
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {contactCMS?.contactInfo?.portfolio?.value ||
                        "ranjuprofile.wordpress.com"}
                    </ContactLink>
                  </ContactText>
                  <SocialLinks>
                    <SocialLink
                      href="https://github.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      📚
                    </SocialLink>
                    <SocialLink
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      💼
                    </SocialLink>
                    <SocialLink
                      href="https://twitter.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      🐦
                    </SocialLink>
                  </SocialLinks>
                </ContactCardContent>
              </ContactCard>
            </motion.div>
          </ContactInfo>

          <ContactForm
            variants={cardVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            transition={{ delay: 0.3 }}
            onSubmit={handleSubmit}
            whileHover={{ scale: 1.01 }}
          >
            {contactCMS?.formConfig?.fields
              ?.filter((field) => field.isVisible)
              .sort((a, b) => a.order - b.order)
              .map((field) => (
                <FormGroup key={field.id}>
                  <Label htmlFor={field.name}>
                    {field.label}
                    {field.required && (
                      <span style={{ color: "#ef4444" }}> *</span>
                    )}
                  </Label>

                  {field.type === "textarea" ? (
                    <TextArea
                      id={field.name}
                      name={field.name}
                      value={formData[field.name] || ""}
                      onChange={handleInputChange}
                      placeholder={field.placeholder}
                      required={field.required}
                      minLength={field.validation?.minLength}
                      maxLength={field.validation?.maxLength}
                      style={{
                        borderColor: fieldErrors[field.name]
                          ? "#ef4444"
                          : "#333333",
                      }}
                    />
                  ) : field.type === "select" ? (
                    <FieldTypeSelect
                      id={field.name}
                      name={field.name}
                      value={formData[field.name] || ""}
                      onChange={handleInputChange}
                      required={field.required}
                      style={{
                        borderColor: fieldErrors[field.name]
                          ? "#ef4444"
                          : "#333333",
                      }}
                    >
                      <option value="">Select an option</option>
                      {field.options?.map((option, index) => (
                        <option key={index} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </FieldTypeSelect>
                  ) : field.type === "radio" ? (
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.5rem",
                      }}
                    >
                      {field.options?.map((option, index) => (
                        <label
                          key={index}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",
                            color: "#a1a1aa",
                          }}
                        >
                          <input
                            type="radio"
                            name={field.name}
                            value={option.value}
                            checked={formData[field.name] === option.value}
                            onChange={handleInputChange}
                            required={field.required}
                          />
                          {option.label}
                        </label>
                      ))}
                    </div>
                  ) : field.type === "checkbox" ? (
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.5rem",
                      }}
                    >
                      {field.options?.length > 0 ? (
                        field.options.map((option, index) => (
                          <label
                            key={index}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "0.5rem",
                              color: "#a1a1aa",
                            }}
                          >
                            <input
                              type="checkbox"
                              name={`${field.name}_${index}`}
                              value={option.value}
                              checked={
                                formData[`${field.name}_${index}`] || false
                              }
                              onChange={handleInputChange}
                            />
                            {option.label}
                          </label>
                        ))
                      ) : (
                        <label
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",
                            color: "#a1a1aa",
                          }}
                        >
                          <input
                            type="checkbox"
                            name={field.name}
                            checked={formData[field.name] || false}
                            onChange={handleInputChange}
                            required={field.required}
                          />
                          {field.label}
                        </label>
                      )}
                    </div>
                  ) : (
                    <Input
                      type={field.type}
                      id={field.name}
                      name={field.name}
                      value={formData[field.name] || ""}
                      onChange={handleInputChange}
                      placeholder={field.placeholder}
                      required={field.required}
                      minLength={field.validation?.minLength}
                      maxLength={field.validation?.maxLength}
                      min={field.validation?.min}
                      max={field.validation?.max}
                      step={field.validation?.step}
                      style={{
                        borderColor: fieldErrors[field.name]
                          ? "#ef4444"
                          : "#333333",
                      }}
                    />
                  )}

                  {field.helpText && (
                    <div
                      style={{
                        fontSize: "0.8rem",
                        color: "#6b7280",
                        marginTop: "0.25rem",
                      }}
                    >
                      {field.helpText}
                    </div>
                  )}

                  {fieldErrors[field.name] && (
                    <div
                      style={{
                        fontSize: "0.8rem",
                        color: "#ef4444",
                        marginTop: "0.25rem",
                      }}
                    >
                      {fieldErrors[field.name]}
                    </div>
                  )}
                </FormGroup>
              ))}

            <SubmitButton
              type="submit"
              disabled={isSubmitting}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isSubmitting ? (
                <>
                  <span>⏳</span>
                  Sending...
                </>
              ) : (
                <>
                  <span>📤</span>
                  {contactCMS?.formConfig?.submitButtonText || "Send Message"}
                </>
              )}
            </SubmitButton>
          </ContactForm>
        </ContactContent>

        <Footer>
          <FooterText>
            © 2024 Ranjith Kumar G. All rights reserved. Built with React and
            lots of ☕
          </FooterText>
        </Footer>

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
    </ContactSection>
  );
}

export default Contact;
