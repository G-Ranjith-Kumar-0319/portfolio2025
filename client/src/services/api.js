import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Public API endpoints (no authentication required)
export const publicAPI = {
  // Projects
  getProjects: (params = {}) => api.get("/projects", { params }),
  getProject: (id) => api.get(`/projects/${id}`),

  // Skills
  getSkills: (params = {}) => api.get("/skills", { params }),
  getSkillCategories: () => api.get("/skills/categories"),

  // Tech Stack
  getTechStack: () => api.get("/techstack"),

  // Experience
  getExperience: () => api.get("/experience"),

  // About
  getAbout: () => api.get("/about"),

  // Hero
  getHero: () => api.get("/hero"),

  // Contact
  submitContact: (data) => api.post("/contact", data),
  getContactCMS: () => api.get("/contactcms"),
};

// Error handler
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error);
    return Promise.reject(error);
  }
);

export default api;
