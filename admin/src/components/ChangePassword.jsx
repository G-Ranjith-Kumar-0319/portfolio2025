import React, { useState } from "react";
import { motion } from "framer-motion";
import styled from "styled-components";
import { FiLock, FiEye, FiEyeOff, FiCheckCircle, FiX } from "react-icons/fi";
import { userAPI } from "../services/api";
import toast from "react-hot-toast";

const ChangePasswordContainer = styled(motion.div)`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 2rem;
  margin-bottom: 2rem;
`;

const Header = styled.div`
  margin-bottom: 2rem;
`;

const Title = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 0.5rem;
`;

const Subtitle = styled.p`
  color: #a1a1aa;
  font-size: 0.9rem;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Label = styled.label`
  color: #ffffff;
  font-weight: 600;
  font-size: 0.9rem;
`;

const InputContainer = styled.div`
  position: relative;
`;

const Input = styled.input`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  padding: 1rem;
  padding-right: 3rem;
  color: #ffffff;
  font-size: 1rem;
  width: 100%;
  transition: all 0.3s ease;

  &::placeholder {
    color: rgba(255, 255, 255, 0.4);
  }

  &:focus {
    outline: none;
    border-color: #8b5cf6;
    box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.1);
  }
`;

const PasswordToggle = styled.button`
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: rgba(255, 255, 255, 0.4);
  cursor: pointer;
  padding: 0.25rem;
  transition: color 0.3s ease;

  &:hover {
    color: #ffffff;
  }
`;

const Button = styled(motion.button)`
  background: linear-gradient(135deg, #8b5cf6, #6366f1);
  color: #ffffff;
  border: none;
  border-radius: 10px;
  padding: 1rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: fit-content;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(139, 92, 246, 0.3);
  }
`;

const SuccessMessage = styled(motion.div)`
  background: rgba(16, 185, 129, 0.1);
  border: 1px solid rgba(16, 185, 129, 0.3);
  border-radius: 10px;
  padding: 1rem;
  color: #10b981;
  text-align: center;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
`;

const ErrorMessage = styled(motion.div)`
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.3);
  border-radius: 10px;
  padding: 1rem;
  color: #ef4444;
  text-align: center;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
`;

const PasswordRequirements = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  padding: 1rem;
  margin-top: 0.5rem;
`;

const Requirement = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: ${(props) => (props.valid ? "#10b981" : "rgba(255, 255, 255, 0.4)")};
  font-size: 0.8rem;
  margin-bottom: 0.25rem;

  &:last-child {
    margin-bottom: 0;
  }
`;

const ChangePassword = () => {
  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const validatePassword = (password) => {
    const requirements = {
      length: password.length >= 6,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /\d/.test(password),
    };
    return requirements;
  };

  const passwordRequirements = validatePassword(formData.newPassword);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError("");
    setSuccess(false);
  };

  const togglePasswordVisibility = (field) => {
    setShowPasswords((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (formData.newPassword !== formData.confirmPassword) {
      setError("New passwords do not match");
      setLoading(false);
      return;
    }

    const requirements = validatePassword(formData.newPassword);
    if (!Object.values(requirements).every(Boolean)) {
      setError("New password does not meet requirements");
      setLoading(false);
      return;
    }

    try {
      await userAPI.changePassword(
        formData.currentPassword,
        formData.newPassword
      );
      setSuccess(true);
      setFormData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
      toast.success("Password changed successfully!");
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Failed to change password";
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ChangePasswordContainer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Header>
        <Title>Change Password</Title>
        <Subtitle>Update your password to keep your account secure.</Subtitle>
      </Header>

      <Form onSubmit={handleSubmit}>
        {success && (
          <SuccessMessage
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <FiCheckCircle size={16} />
            Password changed successfully!
          </SuccessMessage>
        )}

        {error && (
          <ErrorMessage
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <FiX size={16} />
            {error}
          </ErrorMessage>
        )}

        <InputGroup>
          <Label htmlFor="currentPassword">Current Password</Label>
          <InputContainer>
            <Input
              type={showPasswords.current ? "text" : "password"}
              id="currentPassword"
              name="currentPassword"
              value={formData.currentPassword}
              onChange={handleInputChange}
              placeholder="Enter current password"
              required
            />
            <PasswordToggle
              type="button"
              onClick={() => togglePasswordVisibility("current")}
            >
              {showPasswords.current ? (
                <FiEyeOff size={16} />
              ) : (
                <FiEye size={16} />
              )}
            </PasswordToggle>
          </InputContainer>
        </InputGroup>

        <InputGroup>
          <Label htmlFor="newPassword">New Password</Label>
          <InputContainer>
            <Input
              type={showPasswords.new ? "text" : "password"}
              id="newPassword"
              name="newPassword"
              value={formData.newPassword}
              onChange={handleInputChange}
              placeholder="Enter new password"
              required
            />
            <PasswordToggle
              type="button"
              onClick={() => togglePasswordVisibility("new")}
            >
              {showPasswords.new ? <FiEyeOff size={16} /> : <FiEye size={16} />}
            </PasswordToggle>
          </InputContainer>

          {formData.newPassword && (
            <PasswordRequirements>
              <Requirement valid={passwordRequirements.length}>
                <FiCheckCircle size={12} />
                At least 6 characters
              </Requirement>
              <Requirement valid={passwordRequirements.uppercase}>
                <FiCheckCircle size={12} />
                One uppercase letter
              </Requirement>
              <Requirement valid={passwordRequirements.lowercase}>
                <FiCheckCircle size={12} />
                One lowercase letter
              </Requirement>
              <Requirement valid={passwordRequirements.number}>
                <FiCheckCircle size={12} />
                One number
              </Requirement>
            </PasswordRequirements>
          )}
        </InputGroup>

        <InputGroup>
          <Label htmlFor="confirmPassword">Confirm New Password</Label>
          <InputContainer>
            <Input
              type={showPasswords.confirm ? "text" : "password"}
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              placeholder="Confirm new password"
              required
            />
            <PasswordToggle
              type="button"
              onClick={() => togglePasswordVisibility("confirm")}
            >
              {showPasswords.confirm ? (
                <FiEyeOff size={16} />
              ) : (
                <FiEye size={16} />
              )}
            </PasswordToggle>
          </InputContainer>
        </InputGroup>

        <Button
          type="submit"
          disabled={
            loading ||
            !formData.currentPassword ||
            !formData.newPassword ||
            !formData.confirmPassword
          }
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {loading ? (
            "Changing Password..."
          ) : (
            <>
              <FiLock />
              Change Password
            </>
          )}
        </Button>
      </Form>
    </ChangePasswordContainer>
  );
};

export default ChangePassword;
