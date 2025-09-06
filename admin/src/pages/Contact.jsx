import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import {
  FiMessageSquare,
  FiMail,
  FiUser,
  FiCalendar,
  FiEye,
  FiTrash2,
  FiCheck,
  FiX,
} from "react-icons/fi";
import { contactAPI } from "../services/api";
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

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const StatCard = styled(motion.div)`
  background: rgba(26, 26, 26, 0.8);
  backdrop-filter: blur(20px);
  border: 1px solid #333333;
  border-radius: 1rem;
  padding: 1.5rem;
  text-align: center;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    border-color: #6366f1;
    box-shadow: 0 10px 30px rgba(99, 102, 241, 0.2);
  }
`;

const StatValue = styled.div`
  font-size: 2rem;
  font-weight: 800;
  color: #ffffff;
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.div`
  color: #a1a1aa;
  font-size: 0.9rem;
  font-weight: 500;
`;

const Filters = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
`;

const FilterButton = styled.button`
  background: ${(props) => (props.$active ? "#6366f1" : "transparent")};
  border: 1px solid ${(props) => (props.$active ? "#6366f1" : "#333333")};
  color: #ffffff;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: ${(props) =>
      props.$active ? "#5b5bd6" : "rgba(255, 255, 255, 0.05)"};
    border-color: ${(props) => (props.$active ? "#5b5bd6" : "#6366f1")};
  }
`;

const ContactList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const ContactCard = styled(motion.div)`
  background: rgba(26, 26, 26, 0.8);
  backdrop-filter: blur(20px);
  border: 1px solid #333333;
  border-radius: 1rem;
  padding: 1.5rem;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    border-color: #6366f1;
    box-shadow: 0 5px 20px rgba(99, 102, 241, 0.1);
  }
`;

const ContactHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
`;

const ContactInfo = styled.div`
  flex: 1;
`;

const ContactName = styled.h3`
  color: #ffffff;
  font-size: 1.2rem;
  font-weight: 700;
  margin: 0 0 0.5rem 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const ContactEmail = styled.p`
  color: #6366f1;
  font-size: 0.9rem;
  margin: 0 0 0.5rem 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const ContactMeta = styled.div`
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
  font-size: 0.8rem;
`;

const ContactActions = styled.div`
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

  &.view:hover {
    border-color: #6366f1;
    color: #6366f1;
  }

  &.delete:hover {
    border-color: #ef4444;
    color: #ef4444;
  }

  &.mark-read:hover {
    border-color: #10b981;
    color: #10b981;
  }
`;

const ContactSubject = styled.h4`
  color: #e5e7eb;
  font-size: 1rem;
  font-weight: 600;
  margin: 0 0 0.5rem 0;
`;

const ContactMessage = styled.p`
  color: #a1a1aa;
  line-height: 1.6;
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const DynamicFields = styled.div`
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #333333;
`;

const DynamicField = styled.div`
  display: flex;
  margin-bottom: 0.5rem;
  gap: 0.5rem;
`;

const DynamicFieldLabel = styled.span`
  color: #e5e7eb;
  font-weight: 600;
  font-size: 0.9rem;
  min-width: 100px;
  text-transform: capitalize;
`;

const DynamicFieldValue = styled.span`
  color: #a1a1aa;
  font-size: 0.9rem;
  flex: 1;
`;

const StatusBadge = styled.span`
  background: ${(props) =>
    props.$status === "read"
      ? "#10b981"
      : props.$status === "new"
      ? "#6366f1"
      : props.$status === "replied"
      ? "#8b5cf6"
      : "#6b7280"};
  color: #ffffff;
  padding: 0.25rem 0.75rem;
  border-radius: 0.5rem;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: capitalize;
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

const ModalBody = styled.div`
  color: #e5e7eb;
  line-height: 1.6;
`;

const ModalSection = styled.div`
  margin-bottom: 1.5rem;
`;

const ModalLabel = styled.div`
  color: #6366f1;
  font-weight: 600;
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
`;

const ModalValue = styled.div`
  color: #ffffff;
  font-size: 1rem;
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

const Contact = () => {
  const [contacts, setContacts] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    unread: 0,
    today: 0,
    thisWeek: 0,
  });
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [selectedContact, setSelectedContact] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchContacts();
    fetchStats();
  }, []);

  const fetchContacts = async () => {
    try {
      setLoading(true);
      const response = await contactAPI.getAll({ limit: 100 });
      setContacts(response.data.contacts);
    } catch (error) {
      console.error("Error fetching contacts:", error);
      toast.error("Failed to load contacts");
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await contactAPI.getStats();
      setStats(response.data);
    } catch (error) {
      console.error("Error fetching stats:", error);
    }
  };

  const handleViewContact = (contact) => {
    setSelectedContact(contact);
    setShowModal(true);

    // Mark as read if unread
    if (contact.status === "new") {
      handleMarkAsRead(contact._id);
    }
  };

  const handleMarkAsRead = async (contactId) => {
    try {
      await contactAPI.updateStatus(contactId, "read");
      setContacts((prev) =>
        prev.map((contact) =>
          contact._id === contactId ? { ...contact, status: "read" } : contact
        )
      );
      toast.success("Marked as read");
    } catch (error) {
      console.error("Error updating status:", error);
      toast.error("Failed to update status");
    }
  };

  const handleDeleteContact = async (contactId) => {
    if (window.confirm("Are you sure you want to delete this contact?")) {
      try {
        await contactAPI.delete(contactId);
        setContacts((prev) =>
          prev.filter((contact) => contact._id !== contactId)
        );
        toast.success("Contact deleted successfully!");
        fetchStats();
      } catch (error) {
        console.error("Error deleting contact:", error);
        toast.error("Failed to delete contact");
      }
    }
  };

  const filteredContacts = contacts.filter((contact) => {
    if (filter === "all") return true;
    if (filter === "unread") return contact.status === "new";
    if (filter === "read") return contact.status === "read";
    return true;
  });

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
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
        <Title>
          <FiMessageSquare />
          Contact Management
        </Title>
        <Description>View and manage contact form submissions</Description>
      </Header>

      <StatsGrid>
        <StatCard
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <StatValue>{stats.total}</StatValue>
          <StatLabel>Total Messages</StatLabel>
        </StatCard>

        <StatCard
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <StatValue>{stats.unread}</StatValue>
          <StatLabel>Unread Messages</StatLabel>
        </StatCard>

        <StatCard
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <StatValue>{stats.today}</StatValue>
          <StatLabel>Today</StatLabel>
        </StatCard>

        <StatCard
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <StatValue>{stats.thisWeek}</StatValue>
          <StatLabel>This Week</StatLabel>
        </StatCard>
      </StatsGrid>

      <Filters>
        <FilterButton
          $active={filter === "all"}
          onClick={() => setFilter("all")}
        >
          All Messages
        </FilterButton>
        <FilterButton
          $active={filter === "unread"}
          onClick={() => setFilter("unread")}
        >
          Unread
        </FilterButton>
        <FilterButton
          $active={filter === "read"}
          onClick={() => setFilter("read")}
        >
          Read
        </FilterButton>
      </Filters>

      {filteredContacts.length === 0 ? (
        <EmptyState>
          <h3>No contacts found</h3>
          <p>No contact messages match your current filter</p>
        </EmptyState>
      ) : (
        <ContactList>
          {filteredContacts.map((contact, index) => (
            <ContactCard
              key={contact._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <ContactHeader>
                <ContactInfo>
                  <ContactName>
                    <FiUser />
                    {contact.name ||
                      (contact.dynamicFields?.firstname &&
                      contact.dynamicFields?.lastname
                        ? `${contact.dynamicFields.firstname} ${contact.dynamicFields.lastname}`.trim()
                        : contact.dynamicFields?.name || "No Name")}
                    <StatusBadge $status={contact.status}>
                      {contact.status}
                    </StatusBadge>
                  </ContactName>
                  <ContactEmail>
                    <FiMail />
                    {contact.email ||
                      contact.dynamicFields?.email ||
                      "No Email"}
                  </ContactEmail>
                  <ContactMeta>
                    <MetaItem>
                      <FiCalendar />
                      {formatDate(contact.createdAt)}
                    </MetaItem>
                  </ContactMeta>
                </ContactInfo>
                <ContactActions>
                  <ActionButton
                    className="view"
                    onClick={() => handleViewContact(contact)}
                  >
                    <FiEye />
                  </ActionButton>
                  {contact.status === "new" && (
                    <ActionButton
                      className="mark-read"
                      onClick={() => handleMarkAsRead(contact._id)}
                    >
                      <FiCheck />
                    </ActionButton>
                  )}
                  <ActionButton
                    className="delete"
                    onClick={() => handleDeleteContact(contact._id)}
                  >
                    <FiTrash2 />
                  </ActionButton>
                </ContactActions>
              </ContactHeader>

              <ContactSubject>
                {contact.subject ||
                  contact.dynamicFields?.subject ||
                  "No Subject"}
              </ContactSubject>
              <ContactMessage>
                {contact.message ||
                  contact.dynamicFields?.message ||
                  "No Message"}
              </ContactMessage>

              {/* Display other dynamic fields */}
              {contact.dynamicFields &&
                Object.keys(contact.dynamicFields).length > 0 && (
                  <DynamicFields>
                    {Object.entries(contact.dynamicFields)
                      .filter(
                        ([key, value]) =>
                          ![
                            "name",
                            "email",
                            "subject",
                            "message",
                            "firstname",
                            "lastname",
                          ].includes(key) &&
                          value &&
                          value.toString().trim() !== ""
                      )
                      .map(([key, value]) => (
                        <DynamicField key={key}>
                          <DynamicFieldLabel>{key}:</DynamicFieldLabel>
                          <DynamicFieldValue>{value}</DynamicFieldValue>
                        </DynamicField>
                      ))}
                  </DynamicFields>
                )}
            </ContactCard>
          ))}
        </ContactList>
      )}

      {showModal && selectedContact && (
        <Modal>
          <ModalContent>
            <ModalHeader>
              <ModalTitle>Contact Details</ModalTitle>
              <CloseButton onClick={() => setShowModal(false)}>
                <FiX />
              </CloseButton>
            </ModalHeader>

            <ModalBody>
              <ModalSection>
                <ModalLabel>Name</ModalLabel>
                <ModalValue>
                  {selectedContact.name ||
                    (selectedContact.dynamicFields?.firstname &&
                    selectedContact.dynamicFields?.lastname
                      ? `${selectedContact.dynamicFields.firstname} ${selectedContact.dynamicFields.lastname}`.trim()
                      : selectedContact.dynamicFields?.name || "No Name")}
                </ModalValue>
              </ModalSection>

              <ModalSection>
                <ModalLabel>Email</ModalLabel>
                <ModalValue>
                  {selectedContact.email ||
                    selectedContact.dynamicFields?.email ||
                    "No Email"}
                </ModalValue>
              </ModalSection>

              <ModalSection>
                <ModalLabel>Subject</ModalLabel>
                <ModalValue>
                  {selectedContact.subject ||
                    selectedContact.dynamicFields?.subject ||
                    "No Subject"}
                </ModalValue>
              </ModalSection>

              <ModalSection>
                <ModalLabel>Message</ModalLabel>
                <ModalValue style={{ whiteSpace: "pre-wrap" }}>
                  {selectedContact.message ||
                    selectedContact.dynamicFields?.message ||
                    "No Message"}
                </ModalValue>
              </ModalSection>

              {/* Display other dynamic fields */}
              {selectedContact.dynamicFields &&
                Object.keys(selectedContact.dynamicFields).length > 0 && (
                  <>
                    {Object.entries(selectedContact.dynamicFields)
                      .filter(
                        ([key, value]) =>
                          ![
                            "name",
                            "email",
                            "subject",
                            "message",
                            "firstname",
                            "lastname",
                          ].includes(key) &&
                          value &&
                          value.toString().trim() !== ""
                      )
                      .map(([key, value]) => (
                        <ModalSection key={key}>
                          <ModalLabel>
                            {key.charAt(0).toUpperCase() + key.slice(1)}
                          </ModalLabel>
                          <ModalValue style={{ whiteSpace: "pre-wrap" }}>
                            {value}
                          </ModalValue>
                        </ModalSection>
                      ))}
                  </>
                )}

              <ModalSection>
                <ModalLabel>Received</ModalLabel>
                <ModalValue>{formatDate(selectedContact.createdAt)}</ModalValue>
              </ModalSection>

              <ModalSection>
                <ModalLabel>Status</ModalLabel>
                <ModalValue>
                  <StatusBadge $status={selectedContact.status}>
                    {selectedContact.status}
                  </StatusBadge>
                </ModalValue>
              </ModalSection>
            </ModalBody>
          </ModalContent>
        </Modal>
      )}
    </Container>
  );
};

export default Contact;
