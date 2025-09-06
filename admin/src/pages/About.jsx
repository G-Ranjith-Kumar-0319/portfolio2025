import React, { useState, useEffect, useRef } from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import {
  FiUser,
  FiSave,
  FiUpload,
  FiPlus,
  FiTrash2,
  FiX,
  FiCamera,
} from "react-icons/fi";
import { aboutAPI } from "../services/api";
import toast from "react-hot-toast";

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

const Header = styled.div`
  margin-bottom: 2rem;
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

const FormContainer = styled.div`
  background: rgba(26, 26, 26, 0.8);
  backdrop-filter: blur(20px);
  border: 1px solid #333333;
  border-radius: 1rem;
  padding: 2rem;
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  margin-bottom: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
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

const FullWidthGroup = styled(FormGroup)`
  grid-column: 1 / -1;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
`;

const StatGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const SocialLinksGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-bottom: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const LanguagesSection = styled.div`
  margin-bottom: 2rem;
`;

const LanguagesList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.5rem;
`;

const LanguageTag = styled.div`
  background: rgba(99, 102, 241, 0.1);
  border: 1px solid #6366f1;
  border-radius: 0.5rem;
  padding: 0.5rem 1rem;
  color: #ffffff;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const LanguageInput = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-top: 0.5rem;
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
  font-size: 1.1rem;
  padding: 1rem 2rem;

  &:hover {
    background: #059669;
  }
`;

// Image Upload Components
const ImageUploadContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const ImagePreview = styled.div`
  position: relative;
  width: 200px;
  height: 200px;
  border-radius: 1rem;
  overflow: hidden;
  border: 2px solid #333333;
  background: rgba(255, 255, 255, 0.05);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
`;

const PreviewImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const ImagePlaceholder = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #a1a1aa;
  text-align: center;
  padding: 2rem;
`;

const UploadButton = styled.label`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  color: #ffffff;
  border: none;
  border-radius: 0.5rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  width: fit-content;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(99, 102, 241, 0.3);
  }
`;

const FileInput = styled.input`
  display: none;
`;

const ImageActions = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-top: 0.5rem;
`;

const ActionButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: ${(props) =>
    props.$danger ? "#ef4444" : "rgba(255, 255, 255, 0.1)"};
  color: #ffffff;
  border: 1px solid ${(props) => (props.$danger ? "#ef4444" : "#333333")};
  border-radius: 0.5rem;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: ${(props) =>
      props.$danger ? "#dc2626" : "rgba(255, 255, 255, 0.2)"};
    transform: translateY(-1px);
  }
`;

const ImageUrlInput = styled.div`
  display: flex;
  gap: 0.5rem;
  align-items: center;
`;

const UrlInput = styled.input`
  flex: 1;
  padding: 0.75rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid ${(props) => (props.$isValid ? "#10b981" : "#333333")};
  border-radius: 0.5rem;
  color: #ffffff;
  font-size: 0.9rem;

  &:focus {
    outline: none;
    border-color: ${(props) => (props.$isValid ? "#10b981" : "#6366f1")};
  }

  &::placeholder {
    color: #6b7280;
  }
`;

const UrlButton = styled.button`
  padding: 0.75rem 1rem;
  background: #6366f1;
  color: #ffffff;
  border: none;
  border-radius: 0.5rem;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: #5b5bd6;
    transform: translateY(-1px);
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

const About = () => {
  const [formData, setFormData] = useState({
    name: "",
    title: "",
    greeting: "",
    description: "",
    bio: "",
    profileImage: "",
    email: "",
    phone: "",
    location: "",
    experience: "",
    languages: [],
    stats: {
      yearsExperience: 0,
      projectsCompleted: 0,
      technologies: 0,
      clientSatisfaction: "100%",
    },
    socialLinks: {
      github: "",
      linkedin: "",
      twitter: "",
      portfolio: "",
    },
  });
  const [newLanguage, setNewLanguage] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [imageUrl, setImageUrl] = useState("");
  const [isUrlValid, setIsUrlValid] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    fetchAboutData();
  }, []);

  const fetchAboutData = async () => {
    try {
      setLoading(true);
      const response = await aboutAPI.get();
      if (response.data.about) {
        setFormData(response.data.about);
        // Set image preview if profile image exists
        if (response.data.about.profileImage) {
          setImagePreview(response.data.about.profileImage);
          setImageUrl(response?.data?.about?.profileImage);
          setIsUrlValid(true);
        }
      }
    } catch (error) {
      console.error("Error fetching about data:", error);
      toast.error("Failed to load about data");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type } = e.target;
    const processedValue = type === "number" ? Number(value) : value;

    if (name.includes(".")) {
      const [parent, child] = name.split(".");
      setFormData((prev) => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: processedValue,
        },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: processedValue,
      }));
    }
  };

  const handleLanguageAdd = () => {
    if (
      newLanguage.trim() &&
      !formData.languages.includes(newLanguage.trim())
    ) {
      setFormData((prev) => ({
        ...prev,
        languages: [...prev.languages, newLanguage.trim()],
      }));
      setNewLanguage("");
    }
  };

  const handleLanguageRemove = (language) => {
    setFormData((prev) => ({
      ...prev,
      languages: prev.languages.filter((lang) => lang !== language),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate required fields
    if (!formData.profileImage) {
      toast.error("Please upload an image or enter an image URL");
      return;
    }

    // Check for other required fields
    const requiredFields = [
      "name",
      "title",
      "greeting",
      "description",
      "bio",
      "email",
      "phone",
      "location",
      "experience",
    ];
    const missingFields = requiredFields.filter(
      (field) => !formData[field] || formData[field].trim() === ""
    );

    if (missingFields.length > 0) {
      toast.error(
        `Please fill in all required fields: ${missingFields.join(", ")}`
      );
      return;
    }

    try {
      setSaving(true);
      console.log("Sending about data:", formData);
      await aboutAPI.updateCurrent(formData);
      toast.success("About information updated successfully!");
    } catch (error) {
      console.error("Error updating about:", error);
      console.error("Error response:", error.response?.data);
      toast.error("Failed to update about information");
    } finally {
      setSaving(false);
    }
  };

  // Image upload functions
  const handleImageUpload = async (file) => {
    try {
      setUploading(true);
      const formData = new FormData();
      formData.append("image", file);

      const response = await aboutAPI.uploadImage(formData);
      const imagePath = response.data.imagePath;

      setFormData((prev) => ({
        ...prev,
        profileImage: imagePath,
      }));

      // Create preview URL
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
      setImageUrl(imagePath);

      toast.success("Image uploaded successfully!");
    } catch (error) {
      console.error("Error uploading image:", error);
      toast.error("Failed to upload image");
    } finally {
      setUploading(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      const allowedTypes = [
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/gif",
        "image/webp",
      ];
      if (!allowedTypes.includes(file.type)) {
        toast.error("Please select a valid image file (JPEG, PNG, GIF, WebP)");
        return;
      }

      // Validate file size (5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast.error("Image size must be less than 5MB");
        return;
      }

      handleImageUpload(file);
    }
  };

  const handleUrlSubmit = () => {
    if (imageUrl.trim()) {
      // Basic URL validation
      const urlPattern =
        /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;
      if (urlPattern.test(imageUrl) || imageUrl.startsWith("/uploads/")) {
        setFormData((prev) => ({
          ...prev,
          profileImage: imageUrl,
        }));
        setImagePreview(imageUrl);
        setIsUrlValid(true);
        toast.success("Image URL updated!");
      } else {
        setIsUrlValid(false);
        toast.error("Please enter a valid image URL");
      }
    } else {
      setIsUrlValid(false);
      toast.error("Please enter a valid image URL");
    }
  };

  const handleRemoveImage = () => {
    setFormData((prev) => ({
      ...prev,
      profileImage: "",
    }));
    setImagePreview(null);
    setImageUrl("");
    setIsUrlValid(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    toast.success("Image removed!");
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
          <FiUser />
          About Management
        </Title>
        <Description>Manage your personal information and bio</Description>
      </Header>

      <FormContainer>
        <form onSubmit={handleSubmit}>
          <FormGrid>
            <FormGroup>
              <Label>Full Name *</Label>
              <Input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter your full name"
                required
              />
            </FormGroup>

            <FormGroup>
              <Label>Professional Title *</Label>
              <Input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="e.g., Full Stack Developer"
                required
              />
            </FormGroup>

            <FormGroup>
              <Label>Greeting Message *</Label>
              <Input
                type="text"
                name="greeting"
                value={formData.greeting}
                onChange={handleInputChange}
                placeholder="e.g., Hi, I'm John"
                required
              />
            </FormGroup>

            <FormGroup>
              <Label>
                Profile Image *{" "}
                {!formData.profileImage && (
                  <span style={{ color: "#ef4444" }}>(Required)</span>
                )}
              </Label>
              <ImageUploadContainer>
                <ImagePreview>
                  {imagePreview ? (
                    <PreviewImage src={imagePreview} alt="Profile Preview" />
                  ) : (
                    <ImagePlaceholder>
                      <FiCamera size={48} />
                      <p>No image selected</p>
                      {!formData.profileImage && (
                        <p
                          style={{
                            color: "#ef4444",
                            fontSize: "0.8rem",
                            marginTop: "0.5rem",
                          }}
                        >
                          Image is required
                        </p>
                      )}
                    </ImagePlaceholder>
                  )}
                </ImagePreview>

                <UploadButton htmlFor="profile-image-upload">
                  <FiUpload />
                  {uploading ? "Uploading..." : "Upload Image"}
                </UploadButton>
                <FileInput
                  ref={fileInputRef}
                  id="profile-image-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  disabled={uploading}
                />

                <ImageUrlInput>
                  <UrlInput
                    type="text"
                    placeholder="Or enter image URL..."
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    $isValid={isUrlValid}
                  />
                  <UrlButton onClick={handleUrlSubmit}>Use URL</UrlButton>
                </ImageUrlInput>

                {imagePreview && (
                  <ImageActions>
                    <ActionButton onClick={handleRemoveImage} $danger>
                      <FiTrash2 />
                      Remove Image
                    </ActionButton>
                  </ImageActions>
                )}
              </ImageUploadContainer>
            </FormGroup>

            <FormGroup>
              <Label>Email *</Label>
              <Input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="your.email@example.com"
                required
              />
            </FormGroup>

            <FormGroup>
              <Label>Phone *</Label>
              <Input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="+1 (555) 123-4567"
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
                placeholder="City, Country"
                required
              />
            </FormGroup>

            <FormGroup>
              <Label>Years of Experience *</Label>
              <Input
                type="text"
                name="experience"
                value={formData.experience}
                onChange={handleInputChange}
                placeholder="e.g., 5+ years"
                required
              />
            </FormGroup>

            <FullWidthGroup>
              <Label>Short Description *</Label>
              <TextArea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Brief description about yourself"
                required
              />
            </FullWidthGroup>

            <FullWidthGroup>
              <Label>Bio *</Label>
              <TextArea
                name="bio"
                value={formData.bio}
                onChange={handleInputChange}
                placeholder="Detailed bio about your background and expertise"
                required
              />
            </FullWidthGroup>
          </FormGrid>

          <LanguagesSection>
            <Label>Languages</Label>
            <LanguagesList>
              {formData.languages.map((language, index) => (
                <LanguageTag key={index}>
                  {language}
                  <FiTrash2
                    size={16}
                    onClick={() => handleLanguageRemove(language)}
                    style={{ cursor: "pointer" }}
                  />
                </LanguageTag>
              ))}
            </LanguagesList>
            <LanguageInput>
              <Input
                type="text"
                value={newLanguage}
                onChange={(e) => setNewLanguage(e.target.value)}
                placeholder="Add a language"
                onKeyPress={(e) =>
                  e.key === "Enter" && (e.preventDefault(), handleLanguageAdd())
                }
              />
              <Button type="button" onClick={handleLanguageAdd}>
                <FiPlus />
                Add
              </Button>
            </LanguageInput>
          </LanguagesSection>

          <StatsGrid>
            <StatGroup>
              <Label>Years of Experience</Label>
              <Input
                type="number"
                name="stats.yearsExperience"
                value={formData.stats.yearsExperience}
                onChange={handleInputChange}
                placeholder="5"
              />
            </StatGroup>

            <StatGroup>
              <Label>Projects Completed</Label>
              <Input
                type="number"
                name="stats.projectsCompleted"
                value={formData.stats.projectsCompleted}
                onChange={handleInputChange}
                placeholder="50"
              />
            </StatGroup>

            <StatGroup>
              <Label>Technologies</Label>
              <Input
                type="number"
                name="stats.technologies"
                value={formData.stats.technologies}
                onChange={handleInputChange}
                placeholder="20"
              />
            </StatGroup>

            <StatGroup>
              <Label>Client Satisfaction</Label>
              <Input
                type="text"
                name="stats.clientSatisfaction"
                value={formData.stats.clientSatisfaction}
                onChange={handleInputChange}
                placeholder="100%"
              />
            </StatGroup>
          </StatsGrid>

          <SocialLinksGrid>
            <FormGroup>
              <Label>GitHub URL</Label>
              <Input
                type="url"
                name="socialLinks.github"
                value={formData?.socialLinks?.github}
                onChange={handleInputChange}
                placeholder="https://github.com/username"
              />
            </FormGroup>

            <FormGroup>
              <Label>LinkedIn URL</Label>
              <Input
                type="url"
                name="socialLinks.linkedin"
                value={formData?.socialLinks?.linkedin}
                onChange={handleInputChange}
                placeholder="https://linkedin.com/in/username"
              />
            </FormGroup>

            <FormGroup>
              <Label>Twitter URL</Label>
              <Input
                type="url"
                name="socialLinks.twitter"
                value={formData?.socialLinks?.twitter}
                onChange={handleInputChange}
                placeholder="https://twitter.com/username"
              />
            </FormGroup>

            <FormGroup>
              <Label>Portfolio URL</Label>
              <Input
                type="url"
                name="socialLinks.portfolio"
                value={formData?.socialLinks?.portfolio}
                onChange={handleInputChange}
                placeholder="https://yourportfolio.com"
              />
            </FormGroup>
          </SocialLinksGrid>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginTop: "2rem",
            }}
          >
            <SaveButton
              type="submit"
              disabled={saving || !formData.profileImage}
            >
              <FiSave />
              {saving ? "Saving..." : "Save Changes"}
            </SaveButton>
          </div>
        </form>
      </FormContainer>
    </Container>
  );
};

export default About;
