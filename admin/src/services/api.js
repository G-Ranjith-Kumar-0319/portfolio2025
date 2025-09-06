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

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("admin_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("admin_token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (email, password) => api.post("/auth/login", { email, password }),
  getMe: () => api.get("/auth/me"),
  refresh: () => api.post("/auth/refresh"),
};

// Projects API
export const projectsAPI = {
  getAll: (params = {}) => api.get("/projects", { params }),
  getAdmin: (params = {}) => api.get("/projects/admin", { params }),
  getById: (id) => api.get(`/projects/${id}`),
  create: (data) => api.post("/projects", data),
  update: (id, data) => api.put(`/projects/${id}`, data),
  delete: (id) => api.delete(`/projects/${id}`),
  toggleFeatured: (id) => api.put(`/projects/${id}/toggle-featured`),
  reorder: (projects) => api.put("/projects/reorder", { projects }),
};

// Skills API
export const skillsAPI = {
  getAll: (params = {}) => api.get("/skills", { params }),
  getCategories: () => api.get("/skills/categories"),
  create: (data) => api.post("/skills", data),
  update: (id, data) => api.put(`/skills/${id}`, data),
  delete: (id) => api.delete(`/skills/${id}`),
  reorder: (skills) => api.put("/skills/reorder", { skills }),
};

// Tech Stack API
export const techStackAPI = {
  getAll: () => api.get("/techstack"),
  create: (data) => api.post("/techstack", data),
  update: (id, data) => api.put(`/techstack/${id}`, data),
  delete: (id) => api.delete(`/techstack/${id}`),
  reorder: (techStack) => api.put("/techstack/reorder", { techStack }),
};

// Hero API
export const heroAPI = {
  get: () => api.get("/hero"),
  create: (data) => api.post("/hero", data),
  update: (id, data) => api.put(`/hero/${id}`, data),
  updateCurrent: (data) => api.put("/hero/update-current", data),
  delete: (id) => api.delete(`/hero/${id}`),
};

// Experience API
export const experienceAPI = {
  getAll: () => api.get("/experience"),
  create: (data) => api.post("/experience", data),
  update: (id, data) => api.put(`/experience/${id}`, data),
  delete: (id) => api.delete(`/experience/${id}`),
  reorder: (experience) => api.put("/experience/reorder", { experience }),
};

// About API
export const aboutAPI = {
  get: () => api.get("/about"),
  create: (data) => api.post("/about", data),
  update: (id, data) => api.put(`/about/${id}`, data),
  updateCurrent: (data) => api.put("/about/update-current", data),
  uploadImage: (formData) =>
    api.post("/about/upload-image", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }),
};

// Contact API
export const contactAPI = {
  submit: (data) => api.post("/contact", data),
  getAll: (params = {}) => api.get("/contact", { params }),
  getById: (id) => api.get(`/contact/${id}`),
  updateStatus: (id, status) => api.put(`/contact/${id}/status`, { status }),
  delete: (id) => api.delete(`/contact/${id}`),
  getStats: () => api.get("/contact/stats/summary"),
};

// Contact CMS API
export const contactCMSAPI = {
  get: () => api.get("/contactcms"),
  getAll: () => api.get("/contactcms/admin"),
  getById: (id) => api.get(`/contactcms/${id}`),
  create: (data) => api.post("/contactcms", data),
  update: (id, data) => api.put(`/contactcms/${id}`, data),
  activate: (id) => api.put(`/contactcms/${id}/activate`),
  delete: (id) => api.delete(`/contactcms/${id}`),
};

// User API
export const userAPI = {
  forgotPassword: (email) => api.post("/user/forgot-password", { email }),
  resetPassword: (token, newPassword) =>
    api.post("/user/reset-password", { token, newPassword }),
  changePassword: (currentPassword, newPassword) =>
    api.post("/user/change-password", { currentPassword, newPassword }),
  verifyResetToken: (token) => api.get(`/user/verify-reset-token/${token}`),
  uploadAvatar: (formData) =>
    api.post("/user/upload-avatar", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  getProfile: () => api.get("/user/profile"),
};

export default api;
