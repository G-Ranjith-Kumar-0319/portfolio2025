import { useState, useEffect } from "react";
import { publicAPI } from "../services/api";

export const useProjects = (category = "all", featured = false) => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        setError(null);

        const params = {};
        if (category !== "all") {
          params.category = category;
        }
        if (featured) {
          params.featured = "true";
        }

        const response = await publicAPI.getProjects(params);
        console.log("API Response:", response.data); // Debug log
        setProjects(response.data.projects || []);
      } catch (err) {
        console.error("Error fetching projects:", err);
        setError("Failed to load projects");
        // Fallback to hardcoded data if API fails
        setProjects(getFallbackProjects());
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, [category, featured]);

  return { projects, loading, error };
};

// Fallback data in case API is not available
const getFallbackProjects = () => [
  {
    id: 1,
    title: "Ophtalma Medical Website",
    description:
      "A comprehensive medical website for Ophtalma clinic featuring modern design, responsive layout, and user-friendly interface with advanced appointment booking system.",
    image: "🏥",
    technologies: ["React", "Node.js", "MongoDB", "CSS3", "JavaScript"],
    liveUrl: "https://www.ophtalma.com/",
    githubUrl: "#",
    category: "medical",
    status: "Live",
    views: "2.5K",
    rating: "4.9",
    featured: true,
  },
  {
    id: 2,
    title: "Adventum Solutions Platform",
    description:
      "Corporate website for Adventum Solutions with advanced features, dashboard integration, and modern UI/UX design with real-time analytics.",
    image: "💼",
    technologies: ["React", "Express.js", "MySQL", "Bootstrap", "jQuery"],
    liveUrl: "https://www.adventum.ch/",
    githubUrl: "#",
    category: "corporate",
    status: "Live",
    views: "1.8K",
    rating: "4.8",
    featured: true,
  },
  // Add more fallback projects as needed
];
