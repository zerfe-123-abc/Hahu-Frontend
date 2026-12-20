import axios from "axios";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "minyamir-backedn-URL",
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

// Automatically attach authentication token
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("hahu_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

// Handle common API errors
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.error("Unauthorized: Please authenticate again.");
    }

    return Promise.reject(error);
  },
);

export default axiosInstance;
